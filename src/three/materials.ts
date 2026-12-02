import type { FinishId } from '@/data/schemas'

export interface FinishSpec {
  id: FinishId
  label: string
  color: string
  metalness: number
  roughness: number
  clearcoat: number
  clearcoatRoughness: number
  sheen: number
  sheenColor: string
  emissive: string
  emissiveIntensity: number
}

export const finishes: Record<FinishId, FinishSpec> = {
  'antique-brass': {
    id: 'antique-brass',
    label: 'Antique Brass',
    color: '#B98A3E',
    metalness: 1,
    roughness: 0.35,
    clearcoat: 0.2,
    clearcoatRoughness: 0.45,
    sheen: 0,
    sheenColor: '#000000',
    emissive: '#3A2005',
    emissiveIntensity: 0.18,
  },
  'matte-obsidian': {
    id: 'matte-obsidian',
    label: 'Matte Obsidian',
    color: '#1A1513',
    metalness: 0.1,
    roughness: 0.55,
    clearcoat: 0.05,
    clearcoatRoughness: 0.9,
    sheen: 0.18,
    sheenColor: '#4A3A2A',
    emissive: '#0A0605',
    emissiveIntensity: 0.1,
  },
  'ivory-stone': {
    id: 'ivory-stone',
    label: 'Ivory Stone',
    color: '#D9CDB4',
    metalness: 0.04,
    roughness: 0.6,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0.5,
    sheenColor: '#FFF4DC',
    emissive: '#2A241C',
    emissiveIntensity: 0.08,
  },
  rosewood: {
    id: 'rosewood',
    label: 'Rosewood',
    color: '#4A2A1E',
    metalness: 0.12,
    roughness: 0.5,
    clearcoat: 0.16,
    clearcoatRoughness: 0.5,
    sheen: 0.25,
    sheenColor: '#8A5A3A',
    emissive: '#160A06',
    emissiveIntensity: 0.1,
  },
}

export const finishIds = Object.keys(finishes) as FinishId[]

export function finishLabel(id: FinishId): string {
  return finishes[id].label
}

export const finishSwatch: Record<FinishId, string> = {
  'antique-brass': '#C79A4E',
  'matte-obsidian': '#55483F',
  'ivory-stone': '#D9CDB4',
  rosewood: '#8A4E36',
}

export const CAMERA = {
  position: [0, 0.72, 2.35] as [number, number, number],
  fov: 34,
  target: [0, 0.42, 0] as [number, number, number],
  minDistance: 1.5,
  maxDistance: 3.2,
  minPolar: (20 * Math.PI) / 180,
  maxPolar: (95 * Math.PI) / 180,
}

export function sizeScale(sizeInches: number): number {
  return Math.min(1.35, Math.max(0.72, 0.7 + sizeInches * 0.048))
}
