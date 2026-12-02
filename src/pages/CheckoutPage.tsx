import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'
import { AlertCircle } from 'lucide-react'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { useCart } from '@/state/useCart'
import { cartStore } from '@/state/cart'
import { useCheckout } from '@/state/checkout'
import { useAuth } from '@/state/auth'
import { useCartTotals } from '@/features/cart/useCartTotals'
import { useAddresses } from '@/features/account/useAddresses'
import { usePincode } from '@/features/checkout/usePincode'
import { useCheckoutTotals } from '@/features/checkout/useCheckoutTotals'
import { CheckoutStep } from '@/features/checkout/CheckoutStep'
import { OrderSummary } from '@/features/checkout/OrderSummary'
import { PaymentStep } from '@/features/checkout/PaymentStep'
import {
  ContactFields,
  DeliveryChoice,
  NewAddressFields,
  SavedAddressList,
} from '@/features/checkout/CheckoutSections'
import { useContactForm, useAddressForm, type AddressForm } from '@/features/checkout/forms'
import { validateUpi, validators } from '@/features/checkout/validate'
import { charge } from '@/data/repositories/payments'
import { placeOrder } from '@/data/repositories/orders'
import { saveAddress } from '@/data/repositories/users'
import { tierLabels } from '@/data/repositories/products'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const cart = useCart()
  const draft = useCheckout()
  const setDraft = useCheckout((s) => s.set)
  const user = useAuth((s) => s.user)
  const addresses = useAddresses()
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const placedRef = useRef(false)
  const [step, setStep] = useState(() => {
    if (!draft.contactReady) return 0
    if (!draft.addressId) return 1
    return 3
  })
  const totals = useCartTotals()

  const contact = useContactForm({
    name: user?.name ?? draft.contactName,
    phone: user?.phone ?? draft.phone,
    email: draft.email,
  })
  const addressForm = useAddressForm({ name: user?.name ?? '', phone: user?.phone ?? '' })
  const contactReady = draft.contactReady

  const selectedAddress = addresses.data?.find((a) => a.id === draft.addressId)
  const pincodeQ = usePincode(selectedAddress?.pincode ?? '')
  const orderTotals = useCheckoutTotals({
    delivery: draft.delivery,
    payment: draft.payment,
    pincodeCod: pincodeQ.data?.cod ?? false,
  })

  useEffect(() => {
    if (cart.lines.length > 0) return
    if (placedRef.current || processing) return
    navigate('/cart', { replace: true })
  }, [cart.lines.length, processing, navigate])

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!processing) return
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [processing])

  function submitContact() {
    void contact.handleSubmit((values) => {
      setDraft({
        contactName: values.name,
        phone: values.phone,
        email: values.email ?? '',
        contactReady: true,
      })
      setStep(1)
    })()
  }

  async function submitNewAddress(values: AddressForm) {
    const saved = await saveAddress({ ...values, id: '' })
    setDraft({ addressId: saved.id })
    setStep(2)
    void addresses.refetch()
    toast('Address saved')
  }

  async function place() {
    setError(null)

    // 1. Address and contact must exist.
    if (!selectedAddress) {
      setError('Add a delivery address before placing the order.')
      setStep(1)
      return
    }
    if (!contactReady) {
      setError('Confirm your contact details first.')
      setStep(0)
      return
    }
    if (!pincodeQ.data) {
      setError('We could not verify delivery at this pincode.')
      return
    }

    // 2. Payment must be valid before we charge. This is the guard that was missing.
    if (draft.payment === 'upi' && !validateUpi(draft.upiVpa.trim())) {
      setError('Enter a UPI ID in the form name@bank.')
      return
    }
    if (draft.payment === 'card') {
      if (!validators.card(draft.cardNumber)) {
        setError('Enter a 16-digit demo card number.')
        return
      }
      if (!/^\d{2}\/\d{2}$/.test(draft.cardExpiry) || !/^\d{3,4}$/.test(draft.cardCvc)) {
        setError('Check the expiry and CVC.')
        return
      }
    }
    if (draft.payment === 'cod' && !orderTotals.codCheck.ok) {
      setError(orderTotals.codCheck.message)
      return
    }

    setProcessing(true)
    try {
      const payment = await charge({
        method: draft.payment,
        amountPaise: orderTotals.totalPaise,
        upiVpa: draft.upiVpa,
        cardNumber: draft.cardNumber,
        cardExpiry: draft.cardExpiry,
        cardCvc: draft.cardCvc,
        bank: draft.bank,
      })
      if (!payment.ok) {
        setError(payment.message)
        return
      }
      const order = await placeOrder({
        clientKey: draft.clientKey,
        items: cart.lines.map((line) => {
          const product = totals.products.find((p) => p.id === line.productId)
          const unit = product?.pricePaise ?? line.unitPaise ?? 0
          return {
            productId: line.productId,
            name: line.productName ?? product?.name ?? '',
            tier: product ? tierLabels[product.tier] : line.tier ?? '',
            qty: line.qty,
            unitPricePaise: unit,
            lineTotalPaise: unit * line.qty,
          }
        }),
        address: selectedAddress,
        contact: {
          name: draft.contactName,
          phone: draft.phone,
          email: draft.email || undefined,
        },
        delivery: {
          method: draft.delivery,
          label: draft.delivery === 'express' ? 'Express' : 'Standard',
          windowLabel:
            draft.delivery === 'express'
              ? `${brand.shipping.expressDays[0]}–${brand.shipping.expressDays[1]} working days`
              : `${brand.shipping.standardDays[0]}–${brand.shipping.standardDays[1]} working days`,
          feePaise: orderTotals.shippingPaise,
        },
        gift: { wrap: false, message: '', hidePrices: false },
        amounts: {
          subtotalPaise: orderTotals.subtotalPaise,
          discountPaise: orderTotals.discountPaise,
          giftWrapPaise: 0,
          shippingPaise: orderTotals.shippingPaise,
          codFeePaise: orderTotals.codFeePaise,
          totalPaise: orderTotals.totalPaise,
          gstIncludedPaise: orderTotals.gstIncludedPaise,
        },
        couponCode: cart.couponCode,
        payment: { method: draft.payment, label: payment.label, reference: payment.reference },
        note: cart.note || undefined,
        subtotalPaise: orderTotals.subtotalPaise,
        method: draft.delivery,
        pincodeCod: pincodeQ.data.cod,
        codLimitPaise: brand.shipping.codLimitPaise,
      })
      placedRef.current = true
      cartStore.clear()
      navigate(`/order/${order.id}`, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The order could not be placed.')
    } finally {
      setProcessing(false)
    }
  }

  if (cart.lines.length === 0 && !processing) return null

  const itemCount = cart.lines.reduce((n, l) => n + l.qty, 0)
  const standardFree =
    orderTotals.subtotalPaise - orderTotals.discountPaise >= brand.shipping.freeThresholdPaise

  return (
    <div className="container-page grid gap-9 py-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-14 lg:py-10">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-kumkum-500">Secure checkout</p>
            <h1 className="mt-1.5 font-display text-[clamp(24px,3vw,34px)] leading-tight text-clay-800">
              Four short steps.
            </h1>
          </div>
          <p className="num text-[12px] text-clay-600">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>

        {error ? (
          <div
            tabIndex={-1}
            ref={(node) => node?.focus()}
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-3"
          >
            <AlertCircle size={15} className="mt-0.5 shrink-0 text-kumkum-500" strokeWidth={1.8} />
            <p className="text-[12.5px] leading-snug text-kumkum-500">{error}</p>
          </div>
        ) : null}

        <div className="mt-5 border-t border-hairline-light">
          <CheckoutStep
            index={1}
            title="Contact"
            summary={contactReady ? `${draft.phone} · ${draft.contactName}` : undefined}
            open={step === 0}
            complete={contactReady}
            onOpen={() => setStep(0)}
          >
            <ContactFields form={contact} onSubmit={submitContact} />
          </CheckoutStep>

          <CheckoutStep
            index={2}
            title="Address and delivery"
            summary={
              selectedAddress
                ? `${selectedAddress.line1}, ${selectedAddress.city} ${selectedAddress.pincode} · ${
                    draft.delivery === 'express' ? 'Express' : 'Standard'
                  }`
                : undefined
            }
            open={step === 1}
            complete={Boolean(selectedAddress)}
            onOpen={() => setStep(1)}
          >
            <SavedAddressList
              addresses={addresses.data ?? []}
              selectedId={draft.addressId}
              onSelect={(id) => {
                setDraft({ addressId: id })
                setStep(2)
              }}
            />
            <p className="mb-2.5 text-[12px] text-clay-600">Or add a new address</p>
            <NewAddressFields
              form={addressForm}
              onSubmit={() => void addressForm.handleSubmit(submitNewAddress)()}
            />
          </CheckoutStep>

          <CheckoutStep
            index={3}
            title="Delivery"
            summary={draft.delivery === 'express' ? 'Express' : 'Standard'}
            open={step === 2}
            complete={step > 2}
            onOpen={() => setStep(2)}
          >
            <DeliveryChoice
              value={draft.delivery}
              onChange={(v) => setDraft({ delivery: v })}
              onContinue={() => setStep(3)}
              standardFree={standardFree}
            />
          </CheckoutStep>

          <CheckoutStep
            index={4}
            title="Payment"
            summary={
              draft.payment === 'cod'
                ? 'Cash on delivery'
                : draft.payment === 'card'
                  ? 'Card'
                  : draft.payment === 'netbanking'
                    ? 'Netbanking'
                    : 'UPI'
            }
            open={step === 3}
            complete={false}
            onOpen={() => setStep(3)}
          >
            <PaymentStep
              payment={draft.payment}
              setPayment={(payment) => setDraft({ payment })}
              upiVpa={draft.upiVpa}
              onUpiChange={(upiVpa) => setDraft({ upiVpa })}
              cardNumber={draft.cardNumber}
              onCardChange={(cardNumber) => setDraft({ cardNumber })}
              cardExpiry={draft.cardExpiry}
              onExpiryChange={(cardExpiry) => setDraft({ cardExpiry })}
              cardCvc={draft.cardCvc}
              onCvcChange={(cardCvc) => setDraft({ cardCvc })}
              bank={draft.bank}
              onBankChange={(bank) => setDraft({ bank })}
              review={{
                contact: `${draft.contactName}, ${draft.phone}`,
                address: selectedAddress
                  ? `${selectedAddress.line1}, ${selectedAddress.city} ${selectedAddress.pincode}`
                  : 'No address',
                delivery: `${draft.delivery === 'express' ? 'Express' : 'Standard'}, ${formatMoney(orderTotals.shippingPaise)}`,
                total: formatMoney(orderTotals.totalPaise),
              }}
              onPlace={() => void place()}
              processing={processing}
              error={null}
            />
          </CheckoutStep>
        </div>

        {step < 3 ? (
          <p className="mt-4 text-[12px] text-clay-600">
            Payment and the final total are on the next step.
          </p>
        ) : null}
      </div>

      <div>
        <OrderSummary
          onPlaceOrder={() => {
            setStep(3)
            void place()
          }}
          processing={processing}
          disabled={!selectedAddress || !contactReady || !pincodeQ.data}
          error={error}
        />
        {selectedAddress && pincodeQ.isSuccess && !pincodeQ.data ? (
          <p className="mt-3 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-3 text-[12px] leading-relaxed text-kumkum-500">
            We do not deliver to {selectedAddress.pincode} yet. Change the address, or write to
            care@srishtiartlier.example and we will look at it.
          </p>
        ) : null}
      </div>
    </div>
  )
}
