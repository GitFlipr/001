import { createXRStore } from '@react-three/xr'

export const xrStore = createXRStore({
  emulate: true,
  hand: { teleportPointer: true },
  controller: { teleportPointer: true },
})
