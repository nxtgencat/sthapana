import type { Faq } from '../schemas'
import { faqs } from '../db/occasions'
import { throughNetwork } from '../network'

export async function listFaqs(): Promise<Faq[]> {
  return throughNetwork(() => [...faqs])
}
