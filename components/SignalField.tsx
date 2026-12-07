'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { emit } from '@/lib/line'

const MAX_RIPPLES = 8
const NEAR_Z = 8
const FOV = 42
const HALF_FOV = Math.tan(THREE.MathUtils.degToRad(FOV / 2))

// Abaixo desta largura o hero vira "palco": o canvas ocupa só a faixa de cima,
// sem texto por cima. É o mesmo 768px do CSS.
const STAGE_BELOW = 768

// O campo é recortado pelo que a câmera enxerga. No desktop ele é largo e a
// câmera olha de cima; no palco do telefone a câmera fica mais baixa e mais
// deitada, e o campo é mais curto.
function layout(aspect: number, stage: boolean) {
  const depth = stage ? 38 : aspect < 1 ? 46 : 30
  const farZ = NEAR_Z - depth
  const eye = stage ? new THREE.Vector3(0, 3.1, 9) : new THREE.Vector3(0, 4.4, 9)
  const reach = eye.z - farZ
  const visible = 2 * HALF_FOV * aspect * reach
  const width = THREE.MathUtils.clamp(visible * 1.15, 12, 46)
  const step = stage ? 0.3 : aspect < 1 ? 0.24 : aspect < 1.25 ? 0.27 : 0.22
  const fade = stage ? 34 : aspect < 1 ? 52 : 36

  return {
    stage,
    eye,
    width,
    depth,
    farZ,
    cols: Math.round(width / step),
    rows: Math.round(depth / step),
    fade,
    size: stage ? 2.7 : aspect < 1 ? 2.6 : 2.1,
    // até onde uma onda ainda aparece bem (depois disso os pontos já sumiram)
    maxReach: fade * 0.55,
    minReach: stage ? 9 : 4,
  }
}

type Layout = ReturnType<typeof layout>

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uDpr;
  uniform float uSize;
  uniform float uFade;
  uniform vec2 uPointer;
  uniform vec3 uRipples[${MAX_RIPPLES}];

  varying float vGlow;
  varying float vFade;

  void main() {
    vec3 p = position;

    // mar de fundo, sempre mexendo um pouco
    float h = sin(p.x * 0.35 + uTime * 0.6) * 0.18
            + sin(p.z * 0.5 - uTime * 0.45) * 0.14
            + sin((p.x + p.z) * 0.22 + uTime * 0.3) * 0.2;
    float glow = 0.0;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec3 r = uRipples[i];
      float age = uTime - r.z;
      if (age < 0.0 || age > 7.0) continue;

      float d = distance(p.xz, r.xy);
      float front = age * 4.2;
      float band = exp(-pow((d - front) * 0.7, 2.0));
      float life = 1.0 - smoothstep(3.0, 7.0, age);

      h += sin((d - front) * 2.2) * band * life * 1.25;
      glow += band * life;
    }

    float dp = distance(p.xz, uPointer);
    float lift = exp(-dp * dp * 0.35);
    h += lift * 0.55;
    glow += lift * 0.6;

    p.y = h;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (uSize + glow * 4.2 + max(h, 0.0) * 1.6) * uDpr * (17.0 / -mv.z);

    vGlow = clamp(glow, 0.0, 1.0);
    vFade = smoothstep(uFade, 9.0, -mv.z);
  }
`

const fragment = /* glsl */ `
  uniform vec3 uCalm;
  uniform vec3 uHot;

  varying float vGlow;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = 1.0 - smoothstep(0.38, 0.5, d);
    vec3 color = mix(uCalm, uHot, vGlow);
    gl_FragColor = vec4(color, disc * vFade * (0.55 + 0.45 * vGlow));
  }
