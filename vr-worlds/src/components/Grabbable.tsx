import { type ReactNode, useRef, useState } from 'react'
import { type PointerEvent as XRPointerEvent } from '@pmndrs/pointer-events'
import { Group, Matrix4, Vector3 } from 'three'

const pointerMatrix = new Matrix4()
const targetMatrix = new Matrix4()
const parentInverse = new Matrix4()
const unitScale = new Vector3(1, 1, 1)
const decomposedScale = new Vector3()

type GrabbableProps = {
  children: ReactNode
  position?: [number, number, number]
  onGrabChange?: (grabbed: boolean) => void
}

/**
 * Makes its children pickable by an XR ray pointer or the mouse. The grabbed
 * object keeps its offset relative to the pointer, so it follows both the
 * pointer position and rotation until the pointer is released.
 */
export function Grabbable({ children, position, onGrabChange }: GrabbableProps) {
  const ref = useRef<Group>(null)
  const grab = useRef<{ pointerId: number; offset: Matrix4 } | null>(null)
  const [held, setHeld] = useState(false)

  const setGrabbed = (grabbed: boolean) => {
    setHeld(grabbed)
    onGrabChange?.(grabbed)
  }

  return (
    <group
      ref={ref}
      position={position}
      onPointerDown={(event: XRPointerEvent) => {
        const object = ref.current
        if (object == null || grab.current != null) {
          return
        }
        event.stopPropagation()
        object.setPointerCapture(event.pointerId)
        pointerMatrix.compose(event.pointerPosition, event.pointerQuaternion, unitScale)
        grab.current = {
          pointerId: event.pointerId,
          offset: pointerMatrix.clone().invert().multiply(object.matrixWorld),
        }
        setGrabbed(true)
      }}
      onPointerMove={(event: XRPointerEvent) => {
        const object = ref.current
        const state = grab.current
        if (object == null || state == null || state.pointerId !== event.pointerId) {
          return
        }
        event.stopPropagation()
        pointerMatrix.compose(event.pointerPosition, event.pointerQuaternion, unitScale)
        targetMatrix.multiplyMatrices(pointerMatrix, state.offset)
        if (object.parent != null) {
          targetMatrix.premultiply(parentInverse.copy(object.parent.matrixWorld).invert())
        }
        targetMatrix.decompose(object.position, object.quaternion, decomposedScale)
      }}
      onPointerUp={(event: XRPointerEvent) => {
        const object = ref.current
        if (object == null || grab.current?.pointerId !== event.pointerId) {
          return
        }
        object.releasePointerCapture(event.pointerId)
        grab.current = null
        setGrabbed(false)
      }}
    >
      <group scale={held ? 1.08 : 1}>{children}</group>
    </group>
  )
}
