'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { emit } from '@/lib/line'

const MAX_RIPPLES = 8
const WIDTH = 46
const DEPTH = 30
const CENTER_Z = -7

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uDpr;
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
    gl_PointSize = (2.1 + glow * 4.2 + max(h, 0.0) * 1.6) * uDpr * (17.0 / -mv.z);

    vGlow = clamp(glow, 0.0, 1.0);
    vFade = smoothstep(36.0, 9.0, -mv.z);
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

function buildGrid(cols: number, rows: number) {
  const positions = new Float32Array(cols * rows * 3)
  let i = 0
  for (let z = 0; z < rows; z++) {
    for (let x = 0; x < cols; x++) {
      positions[i++] = (x / (cols - 1) - 0.5) * WIDTH
      positions[i++] = 0
      positions[i++] = CENTER_Z + (z / (rows - 1) - 0.5) * DEPTH
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return geometry
}

function Field({ dense, still }: { dense: boolean; still: boolean }) {
  const { camera, gl } = useThree()
  const geometry = useMemo(() => (dense ? buildGrid(210, 130) : buildGrid(110, 90)), [dense])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDpr: { value: 1 },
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
    camera.position.set(0, 4.4, 9)
    camera.lookAt(0, 0, -3)
    uniforms.uDpr.value = gl.getPixelRatio()
  }, [camera, gl, uniforms])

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
      return raycaster.ray.intersectPlane(ground, hit)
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

    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a, button')) return
      const point = project(e)
      if (!point) return
      ripple(point.x, point.z)
      idleSince.current = uniforms.uTime.value
      emit('toque', `x:${point.x.toFixed(1)} z:${point.z.toFixed(1)}`)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    ripple(0, -4)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [camera, gl, uniforms])

  useFrame((_, delta) => {
    if (still) return
    const t = (uniforms.uTime.value += Math.min(delta, 0.05))
    uniforms.uPointer.value.lerp(target.current, 0.12)

    // sem ninguém mexendo, a própria página manda um pulso de vez em quando
    if (t - idleSince.current > 4.5) {
      idleSince.current = t
      const x = (Math.random() - 0.5) * 22
      const z = -2 - Math.random() * 9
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
  const [dense, setDense] = useState(true)
  const [still, setStill] = useState(false)

  useEffect(() => {
    setDense(window.innerWidth > 760)
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(wrap.current!)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className={className} aria-hidden>
      <Canvas
        dpr={[1, 2]}
        camera={{ fov: 42, near: 0.1, far: 80 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
      >
        <Field dense={dense} still={still} />
      </Canvas>
    </div>
  )
}
