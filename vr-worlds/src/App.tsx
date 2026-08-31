import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { TeleportTarget, XR } from '@react-three/xr'
import { Group, Vector3 } from 'three'
import { Player } from './components/Player'
import { WorldSwitcher } from './components/WorldSwitcher'
import { Overlay } from './ui/Overlay'
import { defaultWorldId, worlds } from './worlds'
import { xrStore } from './xr/store'
import './ui/overlay.css'

export default function App() {
  const [worldId, setWorldId] = useState(defaultWorldId)
  const originRef = useRef<Group>(null)
  const world = worlds.find((entry) => entry.id === worldId) ?? worlds[0]
  const World = world.Component

  const teleport = (point: Vector3) => {
    originRef.current?.position.set(point.x, point.y, point.z)
  }

  return (
    <div className="app">
      <Canvas shadows camera={{ position: [0, 1.6, 6], fov: 70 }}>
        <XR store={xrStore}>
          <Suspense fallback={null}>
            <TeleportTarget onTeleport={teleport}>
              <World key={world.id} />
            </TeleportTarget>
            <WorldSwitcher activeId={world.id} onSelect={setWorldId} />
            <Player originRef={originRef} />
          </Suspense>
        </XR>
      </Canvas>
      <Overlay activeId={world.id} onSelect={setWorldId} />
    </div>
  )
}
