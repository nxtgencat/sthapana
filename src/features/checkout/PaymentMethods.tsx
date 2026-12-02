import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import type { PaymentMethod } from '@/data/repositories/payments'
import { Input } from '@/ui/Field'
import { cn } from '@/lib/cn'
import { validateUpi } from './validate'

const banks = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra']

export function PaymentMethods({
  pincodeCod,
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
}: {
  pincodeCod: boolean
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
}) {
  const upiInvalid = upiVpa.length > 0 && !validateUpi(upiVpa)

  const methods: { id: PaymentMethod; label: string; line: string; disabled?: boolean }[] = [
    { id: 'upi', label: 'UPI', line: 'Pay by any UPI app' },
    { id: 'card', label: 'Card', line: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking', label: 'Netbanking', line: 'All major banks' },
    {
      id: 'cod',
      label: 'Cash on delivery',
      line: `${formatMoney(brand.shipping.codFeePaise)} fee · up to ${formatMoney(brand.shipping.codLimitPaise)}`,
      disabled: !pincodeCod,
    },
  ]

  return (
    <div>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {methods.map((method) => (
          <label
            key={method.id}
            className={cn(
              'flex cursor-pointer items-start gap-2.5 rounded-[8px] border p-3 transition-colors',
              payment === method.id ? 'border-kumkum-500/50 bg-sandal-50' : 'border-hairline-light',
              method.disabled && 'cursor-not-allowed opacity-45',
            )}
          >
            <input
              type="radio"
              name="payment"
              checked={payment === method.id}
              disabled={method.disabled}
              onChange={() => setPayment(method.id)}
              className="mt-0.5 accent-kumkum-500"
            />
            <span className="text-[12.5px] leading-snug text-clay-800">
              {method.label}
              <span className="block text-[11.5px] text-clay-600">
                {method.disabled ? 'Not available at this pincode' : method.line}
              </span>
            </span>
          </label>
        ))}
      </div>

      <div className="mt-4">
        {payment === 'upi' ? (
          <div>
            <label htmlFor="upi" className="text-[12px] font-medium text-clay-800">
              UPI ID
            </label>
            <Input
              id="upi"
              tone="light"
              value={upiVpa}
              onChange={(e) => onUpiChange(e.target.value)}
              placeholder="name@bank"
              className="mt-1.5 h-10 text-[14px]"
              aria-describedby="upi-note"
              aria-invalid={upiInvalid || undefined}
              autoComplete="off"
            />
            <p
              id="upi-note"
              className={cn('mt-1.5 text-[11.5px]', upiInvalid ? 'text-kumkum-500' : 'text-clay-600')}
            >
              {upiInvalid
                ? 'Enter a UPI ID in the form name@bank.'
                : 'Demo: demo@okhdfc succeeds. A VPA containing “fail” declines.'}
            </p>
          </div>
        ) : payment === 'card' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="cardNumber" className="text-[12px] font-medium text-clay-800">
                Card number
              </label>
              <Input
                id="cardNumber"
                tone="light"
                value={cardNumber}
                onChange={(e) =>
                  onCardChange(
                    e.target.value
                      .replace(/\D/g, '')
                      .slice(0, 16)
                      .replace(/(.{4})/g, '$1 ')
                      .trim(),
                  )
                }
                placeholder="4111 1111 1111 1111"
                inputMode="numeric"
                className="mt-1.5 h-10 text-[14px]"
                autoComplete="cc-number"
              />
            </div>
            <div>
              <label htmlFor="cardExpiry" className="text-[12px] font-medium text-clay-800">
                Expiry
              </label>
              <Input
                id="cardExpiry"
                tone="light"
                value={cardExpiry}
                onChange={(e) => onExpiryChange(e.target.value.slice(0, 5))}
                placeholder="MM/YY"
                inputMode="numeric"
                className="mt-1.5 h-10 text-[14px]"
                autoComplete="cc-exp"
              />
            </div>
            <div>
              <label htmlFor="cardCvc" className="text-[12px] font-medium text-clay-800">
                CVC
              </label>
              <Input
                id="cardCvc"
                tone="light"
                value={cardCvc}
                onChange={(e) => onCvcChange(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="123"
                inputMode="numeric"
                className="mt-1.5 h-10 text-[14px]"
                autoComplete="cc-csc"
              />
            </div>
            <p className="text-[11.5px] text-clay-600 sm:col-span-2">
              Demo card 4111 1111 1111 1111 succeeds. A card ending 0002 declines.
            </p>
          </div>
        ) : payment === 'netbanking' ? (
          <div>
            <label htmlFor="bank" className="text-[12px] font-medium text-clay-800">
              Bank
            </label>
            <select
              id="bank"
              value={bank}
              onChange={(e) => onBankChange(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-[10px] border border-hairline-light bg-white px-3 text-[14px] text-clay-800 outline-none focus:border-kumkum-500/60"
            >
              {banks.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
        ) : (
          <p className="rounded-[8px] border border-hairline-light bg-sandal-50 p-3 text-[12px] leading-relaxed text-clay-600">
            Pay {formatMoney(brand.shipping.codFeePaise)} in cash when the order arrives. Keep the outer
            carton until you have checked the piece.
          </p>
        )}
      </div>
    </div>
  )
}
