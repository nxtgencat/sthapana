import type { Occasion, Pincode } from '../schemas'
import { occasions, pincodes } from '../db/occasions'
import { throughNetwork, NotFoundError } from '../network'

export async function listOccasions(): Promise<Occasion[]> {
  return throughNetwork(() => [...occasions])
}

export async function getOccasion(slug: string): Promise<Occasion> {
  return throughNetwork(() => {
    const found = occasions.find((o) => o.slug === slug)
    if (!found) throw new NotFoundError('That occasion is not listed.')
    return found
  })
}

export async function checkPincode(pincode: string): Promise<Pincode | null> {
  return throughNetwork(() => pincodes.find((p) => p.pincode === pincode) ?? null)
}

export async function listServiceablePincodes(): Promise<Pincode[]> {
  return throughNetwork(() => [...pincodes])
}
