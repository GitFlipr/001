import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { Color, Group } from 'three'
import { worlds } from '../worlds'

/**
 * In-headset world switcher: a row of floating plaques the player can point at
 * to jump between worlds without taking the headset off.
 */
export function WorldSwitcher({
  activeId,
  onSelect,
}: {
  activeId: string
  onSelect: (id: string) => void
}) {
  const ref = useRef<Group>(null)

  useFrame(({ clock }) => {
    const group = ref.current
    if (group != null) {
      group.position.y = 1.55 + Math.sin(clock.elapsedTime * 0.8) * 0.03
    }
  })

  return (
    <group ref={ref} position={[0, 1.55, -2.2]}>
      {worlds.map((world, index) => {
        const active = world.id === activeId
        const x = (index - (worlds.length - 1) / 2) * 0.95
        return (
          <group key={world.id} position={[x, 0, 0]} onClick={() => onSelect(world.id)}>
            <mesh>
              <boxGeometry args={[0.88, 0.34, 0.04]} />
              <meshStandardMaterial
                color={active ? world.accent : '#14161f'}
                emissive={new Color(world.accent)}
                emissiveIntensity={active ? 0.9 : 0.25}
                roughness={0.35}
                metalness={0.4}
              />
            </mesh>
            <Text
              position={[0, 0, 0.03]}
              fontSize={0.075}
              maxWidth={0.78}
              textAlign="center"
              anchorX="center"
              anchorY="middle"
              color={active ? '#06070c' : '#e8edff'}
            >
              {world.name}
            </Text>
          </group>
        )
      })}
    </group>
  )
}
