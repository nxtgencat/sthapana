import { useQuery } from '@tanstack/react-query'
import { listFaqs } from '../../data/repositories/content'

export const faqKey = ['faqs'] as const

export function useFaqs() {
  return useQuery({ queryKey: faqKey, queryFn: listFaqs, staleTime: 10 * 60_000 })
}

export async function resetDemoData(): Promise<void> {
  const { db } = await import('../../data/seed')
  db.reset()
}
