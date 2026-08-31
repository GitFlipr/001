import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import { AdditiveBlending, CanvasTexture, Color, DoubleSide, Group, Mesh } from 'three'
import { Grabbable } from '../components/Grabbable'

const AURORA_COLORS = ['#4be1c5', '#7c6cff', '#39a0ff', '#b06cff']

/** Vertical soft-edged gradient used to fade the aurora curtains out. */
function useCurtainTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 256
    const context = canvas.getContext('2d')
    if (context != null) {
      const gradient = context.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, 'rgba(255,255,255,0)')
      gradient.addColorStop(0.45, 'rgba(255,255,255,0.85)')
      gradient.addColorStop(1, 'rgba(255,255,255,0)')
      context.fillStyle = gradient
      context.fillRect(0, 0, canvas.width, canvas.height)
    }
    return new CanvasTexture(canvas)
  }, [])
}

function AuroraCurtain({ offset, color }: { offset: number; color: string }) {
  const ref = useRef<Mesh>(null)
  const texture = useCurtainTexture()

  useFrame(({ clock }) => {
    const mesh = ref.current
    if (mesh == null) {
      return
    }
    const time = clock.elapsedTime * 0.18 + offset
    mesh.position.x = Math.sin(time) * 16
    mesh.rotation.y = Math.sin(time * 0.7) * 0.4
    mesh.scale.y = 1 + Math.sin(time * 1.1) * 0.2
    mesh.scale.x = 0.8 + Math.sin(time * 0.5) * 0.25
  })

  return (
    <mesh ref={ref} position={[0, 24, -42]}>
      <planeGeometry args={[18, 34]} />
      <meshBasicMaterial
        color={color}
        map={texture}
        transparent
        opacity={0.22}
        depthWrite={false}
        blending={AdditiveBlending}
        side={DoubleSide}
      />
    </mesh>
  )
}

function Peaks() {
  const peaks = useMemo(
    () =>
      Array.from({ length: 22 }, (_, index) => {
        const angle = (index / 22) * Math.PI * 2
        const radius = 46 + ((index * 7) % 13)
        const height = 14 + ((index * 11) % 17)
        return {
          key: index,
          position: [Math.cos(angle) * radius, height / 2 - 1, Math.sin(angle) * radius] as const,
          height,
          radius: 9 + ((index * 5) % 7),
        }
      }),
    [],
  )
  return (
    <group>
      {peaks.map((peak) => (
        <mesh key={peak.key} position={peak.position}>
          <coneGeometry args={[peak.radius, peak.height, 5]} />
          <meshStandardMaterial color="#1b2440" roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  )
}

function Orb({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<Group>(null)
  const grabbed = useRef(false)
  useFrame(({ clock }) => {
    const group = ref.current
    if (group == null || grabbed.current) {
      return
    }
    group.position.y = position[1] + Math.sin(clock.elapsedTime * 0.9 + position[0]) * 0.25
    group.rotation.y += 0.005
  })
  return (
    <group ref={ref} position={position}>
      <Grabbable onGrabChange={(value) => (grabbed.current = value)}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.26, 1]} />
          <meshStandardMaterial
            color="#0d1428"
            emissive={new Color(color)}
            emissiveIntensity={0.7}
            metalness={0.6}
            roughness={0.2}
            flatShading
          />
        </mesh>
        <mesh scale={1.22}>
          <icosahedronGeometry args={[0.26, 1]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.45} />
        </mesh>
        <pointLight color={color} intensity={4} distance={6} />
      </Grabbable>
    </group>
  )
}

export function AuroraValley() {
  const orbs = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => {
        const angle = (index / 6) * Math.PI * 2
        return {
          key: index,
          position: [Math.cos(angle) * 3.2, 1.3, Math.sin(angle) * 3.2] as [number, number, number],
          color: AURORA_COLORS[index % AURORA_COLORS.length],
        }
      }),
    [],
  )

  return (
    <group>
      <color attach="background" args={['#060915']} />
      <fog attach="fog" args={['#0a1024', 12, 90]} />
      <hemisphereLight intensity={0.35} color="#6f8cff" groundColor="#0b1020" />
      <directionalLight position={[-8, 14, -6]} intensity={0.5} color="#9fd8ff" />

      <Stars radius={120} depth={60} count={6000} factor={4} fade speed={0.6} />
      {AURORA_COLORS.map((color, index) => (
        <AuroraCurtain key={color} color={color} offset={index * 1.7} />
      ))}
      <Sparkles count={140} scale={[30, 8, 30]} size={3} speed={0.25} color="#bcd9ff" />
      <Peaks />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[60, 64]} />
        <meshStandardMaterial color="#101a33" roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -14]}>
        <circleGeometry args={[9, 48]} />
        <meshStandardMaterial
          color="#12314a"
          roughness={0.08}
          metalness={0.85}
          envMapIntensity={0.6}
        />
      </mesh>

      {orbs.map((orb) => (
        <Orb key={orb.key} position={orb.position} color={orb.color} />
      ))}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.6, 0.04, 8, 96]} />
        <meshBasicMaterial color="#4be1c5" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}
