import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Search, ArrowRight } from 'lucide-react'
import { search, popularSearches } from '@/data/repositories/search'
import { useUi } from '@/state/ui'
import { Silhouette } from '@/ui/Placeholder'
import { formatMoney } from '@/lib/money'
import { lowestVariant } from '@/data/repositories/products'
import { cn } from '@/lib/cn'

const RECENT_KEY = 'sthapana-recent-searches'

function readRecent(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]') as string[]
  } catch {
    return []
  }
}

export function SearchOverlay() {
  const open = useUi((s) => s.searchOpen)
  const setOpen = useUi((s) => s.setSearchOpen)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [debounced, setDebounced] = useState('')
  const [active, setActive] = useState(-1)
  const [recent, setRecent] = useState<string[]>(readRecent)

  const popular = useQuery({ queryKey: ['popular-searches'], queryFn: popularSearches, enabled: open, staleTime: Infinity })
  const results = useQuery({
    queryKey: ['search', debounced],
    queryFn: () => search(debounced, 6),
    enabled: debounced.trim().length > 0,
  })

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 60)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      document.body.style.overflow = previous
    }
  }, [open])

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 180)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const flat = useMemo(() => results.data?.products ?? [], [results.data])

  function commit(term: string) {
    const trimmed = term.trim()
    if (!trimmed) return
    const next = [trimmed, ...recent.filter((r) => r !== trimmed)].slice(0, 5)
    setRecent(next)
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
    setOpen(false)
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(flat.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(-1, i - 1))
    } else if (e.key === 'Enter') {
      if (active >= 0 && flat[active]) {
        setOpen(false)
        navigate(`/product/${flat[active].slug}`)
      } else {
        commit(query)
      }
    }
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition-[opacity,visibility] duration-300',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <button
        type="button"
        className="absolute inset-0 bg-ink-950/88 backdrop-blur-[3px]"
        onClick={() => setOpen(false)}
        aria-label="Close search"
        tabIndex={-1}
      />
      <div className="container-page relative pt-[12vh]">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3 border-b border-gold-500/40 pb-3">
            <Search size={19} strokeWidth={1.4} className="shrink-0 text-gold-500" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(-1)
              }}
              onKeyDown={onKeyDown}
              placeholder="Search diyas, bells, gift sets…"
              className="h-12 w-full bg-transparent text-[20px] text-bone outline-none placeholder:text-bone-muted/75"
              aria-label="Search the catalogue"
              role="combobox"
              aria-expanded={flat.length > 0}
              aria-controls="search-results"
              aria-activedescendant={active >= 0 ? `search-result-${active}` : undefined}
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="shrink-0 rounded-full border border-hairline-dark px-3 py-1 text-[12px] text-bone-muted"
            >
              Esc
            </button>
          </div>

          <div id="search-results" className="mt-6" role="listbox" aria-label="Results">
            {debounced.trim() === '' ? (
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] text-bone-muted">Recent</p>
                  <div className="mt-3 flex flex-col">
                    {recent.length === 0 ? (
                      <p className="text-[13px] text-bone-muted/80">No recent searches on this device.</p>
                    ) : (
                      recent.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => commit(term)}
                          className="py-1.5 text-left text-[14px] text-bone-muted transition-colors hover:text-bone"
                        >
                          {term}
                        </button>
                      ))
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] text-bone-muted">Often looked for</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(popular.data ?? []).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => commit(term)}
                        className="rounded-full border border-hairline-dark px-3.5 py-1.5 text-[12.5px] text-bone-muted transition-colors hover:border-gold-500/40 hover:text-bone"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : results.isLoading ? (
              <p className="text-[13px] text-bone-muted">Looking…</p>
            ) : flat.length === 0 ? (
              <div>
                <p className="text-[14px] text-bone">Nothing matches “{debounced}”.</p>
                <p className="mt-1 text-[13px] text-bone-muted">
                  Try a piece of the name, a material, or an occasion.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(popular.data ?? []).map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => commit(term)}
                      className="rounded-full border border-hairline-dark px-3.5 py-1.5 text-[12.5px] text-bone-muted hover:text-bone"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <ul className="flex flex-col">
                {flat.map((product, i) => (
                  <li key={product.id} id={`search-result-${i}`} role="option" aria-selected={active === i}>
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setActive(i)}
                      className={cn(
                        'flex items-center gap-4 rounded-[10px] px-3 py-2.5 transition-colors',
                        active === i ? 'bg-ink-800' : 'hover:bg-ink-900',
                      )}
                    >
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-[8px] border border-hairline-dark bg-ink-900">
                        <div className="ember-glow absolute inset-0 opacity-60" />
                        <div className="relative grid h-full place-items-center p-1.5">
                          <Silhouette kind={product.procedural} />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] text-bone">{product.name}</p>
                        <p className="truncate text-[12px] text-bone-muted">{product.line}</p>
                      </div>
                      <span className="num text-[13px] text-bone-muted">
                        {formatMoney(lowestVariant(product).pricePaise)}
                      </span>
                      <ArrowRight size={14} className="shrink-0 text-bone-muted/75" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
                <li className="mt-2 border-t border-hairline-dark pt-2">
                  <button
                    type="button"
                    onClick={() => commit(query)}
                    className="flex w-full items-center justify-between rounded-[10px] px-3 py-2.5 text-left text-[13px] text-gold-300 hover:bg-ink-900"
                  >
                    See all results for “{query.trim()}”
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
