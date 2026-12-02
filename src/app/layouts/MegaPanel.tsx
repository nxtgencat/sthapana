import { Link } from 'react-router'
import { useCollections } from '@/features/catalog/useCollections'
import { Silhouette } from '@/ui/Placeholder'
import { cn } from '@/lib/cn'

export function MegaPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data } = useCollections()
  return (
    <div
      id="mega-panel"
      className={cn(
        'absolute inset-x-0 top-full hidden origin-top border-b border-hairline-dark bg-ink-950/97 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] lg:block',
        open ? 'pointer-events-auto opacity-100 translate-y-0' : 'pointer-events-none opacity-0 -translate-y-1',
      )}
      aria-hidden={!open}
      onMouseLeave={onClose}
    >
      <div className="container-page py-8">
        <div className="grid grid-cols-6 gap-5">
          {(data ?? []).map((collection) => (
            <Link
              key={collection.slug}
              to={`/collections/${collection.slug}`}
              className="group flex flex-col gap-3"
              tabIndex={open ? 0 : -1}
              onClick={onClose}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-hairline-dark bg-ink-900">
                <div className="ember-glow absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-90" />
                <div className="relative grid h-full place-items-center">
                  <div className="h-[58%] w-[46%] transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-1">
                    <Silhouette kind={collection.silhouette} />
                  </div>
                </div>
              </div>
              <div>
                <p className="font-display text-[16px] text-bone transition-colors group-hover:text-gold-300">
                  {collection.name}
                </p>
                <p className="mt-1 text-[12px] leading-snug text-bone-muted">{collection.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
