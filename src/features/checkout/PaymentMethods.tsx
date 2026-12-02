import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { useCheckout } from '@/state/checkout'
import { Input } from '@/ui/Field'
import { cn } from '@/lib/cn'

const banks = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra']

export function PaymentMethods({ pincodeCod }: { pincodeCod: boolean }) {
  const draft = useCheckout()
  const setDraft = useCheckout((s) => s.set)

  const methods = [
    { id: 'upi' as const, label: 'UPI', line: 'Pay by any UPI app' },
    { id: 'card' as const, label: 'Card', line: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking' as const, label: 'Netbanking', line: 'All major banks' },
    { id: 'cod' as const, label: 'Cash on delivery', line: `${formatMoney(brand.shipping.codFeePaise)} fee · up to ${formatMoney(brand.shipping.codLimitPaise)}` },
  ]

  return (
    <div>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {methods.map((method) => {
          const disabled = method.id === 'cod' && !pincodeCod
          return (
            <label
              key={method.id}
              className={cn(
                'flex items-start gap-2.5 rounded-[8px] border p-3 transition-colors',
                draft.payment === method.id ? 'border-clay-800/40 bg-white' : 'border-hairline-light',
                disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
              )}
            >
              <input
                type="radio"
                name="payment"
                checked={draft.payment === method.id}
                disabled={disabled}
                onChange={() => setDraft({ payment: method.id })}
                className="mt-0.5 accent-ink-900"
              />
              <span className="text-[12.5px] leading-snug text-clay-800">
                {method.label}
                <span className="block text-[11px] text-clay-600">
                  {disabled ? 'Not available at this pincode' : method.line}
                </span>
              </span>
            </label>
          )
        })}
      </div>

      <div className="mt-4">
        {draft.payment === 'upi' ? (
          <div>
            <label htmlFor="upi" className="text-[12px] font-medium text-clay-800">
              UPI ID
            </label>
            <Input
              id="upi"
              tone="light"
              value={draft.upiVpa}
              onChange={(e) => setDraft({ upiVpa: e.target.value })}
              placeholder="name@bank"
              className="mt-1.5 h-10 text-[14px]"
              aria-describedby="upi-note"
              autoComplete="off"
            />
            <p id="upi-note" className="mt-1.5 text-[11px] text-clay-600">
              Demo: <span className="font-mono">demo@okhdfc</span> succeeds; a VPA containing “fail” declines.
            </p>
          </div>
        ) : draft.payment === 'card' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="cardNumber" className="text-[12px] font-medium text-clay-800">
                Card number
              </label>
              <Input
                id="cardNumber"
                tone="light"
                value={draft.cardNumber}
                onChange={(e) =>
                  setDraft({
                    cardNumber: e.target.value
                      .replace(/\D/g, '')
                      .slice(0, 16)
                      .replace(/(.{4})/g, '$1 ')
                      .trim(),
                  })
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
                value={draft.cardExpiry}
                onChange={(e) => setDraft({ cardExpiry: e.target.value.slice(0, 5) })}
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
                value={draft.cardCvc}
                onChange={(e) => setDraft({ cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                placeholder="123"
                inputMode="numeric"
                className="mt-1.5 h-10 text-[14px]"
                autoComplete="cc-csc"
              />
            </div>
            <p className="text-[11px] text-clay-600 sm:col-span-2">
              Demo card <span className="font-mono">4111 1111 1111 1111</span> succeeds. A card ending 0002 declines.
            </p>
          </div>
        ) : draft.payment === 'netbanking' ? (
          <div>
            <label htmlFor="bank" className="text-[12px] font-medium text-clay-800">
              Bank
            </label>
            <select
              id="bank"
              value={draft.bank}
              onChange={(e) => setDraft({ bank: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-[8px] border border-hairline-light bg-white px-3 text-[14px] text-clay-800 outline-none focus:border-clay-800/40"
            >
              {banks.map((bank) => (
                <option key={bank}>{bank}</option>
              ))}
            </select>
          </div>
        ) : (
          <p className="rounded-[8px] border border-hairline-light bg-sandal-100/60 p-3 text-[12.5px] leading-relaxed text-clay-600">
            Pay {formatMoney(brand.shipping.codFeePaise)} in cash when the order arrives. Keep the outer carton
            until you have checked the piece.
          </p>
        )}
      </div>
    </div>
  )
}
