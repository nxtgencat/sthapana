import { useQuery } from '@tanstack/react-query'
import { getOrder, listOrders } from '../../data/repositories/orders'

export const orderKeys = {
  list: ['orders'] as const,
  detail: (id: string) => ['order', id] as const,
}

export function useOrders() {
  return useQuery({ queryKey: orderKeys.list, queryFn: listOrders })
}

export function useOrder(id: string) {
  return useQuery({ queryKey: orderKeys.detail(id), queryFn: () => getOrder(id), retry: false })
}
