import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Field'
import { EmptyState } from '@/ui/EmptyState'

export default function AccountPaymentsPage() {
  const [vpa, setVpa] = useState('')
  const [saved, setSaved] = useState<string | null>(null)

  return (
    <div>
      <h2 className="font-display text-[24px] text-clay-800">Payment methods</h2>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-clay-600">
        One demo UPI handle can be saved for faster checkout. No card numbers are stored in this build.
      </p>

      <form
        className="mt-5 max-w-md rounded-[12px] border border-hairline-light bg-white p-5"
        onSubmit={(e) => {
          e.preventDefault()
          if (!/^[A-Za-z0-9._-]{2,}@[a-z]{2,}$/i.test(vpa)) {
            toast('Enter a UPI ID in the form name@bank')
            return
          }
          setSaved(vpa)
          toast('UPI handle saved', { description: 'Demo only, not sent anywhere.' })
        }}
      >
        <label htmlFor="saved-vpa" className="text-[12px] font-medium text-clay-800">
          UPI ID
        </label>
        <Input
          id="saved-vpa"
          tone="light"
          className="mt-2"
          value={vpa}
          onChange={(e) => setVpa(e.target.value)}
          placeholder="name@bank"
          autoComplete="off"
        />
        <Button variant="light" size="sm" className="mt-3" type="submit">
          Save handle
        </Button>
      </form>

      <div className="mt-5 max-w-md">
        {saved ? (
          <div className="flex items-center justify-between rounded-[10px] border border-hairline-light bg-white px-4 py-3">
            <div>
              <p className="text-[12px] text-clay-600">Saved UPI</p>
              <p className="mt-0.5 font-mono text-[13px] text-clay-800">{saved}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSaved(null)
                setVpa('')
                toast('Removed')
              }}
              className="text-[11.5px] text-clay-600 underline decoration-hairline-light underline-offset-4"
            >
              Remove
            </button>
          </div>
        ) : (
          <EmptyState
            tone="light"
            title="No saved method"
            body="Add a UPI handle above, or just pay at checkout."
          />
        )}
      </div>
    </div>
  )
}
