import { Float, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Component, useRef } from 'react'
import * as THREE from 'three'
import { useMediaQuery } from '../hooks/useMediaQuery'

function OrbitalCore({ mobile }) {
  const group = useRef()
  const ringOne = useRef()
  const ringTwo = useRef()

  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.14
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.14, 0.04)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.1, 0.04)
    ringOne.current.rotation.z += delta * 0.22
    ringTwo.current.rotation.x -= delta * 0.15
  })

  return (
    <group ref={group} position={mobile ? [0, 0.6, 0] : [2.25, 0, 0]} scale={mobile ? 0.68 : 1}>
      <Float speed={1.5} rotationIntensity={0.45} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[1.38, 5]} />
          <MeshDistortMaterial color="#1a1235" emissive="#7452e8" emissiveIntensity={0.55} roughness={0.2} metalness={0.75} distort={0.3} speed={1.8} wireframe />
        </mesh>
        <mesh scale={0.72}>
          <icosahedronGeometry args={[1.25, 3]} />
          <MeshDistortMaterial color="#8467ff" emissive="#5e3ce0" emissiveIntensity={1.2} roughness={0.05} metalness={0.6} distort={0.22} speed={2.2} transparent opacity={0.7} />
        </mesh>
        <mesh scale={0.22}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#d9ffad" />
        </mesh>
      </Float>
      <mesh ref={ringOne} rotation={[1.1, 0.1, 0.2]}>
        <torusGeometry args={[2.05, 0.012, 8, 160]} />
        <meshBasicMaterial color="#b8ff65" transparent opacity={0.75} />
      </mesh>
      <mesh ref={ringTwo} rotation={[0.2, 0.2, 1.2]}>
        <torusGeometry args={[1.75, 0.006, 8, 160]} />
        <meshBasicMaterial color="#4de8ff" transparent opacity={0.65} />
      </mesh>
      <Float speed={2.4} floatIntensity={0.5}>
        <mesh position={[2.1, 0.05, 0]}>
          <octahedronGeometry args={[0.13]} /><meshBasicMaterial color="#b8ff65" />
        </mesh>
      </Float>
      <Float speed={2} floatIntensity={0.7}>
        <mesh position={[-1.2, 1.5, 0.4]}>
          <sphereGeometry args={[0.09, 16, 16]} /><meshBasicMaterial color="#4de8ff" />
        </mesh>
      </Float>
    </group>
  )
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    // WebGL can be blocked by browser or device policy; the CSS core keeps the hero usable.
  }

  render() {
    return this.state.failed ? <div className="hero-scene__fallback"><i /><i /><i /></div> : this.props.children
  }
}

export default function HeroScene() {
  const mobile = useMediaQuery('(max-width: 800px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <div className="hero-scene" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true, alpha: true }} frameloop={reducedMotion ? 'demand' : 'always'}>
          <ambientLight intensity={0.8} />
          <pointLight position={[5, 3, 4]} intensity={14} color="#9277ff" />
          <pointLight position={[-3, -2, 2]} intensity={8} color="#4de8ff" />
          <OrbitalCore mobile={mobile} />
          <Sparkles count={mobile ? 25 : 65} scale={[10, 6, 5]} size={1.4} speed={0.25} color="#c7baff" opacity={0.7} />
          <Stars radius={45} depth={20} count={mobile ? 250 : 700} factor={1.5} saturation={0.2} fade speed={0.2} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