`

function buildGrid({ cols, rows, width, depth, farZ }: Layout) {
  const positions = new Float32Array(cols * rows * 3)
  let i = 0
  for (let z = 0; z < rows; z++) {
    for (let x = 0; x < cols; x++) {
      positions[i++] = (x / (cols - 1) - 0.5) * width
      positions[i++] = 0
      positions[i++] = farZ + (z / (rows - 1)) * depth
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return geometry
}

function Field({ still }: { still: boolean }) {
  const { camera, gl, size, invalidate } = useThree()

  // arredondado para o grid não ser refeito a cada pixel de resize
  const aspect = Math.round((size.width / Math.max(size.height, 1)) * 10) / 10
  const stage = size.width < STAGE_BELOW
  const grid = useMemo(() => layout(aspect, stage), [aspect, stage])
  const geometry = useMemo(() => buildGrid(grid), [grid])
  useEffect(() => () => geometry.dispose(), [geometry])

  // O material é criado na mão: passando `uniforms` por prop o R3F copia cada
  // uniform e as escritas em `.value` nunca chegam ao shader.
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uDpr: { value: 1 },
          uSize: { value: 2.1 },
          uFade: { value: 36 },
          uPointer: { value: new THREE.Vector2(0, 99) },
          uRipples: {
            value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector3(0, 0, -100)),
          },
          uCalm: { value: new THREE.Color('#c9d0ff') },
          uHot: { value: new THREE.Color('#ffe14d') },
        },
      }),
    [],
  )
  useEffect(() => () => material.dispose(), [material])
  const uniforms = material.uniforms

  const next = useRef(0)
  const idleSince = useRef(0)
  const target = useRef(new THREE.Vector2(0, 99))

  useEffect(() => {
    const look = new THREE.Vector3(0, 0, -3)

    if (grid.stage) {
      // No palco o CSS diz a quantos px do topo o campo deve começar a
      // aparecer (--field-top, logo abaixo do menu ou da linha de status).
      // A câmera inclina até os pontos mais distantes ainda visíveis caírem ali.
      const top = parseFloat(getComputedStyle(gl.domElement).getPropertyValue('--field-top')) || 112
      const far = grid.fade * 0.78
      const drop = Math.atan(grid.eye.y / far)
      const ndc = THREE.MathUtils.clamp(1 - (2 * top) / size.height, -0.6, 0.9)
      const pitch = drop + Math.atan(ndc * HALF_FOV)
      look.set(0, grid.eye.y - Math.tan(pitch) * 10, grid.eye.z - 10)
    }

    camera.position.copy(grid.eye)
    camera.lookAt(look)
    camera.updateMatrixWorld()
    uniforms.uSize.value = grid.size
    uniforms.uFade.value = grid.fade
    invalidate()
  }, [camera, gl, grid, size.height, uniforms, invalidate])

  useEffect(() => {
    const canvas = gl.domElement
    const hero = canvas.closest('section') ?? canvas
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const hit = new THREE.Vector3()

    const ripple = (x: number, z: number) => {
      uniforms.uRipples.value[next.current].set(x, z, uniforms.uTime.value)
      next.current = (next.current + 1) % MAX_RIPPLES
      invalidate()
    }

    // O canvas fica atrás (ou acima) do texto, então os eventos vêm da janela
    // e a gente projeta o ponteiro no chão na mão. O ponto sempre cai onde o
    // campo aparece: quem toca no céu, no texto ou longe demais ganha a onda
    // no pedaço visível mais próximo.
    const project = (e: PointerEvent | MouseEvent) => {
      const area = hero.getBoundingClientRect()
      if (e.clientY < area.top || e.clientY > area.bottom) return null

      const box = canvas.getBoundingClientRect()
      const y = THREE.MathUtils.clamp(e.clientY, box.top, box.bottom)
      ndc.set(((e.clientX - box.left) / box.width) * 2 - 1, -((y - box.top) / box.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)

      const { origin, direction } = raycaster.ray
      const flat = Math.hypot(direction.x, direction.z) || 1
      let reach = direction.y < -1e-4 ? (-origin.y / direction.y) * flat : Infinity
      reach = THREE.MathUtils.clamp(reach, grid.minReach, grid.maxReach)

      hit.set(origin.x + (direction.x / flat) * reach, 0, origin.z + (direction.z / flat) * reach)
      hit.x = THREE.MathUtils.clamp(hit.x, -grid.width / 2, grid.width / 2)
      return hit
    }

    const away = () => target.current.set(0, 99)

    const follow = (e: PointerEvent) => {
      const point = project(e)
      if (point) target.current.set(point.x, point.z)
      else away()
    }

    const fire = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null
      if (el?.closest?.('a, button, [role="dialog"]')) return
      const point = project(e)
      if (!point) return
      ripple(point.x, point.z)
      idleSince.current = uniforms.uTime.value
      emit('toque', `x:${point.x.toFixed(1)} z:${point.z.toFixed(1)}`)
    }

    // Com mouse o clique vale na hora. No dedo vale o toque que não virou
    // rolagem: o navegador cancela o ponteiro quando começa a rolar, e quem
    // arrasta ou segura demais também não está pedindo uma onda.
    let start: { x: number; y: number; at: number } | null = null

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || start) follow(e)
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        fire(e)
        return
      }
      start = { x: e.clientX, y: e.clientY, at: e.timeStamp }
      follow(e)
    }

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      away()
      if (!start) return
      const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y)
      const held = e.timeStamp - start.at
      start = null
      if (moved < 16 && held < 800) fire(e)
    }

    const onCancel = () => {
      start = null
      away()
    }

    const onLeave = () => away()

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [camera, gl, uniforms, grid, invalidate])

  // onde nascem as ondas que a página manda sozinha: sempre no miolo visível
  const spot = (spread: number) => {
    if (!grid.stage) {
      return {
        x: (Math.random() - 0.5) * grid.width * 0.5 * spread,
        z: spread ? -2 - Math.random() * (grid.depth * 0.3) : -4,
      }
    }
    const reach = THREE.MathUtils.lerp(grid.minReach + 2, grid.maxReach * 0.8, 0.5 + (Math.random() - 0.5) * spread)
    const side = 2 * HALF_FOV * aspect * reach * 0.35
    return { x: (Math.random() - 0.5) * side * spread, z: grid.eye.z - reach }
  }

  // a onda de boas-vindas
  useEffect(() => {
    const { z } = spot(0)
    uniforms.uRipples.value[next.current].set(0, z, uniforms.uTime.value)
    next.current = (next.current + 1) % MAX_RIPPLES
  }, [uniforms])

  useFrame((_, delta) => {
    uniforms.uDpr.value = gl.getPixelRatio()
    if (still) {
      // sem animação: um quadro parado, já com a onda de boas-vindas aberta
      uniforms.uTime.value = 1.6
      return
    }
    const t = (uniforms.uTime.value += Math.min(delta, 0.1))
    uniforms.uPointer.value.lerp(target.current, 0.16)

    // sem ninguém mexendo, a própria página manda um pulso de vez em quando
    if (t - idleSince.current > 4.5) {
      idleSince.current = t
      const { x, z } = spot(1)
      uniforms.uRipples.value[next.current].set(x, z, t)
      next.current = (next.current + 1) % MAX_RIPPLES
    }
  })

  return <points geometry={geometry} material={material} frustumCulled={false} />
}

export default function SignalField({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [coarse, setCoarse] = useState(false)
  const [still, setStill] = useState(false)

  useEffect(() => {
    setCoarse(window.matchMedia('(pointer: coarse)').matches)
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    // fora da tela ou com a aba escondida o campo para de desenhar
    let inView = true
    const update = () => setVisible(inView && !document.hidden)

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    io.observe(wrap.current!)
    document.addEventListener('visibilitychange', update)

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  return (
    <div ref={wrap} className={className} aria-hidden>
      <Canvas
        dpr={coarse ? [1, 1.5] : [1, 2]}
        camera={{ fov: FOV, near: 0.1, far: 90 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
      >
        <Field still={still} />
      </Canvas>
    </div>
  )
}
