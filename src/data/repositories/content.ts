import type { Faq } from '../schemas'
import { faqs } from '../db/store'
import { throughNetwork } from '../network'

export async function listFaqs(): Promise<Faq[]> {
  return throughNetwork(() => [...faqs])
}
