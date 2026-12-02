import type { Address, Order } from '@/data/schemas'
import { brand } from '@/data/brand'
import { formatMoney } from '@/lib/money'
import { Field, Input } from '@/ui/Field'
import { Button } from '@/ui/Button'
import type { AddressForm, ContactForm } from './forms'
import type { UseFormReturn } from 'react-hook-form'
import { cn } from '@/lib/cn'

export function ContactFields({
  form,
  onSubmit,
}: {
  form: UseFormReturn<ContactForm>
  onSubmit: () => void
}) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={form.formState.errors.name?.message} tone="light">
          {({ id, describedBy, invalid }) => (
            <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} autoComplete="name" {...form.register('name')} />
          )}
        </Field>
        <Field label="Mobile number" error={form.formState.errors.phone?.message} tone="light" hint="Dispatch updates are sent by SMS.">
          {({ id, describedBy, invalid }) => (
            <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} inputMode="numeric" autoComplete="tel" {...form.register('phone')} />
          )}
        </Field>
        <Field label="Email" optional error={form.formState.errors.email?.message} tone="light" className="sm:col-span-2">
          {({ id, describedBy, invalid }) => (
            <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} type="email" autoComplete="email" {...form.register('email')} />
          )}
        </Field>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant="light" size="sm" onClick={onSubmit}>
          Continue
        </Button>
        <p className="text-[12px] text-clay-600">Guest checkout. No account needed.</p>
      </div>
    </>
  )
}

export function SavedAddressList({
  addresses,
  selectedId,
  onSelect,
}: {
  addresses: Address[]
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  if (addresses.length === 0) return null
  return (
    <div className="mb-5 flex flex-col gap-2">
      {addresses.map((address) => (
        <label
          key={address.id}
          className={cn(
            'flex cursor-pointer items-start gap-3 rounded-[8px] border p-3 transition-colors',
            selectedId === address.id ? 'border-clay-800/40 bg-white' : 'border-hairline-light',
          )}
        >
          <input
            type="radio"
            name="address"
            checked={selectedId === address.id}
            onChange={() => onSelect(address.id)}
            className="mt-1 accent-ink-900"
          />
          <span className="text-[12.5px] leading-snug text-clay-800">
            <span className="font-medium">{address.label}</span> · {address.name}
            <span className="mt-0.5 block text-clay-600">
              {address.line1}, {address.line2 ? `${address.line2}, ` : ''}
              {address.city}, {address.state} {address.pincode}
            </span>
          </span>
        </label>
      ))}
    </div>
  )
}

export function NewAddressFields({
  form,
  onSubmit,
}: {
  form: UseFormReturn<AddressForm>
  onSubmit: () => void
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field label="Full name" error={form.formState.errors.name?.message} tone="light">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} autoComplete="name" {...form.register('name')} />
        )}
      </Field>
      <Field label="Mobile number" error={form.formState.errors.phone?.message} tone="light">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} inputMode="numeric" autoComplete="tel" {...form.register('phone')} />
        )}
      </Field>
      <Field label="Address line 1" error={form.formState.errors.line1?.message} tone="light" className="sm:col-span-2">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} autoComplete="address-line1" {...form.register('line1')} />
        )}
      </Field>
      <Field label="Address line 2" optional tone="light" className="sm:col-span-2">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} autoComplete="address-line2" {...form.register('line2')} />
        )}
      </Field>
      <Field label="Pincode" error={form.formState.errors.pincode?.message} tone="light">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} inputMode="numeric" maxLength={6} autoComplete="postal-code" {...form.register('pincode')} />
        )}
      </Field>
      <Field label="City" error={form.formState.errors.city?.message} tone="light">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} autoComplete="address-level2" {...form.register('city')} />
        )}
      </Field>
      <Field label="State" error={form.formState.errors.state?.message} tone="light">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} autoComplete="address-level1" {...form.register('state')} />
        )}
      </Field>
      <Field label="GSTIN" optional tone="light" error={form.formState.errors.gstin?.message} hint="For business gifting invoices">
        {({ id, describedBy, invalid }) => (
          <Input id={id} tone="light" invalid={invalid} aria-describedby={describedBy} className="uppercase" {...form.register('gstin')} />
        )}
      </Field>
      <div className="sm:col-span-2">
        <Button variant="light" size="sm" type="submit">
          Save and continue
        </Button>
      </div>
    </form>
  )
}

