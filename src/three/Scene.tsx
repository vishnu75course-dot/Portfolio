import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

type Variant = 'hero' | 'cube' | 'contact'

function Network({ radius = 1, count = 48 }: { radius?: number; count?: number }) {
  const { positions, lines } = useMemo(() => {
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const angle = i * Math.PI * (3 - Math.sqrt(5))
      return new THREE.Vector3(Math.cos(angle) * r * radius, y * radius, Math.sin(angle) * r * radius)
    })
    const segments: number[] = []
    points.forEach((a, i) => points.slice(i + 1).forEach(b => {
      const distance = a.distanceTo(b)
      if (distance < radius * .65) segments.push(a.x, a.y, a.z, b.x, b.y, b.z)
    }))
    return {
      positions: new Float32Array(points.flatMap(p => [p.x, p.y, p.z])),
      lines: new Float32Array(segments),
    }
  }, [radius, count])
  return <>
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
      <pointsMaterial color="#79d9ff" size={.055} sizeAttenuation transparent opacity={.95} />
    </points>
    <lineSegments>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
      <lineBasicMaterial color="#168cff" transparent opacity={.45} />
    </lineSegments>
  </>
}

function SceneObjects({ variant, reduced }: { variant: Variant; reduced: boolean }) {
  const object = useRef<THREE.Group>(null)
  const rings = useRef<THREE.Group>(null)
  const satellites = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!object.current) return
    const t = state.clock.elapsedTime
    const targetX = reduced ? .12 : state.pointer.y * .22 + .1
    const targetY = reduced ? -.18 : state.pointer.x * .35 - .18
    object.current.rotation.x = THREE.MathUtils.damp(object.current.rotation.x, targetX, 3, delta)
    const drift = variant === 'hero' ? Math.sin(t * .3) * .035 : t * .09
    object.current.rotation.y = THREE.MathUtils.damp(object.current.rotation.y, targetY + (reduced ? 0 : drift), 3, delta)
    object.current.position.y = reduced ? 0 : Math.sin(t * 1.05) * .09
    if (rings.current && !reduced) {
      rings.current.rotation.z = variant === 'hero' ? Math.sin(t * .24) * .04 : -.35 + Math.sin(t * .24) * .2
      rings.current.rotation.y = variant === 'hero' ? Math.sin(t * .2) * .09 : -.25 + t * .11
    }
    if (satellites.current && !reduced) satellites.current.rotation.y = t * .15
    const scroll = variant === 'hero' && !reduced ? Math.min(window.scrollY / 900, 1) : 0
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 6.1 + scroll * .8, 2, delta)
  })
  return <>
    <ambientLight intensity={.65} />
    <directionalLight position={[3, 5, 4]} intensity={3} color="#a6dfff" />
    <pointLight position={[-3, 1, 2]} intensity={20} color="#007bff" />
    <pointLight position={[2, -3, -2]} intensity={18} color="#635bff" />
    <Environment resolution={128} frames={1}>
      <Lightformer intensity={3} position={[0, 4, 1]} scale={[5, 1, 1]} color="#d4efff" />
      <Lightformer intensity={2} position={[-4, 0, 1]} rotation={[0, Math.PI / 2, 0]} scale={[1, 5, 1]} color="#168cff" />
      <Lightformer intensity={2} position={[3, -2, -2]} scale={[3, 2, 1]} color="#635bff" />
    </Environment>
    <group ref={object}>
      {variant === 'hero' ? <>
        {[-.48, .48].map((angle, i) => <mesh key={angle} position={[0, -.02, -1.1]} rotation={[.95, 0, angle]} scale={[1, .65, 1]}>
          <torusGeometry args={[1.96, .006, 8, 160]} />
          <meshBasicMaterial color={i ? '#65d6ce' : '#b59aff'} transparent opacity={.55} />
        </mesh>)}
      </> : variant === 'cube' ? <>
        <mesh>
          <boxGeometry args={[1.85, 1.85, 1.85]} />
          <meshPhysicalMaterial color="#428fff" metalness={.15} roughness={.1} transparent opacity={.2} depthWrite={false} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1.86, 1.86, 1.86)]} />
          <lineBasicMaterial color="#65caff" transparent opacity={.9} />
        </lineSegments>
        <Network radius={.95} count={36} />
      </> : <>
        <mesh>
          <sphereGeometry args={[1.28, 64, 48]} />
          <meshPhysicalMaterial color="#63b5ff" metalness={.08} roughness={.08} transmission={.75} thickness={.45} ior={1.35} clearcoat={1} transparent opacity={.72} depthWrite={false} />
        </mesh>
        <group scale={.93}><Network radius={1.22} count={58} /></group>
        <mesh>
          <icosahedronGeometry args={[1.34, 2]} />
          <meshBasicMaterial color="#4dbdff" wireframe transparent opacity={.13} />
        </mesh>
      </>}
      <group ref={rings} position={variant === 'hero' ? [0, 0, -.3] : [0, 0, 0]} rotation={variant === 'hero' ? [.12, -.05, 0] : [.85, -.25, -.35]}>
        {(variant === 'hero' ? [1.94, 1.98, 2.02] : [1.62, 1.81]).map((radius, i) => <mesh key={radius} rotation={[i * .04, 0, 0]}>
          <torusGeometry args={[radius, variant === 'hero' ? .006 : (i ? .018 : .045), 12, 112]} />
          {variant === 'hero'
            ? <meshBasicMaterial color="#b59aff" transparent opacity={.8} />
            : <meshStandardMaterial color={i ? '#3aaaff' : '#a8c6e5'} metalness={.85} roughness={.2} />}
        </mesh>)}
      </group>
      {variant !== 'hero' && <group ref={satellites}>
        {[0, 1, 2].map(i => {
          const a = i * Math.PI * 2 / 3 + .4
          return <mesh key={i} position={[Math.cos(a) * 1.95, Math.sin(a) * 1.4, Math.sin(a) * .7]} rotation={[.4, a, .6]}>
            <octahedronGeometry args={[.12 + i * .025]} />
            <meshStandardMaterial color="#66bcff" metalness={.65} roughness={.2} />
          </mesh>
        })}
      </group>}
    </group>
  </>
}

export default function Scene({ variant = 'hero', reduced = false }: { variant?: Variant; reduced?: boolean }) {
  return <Canvas
    dpr={[1, 1.5]}
    camera={{ position: [0, 0, 6.1], fov: 42 }}
    gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
    frameloop={reduced ? 'demand' : 'always'}
    fallback={<div className="scene-fallback" />}
  >
    <SceneObjects variant={variant} reduced={reduced} />
  </Canvas>
}
