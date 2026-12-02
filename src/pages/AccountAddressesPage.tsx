import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import type { Address } from '@/data/schemas'
import { useAddresses } from '@/features/account/useAddresses'
import { deleteAddress, saveAddress } from '@/data/repositories/users'
import { useAddressForm } from '@/features/checkout/forms'
import { Dialog, DialogContent, DialogTitle } from '@/ui/Dialog'
import { Button } from '@/ui/Button'
import { Input, Field } from '@/ui/Field'
import { Skeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'

export default function AccountAddressesPage() {
  const addresses = useAddresses()
  const client = useQueryClient()
  const [editing, setEditing] = useState<Address | null>(null)
  const [open, setOpen] = useState(false)
  const form = useAddressForm()

  function startNew() {
    setEditing(null)
    form.reset({ label: 'Home', name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', gstin: '', isDefault: false })
    setOpen(true)
  }

  function startEdit(address: Address) {
    setEditing(address)
    form.reset({
      label: address.label,
      name: address.name,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2 ?? '',
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      gstin: address.gstin ?? '',
      isDefault: address.isDefault ?? false,
    })
    setOpen(true)
  }

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-[24px] text-clay-800">Addresses</h2>
        <Button variant="light" size="sm" onClick={startNew}>
          <Plus size={13} strokeWidth={1.8} />
          Add address
        </Button>
      </div>

      <div className="mt-5 space-y-3">
        {addresses.isLoading ? (
          <Skeleton className="h-24 w-full bg-sandal-200" />
        ) : (addresses.data ?? []).length === 0 ? (
          <EmptyState
            tone="light"
            title="No saved addresses"
            body="Addresses are saved to this browser during the demo. Add one here or at checkout."
            action={{ label: 'Add an address', onClick: startNew }}
          />
        ) : (
          (addresses.data ?? []).map((address) => (
            <div key={address.id} className="rounded-[12px] border border-hairline-light bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] text-clay-600">{address.label}</p>
                  <p className="mt-1 text-[13.5px] text-clay-800">{address.name} · {address.phone}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-clay-600">
                    {address.line1}
                    {address.line2 ? `, ${address.line2}` : ''}
                    <br />
                    {address.city}, {address.state} {address.pincode}
                  </p>
                  {address.gstin ? <p className="mt-1 text-[11px] text-clay-600">GSTIN {address.gstin}</p> : null}
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(address)}
                    className="grid size-8 place-items-center rounded-full text-clay-600 hover:bg-sandal-100 hover:text-clay-800"
                    aria-label={`Edit ${address.label} address`}
                  >
                    <Pencil size={13} strokeWidth={1.6} />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteAddress(address.id)
                      void client.invalidateQueries({ queryKey: ['addresses'] })
                      toast('Address removed')
                    }}
                    className="grid size-8 place-items-center rounded-full text-clay-600 hover:bg-sandal-100 hover:text-kumkum-500"
                    aria-label={`Delete ${address.label} address`}
                  >
                    <Trash2 size={13} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent tone="light">
          <DialogTitle className="font-display text-[22px] text-clay-800">
            {editing ? 'Edit address' : 'New address'}
          </DialogTitle>
          <form
            className="mt-4 grid gap-3 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault()
              void form.handleSubmit(async (values) => {
                await saveAddress({ ...values, id: editing?.id ?? '' })
                void client.invalidateQueries({ queryKey: ['addresses'] })
                setOpen(false)
                toast(editing ? 'Address updated' : 'Address saved')
              })()
            }}
          >
            <Field label="Label" tone="light">
              {({ id }) => <Input id={id} tone="light" {...form.register('label')} />}
            </Field>
            <Field label="Name" tone="light" error={form.formState.errors.name?.message}>
              {({ id, invalid }) => <Input id={id} tone="light" invalid={invalid} {...form.register('name')} />}
            </Field>
            <Field label="Phone" tone="light" error={form.formState.errors.phone?.message}>
              {({ id, invalid }) => <Input id={id} tone="light" invalid={invalid} inputMode="numeric" {...form.register('phone')} />}
            </Field>
            <Field label="Pincode" tone="light" error={form.formState.errors.pincode?.message}>
              {({ id, invalid }) => <Input id={id} tone="light" invalid={invalid} inputMode="numeric" maxLength={6} {...form.register('pincode')} />}
            </Field>
            <Field label="Address line 1" tone="light" className="sm:col-span-2" error={form.formState.errors.line1?.message}>
              {({ id, invalid }) => <Input id={id} tone="light" invalid={invalid} {...form.register('line1')} />}
            </Field>
            <Field label="Address line 2" optional tone="light" className="sm:col-span-2">
              {({ id }) => <Input id={id} tone="light" {...form.register('line2')} />}
            </Field>
            <Field label="City" tone="light" error={form.formState.errors.city?.message}>
              {({ id, invalid }) => <Input id={id} tone="light" invalid={invalid} {...form.register('city')} />}
            </Field>
            <Field label="State" tone="light" error={form.formState.errors.state?.message}>
              {({ id, invalid }) => <Input id={id} tone="light" invalid={invalid} {...form.register('state')} />}
            </Field>
            <Field label="GSTIN" optional tone="light" className="sm:col-span-2">
              {({ id }) => <Input id={id} tone="light" className="uppercase" {...form.register('gstin')} />}
            </Field>
            <div className="sm:col-span-2">
              <Button variant="light" type="submit">Save address</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
