import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Grid, Text } from '@react-three/drei'
import { Color, Group } from 'three'
import { Grabbable } from '../components/Grabbable'

const PALETTE = ['#ff2e88', '#00e5ff', '#ffe14d', '#7cff4d', '#b34dff']

function Pillar({ index, count }: { index: number; count: number }) {
  const ref = useRef<Group>(null)
  const angle = (index / count) * Math.PI * 2
  const radius = 11
  const color = PALETTE[index % PALETTE.length]

  useFrame(({ clock }) => {
    const group = ref.current
    if (group == null) {
      return
    }
    const pulse = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 1.6 + index * 0.6)
    group.scale.y = 1 + pulse * 1.6
  })

  return (
    <group ref={ref} position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}>
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.9, 3, 0.9]} />
        <meshStandardMaterial
          color="#10021f"
          emissive={new Color(color)}
          emissiveIntensity={0.9}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
    </group>
  )
}

function ToneCube({ position, color }: { position: [number, number, number]; color: string }) {
  const [active, setActive] = useState(false)
  const ref = useRef<Group>(null)

  useFrame((_, delta) => {
    const group = ref.current
    if (group == null) {
      return
    }
    group.rotation.x += delta * (active ? 1.6 : 0.2)
    group.rotation.y += delta * (active ? 2.1 : 0.3)
  })

  return (
    <Grabbable position={position}>
      <group ref={ref} onClick={() => setActive((value) => !value)}>
        <mesh>
          <boxGeometry args={[0.45, 0.45, 0.45]} />
          <meshStandardMaterial
            color="#150826"
            emissive={new Color(color)}
            emissiveIntensity={active ? 2.4 : 0.8}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
        <pointLight color={color} intensity={active ? 8 : 2} distance={6} />
      </group>
    </Grabbable>
  )
}

export function NeonGrid() {
  const cubes = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2
        return {
          key: index,
          position: [Math.cos(angle) * 2.6, 1.1 + (index % 3) * 0.35, Math.sin(angle) * 2.6] as [
            number,
            number,
            number,
          ],
          color: PALETTE[index % PALETTE.length],
        }
      }),
    [],
  )

  return (
    <group>
      <color attach="background" args={['#07000f']} />
      <fog attach="fog" args={['#12002b', 8, 45]} />
      <ambientLight intensity={0.25} color="#8a2bff" />
      <directionalLight position={[0, 10, 5]} intensity={0.4} color="#ff2e88" />

      <Grid
        args={[80, 80]}
        cellSize={1}
        cellThickness={1}
        cellColor="#5c1a80"
        sectionSize={5}
        sectionThickness={1.6}
        sectionColor="#ff2e88"
        fadeDistance={55}
        fadeStrength={1.2}
        infiniteGrid
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[60, 64]} />
        <meshStandardMaterial color="#0a0016" roughness={0.4} metalness={0.6} />
      </mesh>

      <mesh position={[0, 9, -34]}>
        <circleGeometry args={[9, 64]} />
        <meshBasicMaterial color="#ff2e88" />
      </mesh>
      <mesh position={[0, 9, -33.9]}>
        <ringGeometry args={[9.2, 12, 64]} />
        <meshBasicMaterial color="#ff2e88" transparent opacity={0.2} />
      </mesh>

      <Text position={[0, 4.2, -12]} fontSize={0.9} color="#00e5ff" anchorX="center">
        NEON GRID
      </Text>

      {Array.from({ length: 16 }, (_, index) => (
        <Pillar key={index} index={index} count={16} />
      ))}
      {cubes.map((cube) => (
        <ToneCube key={cube.key} position={cube.position} color={cube.color} />
      ))}
    </group>
  )
}
