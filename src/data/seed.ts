import type { Collection, Coupon, Faq, Occasion, Order, Pincode, Product, Reminder, User } from './schemas'

/**
 * Demo persistence. Everything mutable lives here and is hydrated from localStorage
 * under one versioned key. Swapping this module for a server is described in data/README.md.
 */
const KEY = 'sthapana-demo-db'
const VERSION = 3

export interface DemoDb {
  version: number
  orders: Order[]
  addresses: import('./schemas').Address[]
  users: User[]
  wishlist: string[]
  reminders: Reminder[]
  idempotency: Record<string, string>
}

function emptyDb(): DemoDb {
  return {
    version: VERSION,
    orders: [],
    addresses: [],
    users: [],
    wishlist: [],
    reminders: [],
    idempotency: {},
  }
}

let cache: DemoDb | null = null
const listeners = new Set<() => void>()

function read(): DemoDb {
  if (cache) return cache
  if (typeof localStorage === 'undefined') {
    cache = emptyDb()
    return cache
  }
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      cache = emptyDb()
      return cache
    }
    const parsed = JSON.parse(raw) as DemoDb
    if (parsed.version !== VERSION) {
      cache = emptyDb()
      return cache
    }
    cache = { ...emptyDb(), ...parsed }
    return cache
  } catch {
    cache = emptyDb()
    return cache
  }
}

function write(next: DemoDb): void {
  cache = next
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* quota or private mode: the demo keeps working in memory */
    }
  }
  listeners.forEach((fn) => fn())
}

export const db = {
  read,
  subscribe(fn: () => void) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  },
  mutate(fn: (draft: DemoDb) => void) {
    const next: DemoDb = structuredClone(read())
    fn(next)
    write(next)
  },
  reset() {
    write(emptyDb())
  },
}

export type { Collection, Coupon, Faq, Occasion, Order, Pincode, Product, Reminder, User }
