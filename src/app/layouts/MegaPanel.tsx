import { Link } from 'react-router'
import { useCollections } from '@/features/catalog/useCollections'
import { cn } from '@/lib/cn'

export function MegaPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data } = useCollections()
  return (
    <div
      id="mega-panel"
      className={cn(
        'absolute inset-x-0 top-full hidden origin-top border-b border-hairline-light bg-white shadow-lit transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] lg:block',
        open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0',
      )}
      aria-hidden={!open}
      onMouseLeave={onClose}
    >
      <div className="container-page py-7">
        <div className="grid grid-cols-4 gap-5">
          {(data ?? []).map((collection) => (
            <Link
              key={collection.slug}
              to={`/collections/${collection.slug}`}
              className="group flex flex-col gap-3"
              tabIndex={open ? 0 : -1}
              onClick={onClose}
            >
              <div className="crimson-velvet relative aspect-[4/3] overflow-hidden rounded-[10px]">
                {collection.cover ? (
                  <img
                    src={collection.cover}
                    alt=""
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                ) : null}
              </div>
              <div>
                <p className="font-display text-[16px] text-clay-800 transition-colors group-hover:text-kumkum-500">
                  {collection.name}
                </p>
                <p className="mt-1 text-[12px] leading-snug text-clay-600">{collection.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
