import type { Pincode } from '../schemas'
import { pincodes } from '../db/store'
import { throughNetwork } from '../network'

export async function checkPincode(pincode: string): Promise<Pincode | null> {
  return throughNetwork(() => pincodes.find((p) => p.pincode === pincode) ?? null)
}

export async function listServiceablePincodes(): Promise<Pincode[]> {
  return throughNetwork(() => [...pincodes])
}
