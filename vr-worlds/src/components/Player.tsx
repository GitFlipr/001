import { type RefObject } from 'react'
import { XROrigin, useXRControllerLocomotion } from '@react-three/xr'
import { Group } from 'three'
import { useDesktopControls } from '../hooks/useDesktopControls'

/**
 * Player rig: thumbstick locomotion with snap turning in VR, WASD + mouse look
 * on desktop. `originRef` is also used by teleport targets to move the rig.
 */
export function Player({ originRef }: { originRef: RefObject<Group | null> }) {
  useXRControllerLocomotion(originRef, { speed: 2.5 }, { type: 'snap', degrees: 45 })
  useDesktopControls()

  return <XROrigin ref={originRef} />
}
