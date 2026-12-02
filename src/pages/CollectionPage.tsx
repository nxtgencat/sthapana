import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getCollection } from '@/data/repositories/collections'
import { ListingView, ListingHeader } from '@/features/catalog/ListingView'
import { useQuickAdd } from '@/features/cart/useQuickAdd'
import { ErrorState } from '@/ui/EmptyState'
import { RouteFallback } from '@/app/RouteFallback'

export default function CollectionPage() {
  const { slug = '' } = useParams()
  const quickAdd = useQuickAdd()
  const { data: collection, isLoading, isError, refetch } = useQuery({
    queryKey: ['collection', slug],
    queryFn: () => getCollection(slug),
    retry: false,
  })

  if (isLoading) return <RouteFallback />
  if (isError || !collection) {
    return (
      <div className="container-page pt-32">
        <ErrorState
          title="That collection is not here"
          body="It may have been renamed. Browse the full catalogue instead."
          onRetry={() => void refetch()}
        />
      </div>
    )
  }

  return (
    <>
      <ListingHeader eyebrow={collection.shortName} title={collection.description.split('.')[0]} line={collection.line} />
      <div className="container-page py-10 md:py-14">
        <ListingView collection={collection} onQuickAdd={quickAdd} />
        <div className="mt-16 rounded-[14px] border border-hairline-dark bg-ink-900/60 p-6 md:p-8">
          <p className="text-[12px] text-gold-500">About this collection</p>
          <p className="mt-3 max-w-[62ch] text-[14px] leading-[1.75] text-bone-muted">{collection.description}</p>
        </div>
      </div>
    </>
  )
}
