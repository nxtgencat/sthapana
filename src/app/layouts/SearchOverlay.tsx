import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Search, ArrowRight, X } from 'lucide-react'
import { search, popularSearches } from '@/data/repositories/search'
import { useUi } from '@/state/ui'
import { formatMoney } from '@/lib/money'
import { cn } from '@/lib/cn'

const RECENT_KEY = 'srishti-recent-searches'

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

  const popular = useQuery({
    queryKey: ['popular-searches'],
    queryFn: popularSearches,
    enabled: open,
    staleTime: Infinity,
  })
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
        'fixed inset-0 z-50 transition-[opacity,visibility] duration-200',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <button
        type="button"
        className="absolute inset-0 bg-clay-800/35"
        onClick={() => setOpen(false)}
        aria-label="Close search"
        tabIndex={-1}
      />
      <div className="relative mx-auto mt-[10vh] w-[calc(100%-32px)] max-w-2xl">
        <div className="overflow-hidden rounded-[14px] border border-hairline-light bg-white shadow-deep">
          <div className="flex items-center gap-3 border-b border-hairline-light px-4">
            <Search size={18} strokeWidth={1.7} className="shrink-0 text-clay-600" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(-1)
              }}
              onKeyDown={onKeyDown}
              placeholder="Search sculptures, deities, realms…"
              className="h-14 w-full bg-transparent text-[17px] text-clay-800 outline-none placeholder:text-clay-600/60"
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
              className="grid size-8 shrink-0 place-items-center rounded-full text-clay-600 hover:bg-sandal-100 hover:text-clay-800"
              aria-label="Close search"
            >
              <X size={16} strokeWidth={1.8} />
            </button>
          </div>

          <div id="search-results" className="max-h-[62vh] overflow-y-auto p-3" role="listbox" aria-label="Results">
            {debounced.trim() === '' ? (
              <div className="grid gap-6 p-2 sm:grid-cols-2">
                <div>
                  <p className="text-[11.5px] font-medium text-clay-600">Recent</p>
                  <div className="mt-2 flex flex-col">
                    {recent.length === 0 ? (
                      <p className="text-[13px] text-clay-600">No recent searches on this device.</p>
                    ) : (
                      recent.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => commit(term)}
                          className="py-1.5 text-left text-[13.5px] text-clay-600 transition-colors hover:text-clay-800"
                        >
                          {term}
                        </button>
                      ))
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[11.5px] font-medium text-clay-600">Often looked for</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(popular.data ?? []).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => commit(term)}
                        className="rounded-full border border-hairline-light px-3 py-1.5 text-[12.5px] text-clay-600 transition-colors hover:border-kumkum-500/40 hover:text-clay-800"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : results.isLoading ? (
              <p className="p-2 text-[13px] text-clay-600">Looking…</p>
            ) : flat.length === 0 ? (
              <div className="p-2">
                <p className="text-[14px] text-clay-800">Nothing matches “{debounced}”.</p>
                <p className="mt-1 text-[13px] text-clay-600">
                  Try a deity's name, a realm, or a material.
                </p>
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
                        'flex items-center gap-3.5 rounded-[10px] px-2.5 py-2 transition-colors',
                        active === i ? 'bg-sandal-100' : 'hover:bg-sandal-100/70',
                      )}
                    >
                      <div className="crimson-velvet size-11 shrink-0 overflow-hidden rounded-[8px] border border-hairline-light">
                        {product.image ? (
                          <img src={product.image} alt="" className="h-full w-full object-cover" />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] text-clay-800">{product.name}</p>
                        <p className="truncate text-[12px] text-clay-600">{product.line}</p>
                      </div>
                      <span className="num shrink-0 text-[13px] text-clay-800">
                        {formatMoney(product.pricePaise)}
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-hairline-light pt-1">
                  <button
                    type="button"
                    onClick={() => commit(query)}
                    className="flex w-full items-center justify-between rounded-[10px] px-2.5 py-2.5 text-left text-[13px] text-kumkum-500 hover:bg-sandal-100"
                  >
                    See all results
                    <ArrowRight size={14} strokeWidth={1.8} />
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
