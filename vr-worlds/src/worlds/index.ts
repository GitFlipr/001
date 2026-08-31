import { type ComponentType } from 'react'
import { AuroraValley } from './AuroraValley'
import { NeonGrid } from './NeonGrid'
import { ZenGarden } from './ZenGarden'

export type World = {
  id: string
  name: string
  tagline: string
  accent: string
  Component: ComponentType
}

export const worlds: World[] = [
  {
    id: 'aurora-valley',
    name: 'Aurora Valley',
    tagline: 'Night peaks under drifting aurora curtains',
    accent: '#4be1c5',
    Component: AuroraValley,
  },
  {
    id: 'neon-grid',
    name: 'Neon Grid',
    tagline: 'Synthwave plain with pulsing pillars',
    accent: '#ff2e88',
    Component: NeonGrid,
  },
  {
    id: 'zen-garden',
    name: 'Zen Garden',
    tagline: 'Daylight sand garden, water and bamboo',
    accent: '#7ba05b',
    Component: ZenGarden,
  },
]

export const defaultWorldId = worlds[0].id
