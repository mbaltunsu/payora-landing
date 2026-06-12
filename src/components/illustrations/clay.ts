/**
 * Shared clay-render color stops. Order: [light tint, mid hue, deep shade].
 * Every illustration builds its gradients from these so the kit stays cohesive.
 */
export const CLAY = {
  turq: ['#A8F0E6', '#00C9B3', '#0E7C7B'],
  turqDeep: ['#27B5A4', '#0E7C7B', '#0A5C5B'],
  sand: ['#FFE9BE', '#F5C97B', '#DD9C3C'],
  sandDeep: ['#E8A94D', '#C9821F', '#9C6312'],
  paper: ['#FFFFFF', '#EDF8F6', '#CFEDE7'],
  aquaDeep: ['#BFEAE4', '#9AD8CF', '#74BFB4'],
  ink: ['#33486499', '#15273C', '#0B1524'],
} as const

export type ClayTone = keyof typeof CLAY
