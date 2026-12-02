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
import { PaymentMethods } from '@/features/checkout/PaymentMethods'
import {
  ContactFields,
  DeliveryChoice,
  GiftFields,
  NewAddressFields,
  SavedAddressList,
} from '@/features/checkout/CheckoutSections'
import { useContactForm, useAddressForm, type AddressForm } from '@/features/checkout/forms'
import { charge } from '@/data/repositories/payments'
import { placeOrder } from '@/data/repositories/orders'
import { saveAddress } from '@/data/repositories/users'
import { Button } from '@/ui/Button'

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
    return 4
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
    // After a successful order the cart clears and we navigate away ourselves;
    // only bounce to the cart page when nothing is in flight.
    const t = setTimeout(() => {
      if (!placedRef.current && !processing) navigate('/cart', { replace: true })
    }, 400)
    return () => clearTimeout(t)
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
    if (draft.payment === 'cod' && !orderTotals.codCheck.ok) {
      setError(orderTotals.codCheck.message)
      return
    }
    setError(null)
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
          const variant = product?.variants.find((v) => v.id === line.variantId)
          return {
            productId: line.productId,
            variantId: line.variantId,
            name: line.productName ?? product?.name ?? '',
            sizeLabel: line.sizeLabel ?? variant?.sizeLabel ?? '',
            finishLabel: line.finish ?? variant?.finish ?? '',
            qty: line.qty,
            unitPricePaise: variant?.pricePaise ?? line.unitPaise ?? 0,
            lineTotalPaise: (variant?.pricePaise ?? line.unitPaise ?? 0) * line.qty,
            engraving: line.engraving,
            giftWrap: line.giftWrap,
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
        gift: draft.gift,
        amounts: {
          subtotalPaise: orderTotals.subtotalPaise,
          discountPaise: orderTotals.discountPaise,
          giftWrapPaise: orderTotals.giftWrapPaise,
          shippingPaise: orderTotals.shippingPaise,
          codFeePaise: orderTotals.codFeePaise,
          totalPaise: orderTotals.totalPaise,
          gstIncludedPaise: orderTotals.gstIncludedPaise,
        },
        couponCode: cart.couponCode,
        payment: { method: draft.payment, label: payment.label, reference: payment.reference },
        note: draft.note || cart.note || undefined,
        subtotalPaise: orderTotals.subtotalPaise,
        method: draft.delivery,
        pincodeCod: pincodeQ.data.cod,
        codLimitPaise: brand.shipping.codLimitPaise,
      })
      cartStore.clear()
      placedRef.current = true
      navigate(`/order/${order.id}`, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The order could not be placed.')
    } finally {
      setProcessing(false)
    }
  }

  if (cart.lines.length === 0 && !processing) return null

  const itemCount = cart.lines.reduce((n, l) => n + l.qty, 0)
  const standardFree = orderTotals.subtotalPaise - orderTotals.discountPaise >= brand.shipping.freeThresholdPaise

  return (
    <div className="container-page grid gap-10 py-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-16 lg:py-12">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] text-gold-700">Secure checkout</p>
            <h1 className="mt-2 font-display text-[clamp(26px,3.2vw,38px)] leading-tight text-clay-800">
              Six short steps.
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
            className="mt-5 flex items-start gap-2.5 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-3"
          >
            <AlertCircle size={15} className="mt-0.5 shrink-0 text-kumkum-500" strokeWidth={1.6} />
            <p className="text-[12.5px] leading-snug text-kumkum-500">{error}</p>
          </div>
        ) : null}

        <div className="mt-6 border-t border-hairline-light">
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
            title="Delivery address"
            summary={
              selectedAddress
                ? `${selectedAddress.line1}, ${selectedAddress.city} ${selectedAddress.pincode}`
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
            <p className="mb-3 text-[12px] text-clay-600">Add a new address</p>
            <NewAddressFields form={addressForm} onSubmit={() => void addressForm.handleSubmit(submitNewAddress)()} />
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
            title="Gift options"
            summary={draft.gift.wrap ? 'Gift wrapped' : 'No wrap'}
            open={step === 3}
            complete={step > 3}
            onOpen={() => setStep(3)}
          >
            <GiftFields
              gift={draft.gift}
              onChange={(gift) => setDraft({ gift })}
              onContinue={() => setStep(4)}
            />
          </CheckoutStep>

          <CheckoutStep
            index={5}
            title="Payment"
            summary={paymentSummary(draft.payment)}
            open={step === 4}
            complete={step > 4}
            onOpen={() => setStep(4)}
          >
            <PaymentMethods pincodeCod={pincodeQ.data?.cod ?? false} />
            <Button variant="light" size="sm" className="mt-4" onClick={() => setStep(5)}>
              Review order
            </Button>
          </CheckoutStep>

          <CheckoutStep index={6} title="Review" open={step === 5} complete={false} onOpen={() => setStep(5)}>
            <div className="border-t border-hairline-light pt-4 text-[12.5px] leading-relaxed text-clay-600">
              <p className="text-clay-800">
                {selectedAddress
                  ? `${selectedAddress.name}, ${selectedAddress.line1}, ${selectedAddress.city} ${selectedAddress.pincode}`
                  : 'No address selected'}
              </p>
              <p className="mt-1">
                {draft.delivery === 'express' ? 'Express' : 'Standard'} delivery,{' '}
                {formatMoney(orderTotals.totalPaise)} via {paymentSummary(draft.payment)}
              </p>
              <p className="mt-2 text-[12px]">
                By placing the order you confirm the demo terms. Nothing is charged in this build.
              </p>
              <Button variant="light" size="sm" className="mt-3" onClick={() => setStep(0)}>
                Edit contact details
              </Button>
            </div>
          </CheckoutStep>
        </div>
      </div>

      <div>
        <OrderSummary
          onPlaceOrder={() => void place()}
          processing={processing}
          disabled={!selectedAddress || !contactReady || !pincodeQ.data}
        />
        {selectedAddress && pincodeQ.isSuccess && !pincodeQ.data ? (
          <p className="mt-3 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-3 text-[12px] leading-relaxed text-kumkum-500">
            We do not deliver to {selectedAddress.pincode} yet. Change the address, or write to
            care@sthapana.example and we will look at it.
          </p>
        ) : null}
      </div>
    </div>
  )
}

function paymentSummary(method: string): string {
  switch (method) {
    case 'cod':
      return 'cash on delivery'
    case 'card':
      return 'card'
    case 'netbanking':
      return 'netbanking'
    default:
      return 'UPI'
  }
}
