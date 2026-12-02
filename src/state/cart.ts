const STORAGE = 'srishti-cart-v1'

export interface CartLineState {
  productId: string
  qty: number
  engraving?: string
  giftWrap?: boolean
  /** Cached display fields so the drawer renders before products load. */
  productName?: string
  productSlug?: string
  tier?: string
  unitPaise?: number
  image?: string | null
}

interface Persisted {
  lines: CartLineState[]
  note: string
  couponCode: string | null
}

function load(): Persisted {
  const empty = { lines: [], note: '', couponCode: null }
  if (typeof localStorage === 'undefined') return empty
  try {
    const raw = localStorage.getItem(STORAGE)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Persisted
    return { ...empty, ...parsed }
  } catch {
    return empty
  }
}

let state: Persisted = load()
const subscribers = new Set<() => void>()

function persist() {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }
  subscribers.forEach((s) => s())
}

function emit(next: Partial<Persisted>) {
  state = { ...state, ...next }
  persist()
}

export const cartStore = {
  getSnapshot: () => state,
  subscribe(fn: () => void) {
    subscribers.add(fn)
    return () => subscribers.delete(fn)
  },
  add(line: CartLineState) {
    const index = state.lines.findIndex(
      (l) =>
        l.productId === line.productId &&
        (l.engraving ?? '') === (line.engraving ?? '') &&
        Boolean(l.giftWrap) === Boolean(line.giftWrap),
    )
    if (index === -1) {
      emit({ lines: [...state.lines, { ...line, qty: Math.min(Math.max(line.qty, 1), 99) }] })
      return
    }
    const lines = [...state.lines]
    lines[index] = { ...lines[index], qty: Math.min(lines[index].qty + line.qty, 99) }
    emit({ lines })
  },
  setQty(index: number, qty: number) {
    if (qty <= 0) {
      emit({ lines: state.lines.filter((_, i) => i !== index) })
      return
    }
    emit({ lines: state.lines.map((l, i) => (i === index ? { ...l, qty: Math.min(qty, 99) } : l)) })
  },
  remove(index: number) {
    emit({ lines: state.lines.filter((_, i) => i !== index) })
  },
  restore(index: number, line: CartLineState) {
    const lines = [...state.lines]
    lines.splice(index, 0, line)
    emit({ lines })
  },
  setNote(note: string) {
    emit({ note })
  },
  setCoupon(code: string | null) {
    emit({ couponCode: code })
  },
  clear() {
    state = { lines: [], note: '', couponCode: null }
    persist()
  },
  count(): number {
    return state.lines.reduce((sum, l) => sum + l.qty, 0)
  },
}
