'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { emit } from '@/lib/line'

const MAX_RIPPLES = 8
const NEAR_Z = 8
const FOV = 42
const CAMERA = new THREE.Vector3(0, 4.4, 9)

// O campo é recortado pelo que a câmera enxerga. Em paisagem ele é largo e
// raso; em retrato a câmera vê uma faixa estreita, então ele fica estreito,
// fundo (para subir até o topo da tela) e com os pontos mais juntos.
function layout(aspect: number) {
  const portrait = aspect < 1
  const depth = portrait ? 46 : 30
  const farZ = NEAR_Z - depth
  const reach = CAMERA.z - farZ
  const visible = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * aspect * reach
  const width = THREE.MathUtils.clamp(visible * 1.15, 12, 46)
  const step = portrait ? 0.24 : aspect < 1.25 ? 0.27 : 0.22

  return {
    width,
    depth,
    farZ,
    cols: Math.round(width / step),
    rows: Math.round(depth / step),
    fade: portrait ? 52 : 36,
    size: portrait ? 3.6 : 2.1,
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
  const { camera, gl, size } = useThree()

  // arredondado para o grid não ser refeito a cada pixel de resize
  const aspect = Math.round((size.width / Math.max(size.height, 1)) * 10) / 10
  const grid = useMemo(() => layout(aspect), [aspect])
  const geometry = useMemo(() => buildGrid(grid), [grid])
  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(
    () => ({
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
    }),
    [],
  )

  const next = useRef(0)
  const idleSince = useRef(0)
  const target = useRef(new THREE.Vector2(0, 99))

  useEffect(() => {
    camera.position.copy(CAMERA)
    camera.lookAt(0, 0, -3)
  }, [camera])

  useEffect(() => {
    uniforms.uSize.value = grid.size
    uniforms.uFade.value = grid.fade
  }, [grid, uniforms])

  useEffect(() => {
    const canvas = gl.domElement
    const raycaster = new THREE.Raycaster()
    const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
    const ndc = new THREE.Vector2()
    const hit = new THREE.Vector3()

    // O canvas fica atrás do texto, então os eventos vêm da janela e a
    // gente projeta o ponteiro no chão na mão.
    const project = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      if (e.clientY < box.top || e.clientY > box.bottom) return null
      ndc.set(
        ((e.clientX - box.left) / box.width) * 2 - 1,
        -((e.clientY - box.top) / box.height) * 2 + 1,
      )
      raycaster.setFromCamera(ndc, camera)
      // acima do horizonte o raio não toca o chão: vale a borda do fundo
      if (!raycaster.ray.intersectPlane(ground, hit)) hit.set(ndc.x * grid.width * 0.5, 0, grid.farZ)
      hit.x = THREE.MathUtils.clamp(hit.x, -grid.width / 2, grid.width / 2)
      hit.z = THREE.MathUtils.clamp(hit.z, grid.farZ, NEAR_Z)
      return hit
    }

    const ripple = (x: number, z: number) => {
      uniforms.uRipples.value[next.current].set(x, z, uniforms.uTime.value)
      next.current = (next.current + 1) % MAX_RIPPLES
    }

    const onMove = (e: PointerEvent) => {
      const point = project(e)
      if (point) target.current.set(point.x, point.z)
      else target.current.set(0, 99)
    }

    const fire = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a, button, [role="dialog"]')) return
      const point = project(e)
      if (!point) return
      ripple(point.x, point.z)
      idleSince.current = uniforms.uTime.value
      emit('toque', `x:${point.x.toFixed(1)} z:${point.z.toFixed(1)}`)
    }

    // Com mouse o clique vale na hora. No dedo só vale o toque parado: quem
    // encosta para rolar a página não está pedindo uma onda.
    let start: { x: number; y: number; at: number } | null = null

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') fire(e)
      else start = { x: e.clientX, y: e.clientY, at: e.timeStamp }
    }

    const onUp = (e: PointerEvent) => {
      if (!start) return
      const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y)
      const held = e.timeStamp - start.at
      start = null
      if (moved < 10 && held < 600) fire(e)
    }

    const onCancel = () => {
      start = null
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
    }
  }, [camera, gl, uniforms, grid])

  // a onda de boas-vindas
  useEffect(() => {
    uniforms.uRipples.value[next.current].set(0, -4, uniforms.uTime.value)
    next.current = (next.current + 1) % MAX_RIPPLES
  }, [uniforms])

  useFrame((_, delta) => {
    uniforms.uDpr.value = gl.getPixelRatio()
    if (still) return
    const t = (uniforms.uTime.value += Math.min(delta, 0.05))
    uniforms.uPointer.value.lerp(target.current, 0.12)

    // sem ninguém mexendo, a própria página manda um pulso de vez em quando
    if (t - idleSince.current > 4.5) {
      idleSince.current = t
      const x = (Math.random() - 0.5) * grid.width * 0.5
      const z = -2 - Math.random() * (grid.depth * 0.3)
      uniforms.uRipples.value[next.current].set(x, z, t)
      next.current = (next.current + 1) % MAX_RIPPLES
    }
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  )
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
