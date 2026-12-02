import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/state/auth'
import { Button } from '@/ui/Button'
import { Input, Field } from '@/ui/Field'
import { cn } from '@/lib/cn'

export default function AccountProfilePage() {
  const user = useAuth((s) => s.user)
  const setUser = useAuth((s) => s.setUser)
  const signOut = useAuth((s) => s.signOut)
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')

  if (!user) {
    return (
      <div className="rounded-[12px] border border-hairline-light bg-white p-6">
        <p className="font-display text-[20px] text-clay-800">Sign in to see your profile.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="font-display text-[24px] text-clay-800">Profile</h2>
      <p className="mt-1.5 text-[12.5px] text-clay-600">Phone {user.phone}. The phone number is your sign-in.</p>

      <form
        className="mt-5 max-w-md space-y-4 rounded-[12px] border border-hairline-light bg-white p-5"
        onSubmit={(e) => {
          e.preventDefault()
          setUser({ ...user, name, email })
          toast('Profile saved')
        }}
      >
        <Field label="Name" tone="light">
          {({ id }) => <Input id={id} tone="light" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />}
        </Field>
        <Field label="Email" optional tone="light">
          {({ id }) => <Input id={id} tone="light" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />}
        </Field>
        <div className="flex flex-wrap gap-2">
          <Button variant="light" type="submit">Save</Button>
          <Button
            variant="light-outline"
            type="button"
            onClick={() => {
              signOut()
              toast('Signed out')
            }}
          >
            Sign out
          </Button>
        </div>
      </form>

      <div className={cn('mt-6 max-w-md rounded-[12px] border border-dashed border-hairline-light p-4')}>
        <p className="text-[12.5px] leading-relaxed text-clay-600">
          Demo session. Profile details are stored in this browser only and are not sent anywhere.
        </p>
      </div>
    </div>
  )
}