export function DeliveryChoice({
  value,
  onChange,
  onContinue,
  standardFree,
}: {
  value: 'standard' | 'express'
  onChange: (v: 'standard' | 'express') => void
  onContinue: () => void
  standardFree: boolean
}) {
  const methods = [
    {
      id: 'standard' as const,
      label: 'Standard',
      line: `${brand.shipping.standardDays[0]}–${brand.shipping.standardDays[1]} working days`,
      fee: standardFree ? 0 : brand.shipping.standardPaise,
    },
    {
      id: 'express' as const,
      label: 'Express',
      line: `${brand.shipping.expressDays[0]}–${brand.shipping.expressDays[1]} working days`,
      fee: brand.shipping.expressPaise,
    },
  ]
  return (
    <>
      <div className="flex flex-col gap-2">
        {methods.map((method) => (
          <label
            key={method.id}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-[8px] border p-3.5 transition-colors',
              value === method.id ? 'border-clay-800/40 bg-white' : 'border-hairline-light',
            )}
          >
            <input
              type="radio"
              name="delivery"
              checked={value === method.id}
              onChange={() => onChange(method.id)}
              className="accent-ink-900"
            />
            <span className="flex-1 text-[13px] text-clay-800">
              {method.label}
              <span className="mt-0.5 block text-[12px] text-clay-600">
                {method.line} · {brand.shipping.promise}
              </span>
            </span>
            <span className="num text-[13px] text-clay-800">
              {method.fee === 0 ? 'Free' : formatMoney(method.fee)}
            </span>
          </label>
        ))}
      </div>
      <Button variant="light" size="sm" className="mt-4" onClick={onContinue}>
        Continue
      </Button>
    </>
  )
}

export function GiftFields({
  gift,
  onChange,
  onContinue,
}: {
  gift: Order['gift']
  onChange: (gift: Order['gift']) => void
  onContinue: () => void
}) {
  return (
    <>
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={gift.wrap}
          onChange={(e) => onChange({ ...gift, wrap: e.target.checked })}
          className="mt-0.5 accent-ink-900"
        />
        <span className="text-[13px] text-clay-800">
          Gift wrap the order
          <span className="block text-[12px] text-clay-600">
            Sandal paper, gold thread, card, {formatMoney(brand.giftWrapFeePaise)}
          </span>
        </span>
      </label>
      <label className="mt-3 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={gift.hidePrices}
          onChange={(e) => onChange({ ...gift, hidePrices: e.target.checked })}
          className="mt-0.5 accent-ink-900"
        />
        <span className="text-[13px] text-clay-800">Hide prices on the enclosed invoice</span>
      </label>
      <Field
        label="Message on the card"
        optional
        tone="light"
        className="mt-4"
        hint={`${180 - (gift.message?.length ?? 0)} characters left`}
      >
        {({ id, describedBy }) => (
          <textarea
            id={id}
            aria-describedby={describedBy}
            value={gift.message}
            onChange={(e) => onChange({ ...gift, message: e.target.value.slice(0, 180) })}
            rows={3}
            className="w-full resize-y rounded-[10px] border border-hairline-light bg-white px-3.5 py-2.5 text-[16px] text-clay-800 outline-none focus:border-clay-800/40"
          />
        )}
      </Field>
      <Button variant="light" size="sm" className="mt-4" onClick={onContinue}>
        Continue
      </Button>
    </>
  )
}
