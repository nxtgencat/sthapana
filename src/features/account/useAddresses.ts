import { useQuery } from '@tanstack/react-query'
import { listAddresses } from '../../data/repositories/users'

export const addressKeys = { list: ['addresses'] as const }

export function useAddresses() {
  return useQuery({ queryKey: addressKeys.list, queryFn: listAddresses })
}
