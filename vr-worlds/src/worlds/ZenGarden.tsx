import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Cloud, Clouds, Sky } from '@react-three/drei'
import { DoubleSide, Group, MeshBasicMaterial, RingGeometry } from 'three'
import { Grabbable } from '../components/Grabbable'

const LEAVES = [
  { x: 0.4, z: 0.05, heightFactor: 0.92, tilt: 0, yaw: 0.2, roll: -0.45, color: '#96c46f' },
  { x: -0.4, z: -0.05, heightFactor: 0.86, tilt: 0, yaw: -0.6, roll: 0.5, color: '#8ab863' },
  { x: 0.3, z: -0.3, heightFactor: 0.74, tilt: 0.2, yaw: 1.1, roll: -0.6, color: '#a3cf7c' },
  { x: -0.32, z: 0.28, heightFactor: 0.66, tilt: -0.15, yaw: -1.3, roll: 0.55, color: '#7fae5b' },
]

function Ripples() {
  const ref = useRef<Group>(null)
  const rings = useMemo(
    () =>
      Array.from({ length: 5 }, (_, index) => ({
        key: index,
        geometry: new RingGeometry(0.6 + index * 0.9, 0.72 + index * 0.9, 64),
        material: new MeshBasicMaterial({
          color: '#dff1ff',
          transparent: true,
          opacity: 0.35 - index * 0.05,
        }),
      })),
    [],
  )

  useFrame(({ clock }) => {
    const group = ref.current
    if (group == null) {
      return
    }
    group.children.forEach((child, index) => {
      const phase = (clock.elapsedTime * 0.35 + index * 0.2) % 1
      child.scale.setScalar(0.6 + phase * 1.6)
      const material = (child as unknown as { material: MeshBasicMaterial }).material
      material.opacity = 0.4 * (1 - phase)
    })
  })

  return (
    <group ref={ref} position={[0, 0.03, -11]} rotation={[-Math.PI / 2, 0, 0]}>
      {rings.map((ring) => (
        <mesh key={ring.key} geometry={ring.geometry} material={ring.material} />
      ))}
    </group>
  )
}

function StackingStone({
  position,
  size,
  color,
}: {
  position: [number, number, number]
  size: number
  color: string
}) {
  return (
    <Grabbable position={position}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[size, 20, 12]} />
        <meshStandardMaterial color={color} roughness={0.95} flatShading />
      </mesh>
    </Grabbable>
  )
}

function Bamboo({ position, height }: { position: [number, number, number]; height: number }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    const group = ref.current
    if (group == null) {
      return
    }
    group.rotation.z = Math.sin(clock.elapsedTime * 0.6 + position[0]) * 0.03
  })
  return (
    <group ref={ref} position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, height, 8]} />
        <meshStandardMaterial color="#7ba05b" roughness={0.8} />
      </mesh>
      {LEAVES.map((leaf, index) => (
        <mesh
          key={index}
          position={[leaf.x, height * leaf.heightFactor, leaf.z]}
          rotation={[leaf.tilt, leaf.yaw, leaf.roll]}
        >
          <planeGeometry args={[0.6, 0.13]} />
          <meshStandardMaterial color={leaf.color} side={DoubleSide} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

export function ZenGarden() {
  const stones = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const angle = (index / 7) * Math.PI * 2
        return {
          key: index,
          position: [Math.cos(angle) * 2.4, 0.55, Math.sin(angle) * 2.4] as [number, number, number],
          size: 0.18 + (index % 4) * 0.07,
          color: ['#8d8272', '#a89c8a', '#6f675c', '#b6a894'][index % 4],
        }
      }),
    [],
  )
  const bamboo = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => {
        const angle = (index / 26) * Math.PI * 2
        const radius = 9 + ((index * 3) % 5)
        return {
          key: index,
          position: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius] as [
            number,
            number,
            number,
          ],
          height: 3 + ((index * 7) % 5) * 0.5,
        }
      }),
    [],
  )

  return (
    <group>
      <color attach="background" args={['#dceaf2']} />
      <fog attach="fog" args={['#dceaf2', 20, 80]} />
      <Sky sunPosition={[8, 6, -12]} turbidity={4} rayleigh={0.6} />
      <hemisphereLight intensity={0.8} color="#ffffff" groundColor="#c8b89a" />
      <directionalLight
        position={[8, 12, -6]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Clouds>
        <Cloud position={[-14, 16, -24]} speed={0.15} opacity={0.22} color="#ffffff" segments={24} />
        <Cloud position={[16, 18, -28]} speed={0.1} opacity={0.18} color="#ffffff" segments={20} />
      </Clouds>

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[60, 64]} />
        <meshStandardMaterial color="#d9cdb2" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -11]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#5f97b5" roughness={0.15} metalness={0.2} />
      </mesh>
      <Ripples />

      <mesh position={[0, 0.15, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.2, 3.4, 0.3, 48]} />
        <meshStandardMaterial color="#cdbf9f" roughness={1} />
      </mesh>

      {stones.map((stone) => (
        <StackingStone
          key={stone.key}
          position={stone.position}
          size={stone.size}
          color={stone.color}
        />
      ))}
      {bamboo.map((stalk) => (
        <Bamboo key={stalk.key} position={stalk.position} height={stalk.height} />
      ))}
    </group>
  )
}
