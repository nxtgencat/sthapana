import { AlertCircle } from 'lucide-react'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { PaymentMethods } from './PaymentMethods'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Field'
import type { PaymentMethod } from '@/data/repositories/payments'

/** Step 4: payment plus a final read-back of contact, address and delivery. */
export function PaymentStep({
  payment,
  setPayment,
  upiVpa,
  onUpiChange,
  cardNumber,
  onCardChange,
  cardExpiry,
  onExpiryChange,
  cardCvc,
  onCvcChange,
  bank,
  onBankChange,
  review,
  onPlace,
  processing,
  error,
}: {
  payment: PaymentMethod
  setPayment: (m: PaymentMethod) => void
  upiVpa: string
  onUpiChange: (v: string) => void
  cardNumber: string
  onCardChange: (v: string) => void
  cardExpiry: string
  onExpiryChange: (v: string) => void
  cardCvc: string
  onCvcChange: (v: string) => void
  bank: string
  onBankChange: (v: string) => void
  review: { contact: string; address: string; delivery: string; total: string }
  onPlace: () => void
  processing: boolean
  error: string | null
}) {
  return (
    <div>
      <PaymentMethods
        pincodeCod
        payment={payment}
        setPayment={setPayment}
        upiVpa={upiVpa}
        onUpiChange={onUpiChange}
        cardNumber={cardNumber}
        onCardChange={onCardChange}
        cardExpiry={cardExpiry}
        onExpiryChange={onExpiryChange}
        cardCvc={cardCvc}
        onCvcChange={onCvcChange}
        bank={bank}
        onBankChange={onBankChange}
      />

      <dl className="mt-5 divide-y divide-hairline-light border-y border-hairline-light text-[12.5px]">
        <ReviewRow label="Contact" value={review.contact} />
        <ReviewRow label="Deliver to" value={review.address} />
        <ReviewRow label="Delivery" value={review.delivery} />
        <ReviewRow label="Total" value={review.total} />
      </dl>

      {error ? (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-3 text-[12.5px] leading-snug text-kumkum-500"
        >
          <AlertCircle size={14} strokeWidth={1.8} className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}

      <Button variant="light" block size="lg" className="mt-5" onClick={onPlace} disabled={processing}>
        {processing ? 'Placing order…' : 'Place order'}
      </Button>
      <p className="mt-2.5 text-center text-[11.5px] leading-snug text-clay-600">
        Demo checkout. No real payment is taken. {brand.shipping.promise}.
      </p>
    </div>
  )
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <dt className="shrink-0 text-clay-600">{label}</dt>
      <dd className="text-right text-clay-800">{value}</dd>
    </div>
  )
}

export { Input, formatMoney }
