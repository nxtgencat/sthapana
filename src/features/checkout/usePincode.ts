import { useQuery } from '@tanstack/react-query'
import { checkPincode } from '../../data/repositories/occasions'

export const pincodeKey = (pincode: string) => ['pincode', pincode] as const

export function usePincode(pincode: string) {
  const enabled = /^\d{6}$/.test(pincode)
  return useQuery({
    queryKey: pincodeKey(pincode),
    queryFn: () => checkPincode(pincode),
    enabled,
    staleTime: 5 * 60_000,
  })
}
