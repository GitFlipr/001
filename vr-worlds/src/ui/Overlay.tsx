import { useEffect, useState } from 'react'
import { worlds } from '../worlds'
import { xrStore } from '../xr/store'

export function Overlay({
  activeId,
  onSelect,
}: {
  activeId: string
  onSelect: (id: string) => void
}) {
  const [vrSupported, setVrSupported] = useState<boolean | null>(() =>
    navigator.xr == null ? false : null,
  )

  useEffect(() => {
    if (navigator.xr == null) {
      return
    }
    let cancelled = false
    navigator.xr
      .isSessionSupported('immersive-vr')
      .then((supported) => !cancelled && setVrSupported(supported))
      .catch(() => !cancelled && setVrSupported(false))
    return () => {
      cancelled = true
    }
  }, [])

  const active = worlds.find((world) => world.id === activeId) ?? worlds[0]

  return (
    <div className="overlay">
      <header className="overlay__header">
        <h1>VR Worlds</h1>
        <p style={{ color: active.accent }}>{active.tagline}</p>
      </header>

      <div className="overlay__worlds">
        {worlds.map((world) => (
          <button
            key={world.id}
            type="button"
            className={world.id === activeId ? 'chip chip--active' : 'chip'}
            style={{ borderColor: world.accent }}
            onClick={() => onSelect(world.id)}
          >
            {world.name}
          </button>
        ))}
      </div>

      <footer className="overlay__footer">
        <button type="button" className="enter" onClick={() => xrStore.enterVR()}>
          Enter VR
        </button>
        <p className="hint">
          {vrSupported === false
            ? 'No VR headset detected — explore on desktop with WASD + mouse look (click to capture the cursor).'
            : 'Headset: thumbstick to move, snap-turn to the side, point and squeeze to grab or teleport.'}
        </p>
      </footer>
    </div>
  )
}
