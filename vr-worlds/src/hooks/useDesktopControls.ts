import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useXR } from '@react-three/xr'
import { Euler, Vector3 } from 'three'

const MOVE_SPEED = 3.5
const LOOK_SENSITIVITY = 0.0022
const EYE_HEIGHT = 1.6
const MAX_PITCH = Math.PI / 2 - 0.05

const forward = new Vector3()
const right = new Vector3()
const velocity = new Vector3()
const euler = new Euler(0, 0, 0, 'YXZ')

/**
 * WASD + pointer-lock mouse look so the worlds are explorable on a plain
 * desktop browser. Disabled while an XR session is presenting.
 */
export function useDesktopControls() {
  const camera = useThree((state) => state.camera)
  const domElement = useThree((state) => state.gl.domElement)
  const inSession = useXR((state) => state.session != null)
  const keys = useRef(new Set<string>())

  useEffect(() => {
    if (inSession) {
      return
    }
    const pressed = keys.current
    camera.position.set(0, EYE_HEIGHT, 6)
    camera.rotation.set(0, 0, 0, 'YXZ')

    const onKeyDown = (event: KeyboardEvent) => pressed.add(event.code)
    const onKeyUp = (event: KeyboardEvent) => pressed.delete(event.code)
    const onBlur = () => pressed.clear()
    const onPointerDown = () => {
      if (document.pointerLockElement !== domElement) {
        void domElement.requestPointerLock()
      }
    }
    const onMouseMove = (event: MouseEvent) => {
      if (document.pointerLockElement !== domElement) {
        return
      }
      euler.setFromQuaternion(camera.quaternion)
      euler.y -= event.movementX * LOOK_SENSITIVITY
      euler.x -= event.movementY * LOOK_SENSITIVITY
      euler.x = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, euler.x))
      camera.quaternion.setFromEuler(euler)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    window.addEventListener('mousemove', onMouseMove)
    domElement.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      window.removeEventListener('mousemove', onMouseMove)
      domElement.removeEventListener('pointerdown', onPointerDown)
      pressed.clear()
    }
  }, [camera, domElement, inSession])

  useFrame((_, delta) => {
    if (inSession || keys.current.size === 0) {
      return
    }
    camera.getWorldDirection(forward)
    forward.y = 0
    forward.normalize()
    right.crossVectors(forward, camera.up).normalize()

    velocity.set(0, 0, 0)
    if (keys.current.has('KeyW') || keys.current.has('ArrowUp')) velocity.add(forward)
    if (keys.current.has('KeyS') || keys.current.has('ArrowDown')) velocity.sub(forward)
    if (keys.current.has('KeyD') || keys.current.has('ArrowRight')) velocity.add(right)
    if (keys.current.has('KeyA') || keys.current.has('ArrowLeft')) velocity.sub(right)
    if (velocity.lengthSq() === 0) {
      return
    }
    const speed = keys.current.has('ShiftLeft') ? MOVE_SPEED * 2 : MOVE_SPEED
    camera.position.addScaledVector(velocity.normalize(), speed * delta)
    camera.position.y = EYE_HEIGHT
  })
}
