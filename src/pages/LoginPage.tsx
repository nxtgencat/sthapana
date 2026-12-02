import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { sendOtp, verifyOtp } from '@/data/repositories/users'
import { useAuth } from '@/state/auth'
import { Button } from '@/ui/Button'
import { Input, Field } from '@/ui/Field'
import { cn } from '@/lib/cn'

type Phase = 'phone' | 'otp' | 'email'

export default function LoginPage() {
  const navigate = useNavigate()
  const user = useAuth((s) => s.user)
  const setUser = useAuth((s) => s.setUser)
  const [phase, setPhase] = useState<Phase>('phone')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(0)
  const [demoCode, setDemoCode] = useState<string | null>(null)

  useEffect(() => {
    if (seconds <= 0) return
    const t = setInterval(() => setSeconds((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [seconds])

  async function requestOtp() {
    setError(null)
    setBusy(true)
    try {
      const result = await sendOtp(phone)
      setDemoCode(result.demoCode)
      setPhase('otp')
      setSeconds(30)
      toast('Code sent', { description: `Demo code: ${result.demoCode}` })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send the code.')
    } finally {
      setBusy(false)
    }
  }

  async function submitOtp() {
    setError(null)
    setBusy(true)
    try {
      const signedIn = await verifyOtp(phone, code)
      setUser(signedIn)
      toast('Signed in')
      navigate('/account')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'That code is not correct.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="pt-[104px]">
      <div className="on-sandal flex min-h-[calc(100svh-104px)] items-center justify-center bg-sandal-50 px-5 py-14 text-clay-800">
        <div className="w-full max-w-sm">
          {user ? (
            <div>
              <p className="text-[12px] text-gold-700">Signed in</p>
              <h1 className="mt-3 font-display text-[32px] leading-tight text-clay-800">
                You are already signed in.
              </h1>
              <p className="mt-3 text-[14px] text-clay-600">{user.phone}</p>
              <Button variant="light" className="mt-6" onClick={() => navigate('/account')}>
                Go to your account
              </Button>
            </div>
          ) : (
            <>
              <p className="text-[12px] text-gold-700">Sign in</p>
              <h1 className="mt-3 font-display text-[clamp(28px,4vw,38px)] leading-[1.08] text-clay-800">
                {phase === 'phone' ? 'Your phone number.' : phase === 'otp' ? 'Six digits.' : 'Your email.'}
              </h1>
              <p className="mt-3 text-[13.5px] leading-relaxed text-clay-600">
                {phase === 'phone'
                  ? 'We send a one-time code. No password to remember.'
                  : phase === 'otp'
                    ? `Sent to +91 ${phone}. It expires in ten minutes.`
                    : 'Email sign-in is a placeholder in this demo.'}
              </p>

              {error ? (
                <p role="alert" className="mt-4 rounded-[8px] border border-kumkum-500/30 bg-kumkum-500/5 p-2.5 text-[12px] text-kumkum-500">
                  {error}
                </p>
              ) : null}

              {phase === 'phone' ? (
                <form
                  className="mt-6"
                  onSubmit={(e) => {
                    e.preventDefault()
                    void requestOtp()
                  }}
                >
                  <Field label="Mobile number" tone="light" hint="India · 10 digits">
                    {({ id }) => (
                      <Input
                        id={id}
                        tone="light"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="98765 43210"
                        autoFocus
                      />
                    )}
                  </Field>
                  <Button variant="light" block className="mt-4" type="submit" disabled={phone.length !== 10 || busy}>
                    {busy ? <Loader2 size={15} className="motion-safe:animate-spin" /> : null}
                    Send code
                  </Button>
                  <button
                    type="button"
                    onClick={() => setPhase('email')}
                    className="mt-4 w-full text-center text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4"
                  >
                    Use email instead
                  </button>
                </form>
              ) : phase === 'otp' ? (
                <form
                  className="mt-6"
                  onSubmit={(e) => {
                    e.preventDefault()
                    void submitOtp()
                  }}
                >
                  <Field label="One-time code" tone="light">
                    {({ id }) => (
                      <Input
                        id={id}
                        tone="light"
                        value={code}
                        onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="123456"
                        className="num tracking-[0.4em]"
                        autoFocus
                      />
                    )}
                  </Field>
                  <p className="mt-2 text-[11px] text-clay-600">
                    Demo code <span className="font-mono text-clay-800">{demoCode ?? '123456'}</span>
                  </p>
                  <Button variant="light" block className="mt-4" type="submit" disabled={code.length !== 6 || busy}>
                    {busy ? <Loader2 size={15} className="motion-safe:animate-spin" /> : null}
                    Sign in
                  </Button>
                  <div className="mt-4 flex items-center justify-between text-[12px]">
                    <button
                      type="button"
                      onClick={() => {
                        setPhase('phone')
                        setCode('')
                      }}
                      className="inline-flex items-center gap-1 text-clay-600"
                    >
                      <ArrowLeft size={12} strokeWidth={1.6} />
                      Change number
                    </button>
                    <button
                      type="button"
                      disabled={seconds > 0}
                      onClick={() => void requestOtp()}
                      className={cn('text-clay-600', seconds > 0 ? 'opacity-50' : 'underline decoration-hairline-light underline-offset-4')}
                    >
                      {seconds > 0 ? `Resend in ${seconds}s` : 'Resend code'}
                    </button>
                  </div>
                </form>
              ) : (
                <form className="mt-6" onSubmit={(e) => e.preventDefault()}>
                  <Field label="Email" tone="light">
                    {({ id }) => (
                      <Input
                        id={id}
                        tone="light"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        placeholder="you@example.com"
                        autoFocus
                      />
                    )}
                  </Field>
                  <Button variant="light" block className="mt-4" disabled>
                    Coming after launch
                  </Button>
                  <button
                    type="button"
                    onClick={() => setPhase('phone')}
                    className="mt-4 w-full text-center text-[12px] text-clay-600 underline decoration-hairline-light underline-offset-4"
                  >
                    Use a phone number
                  </button>
                </form>
              )}

              <p className="mt-8 border-t border-hairline-light pt-4 text-[12px] leading-relaxed text-clay-600">
                Demo authentication. Nothing is sent by SMS; the code shown on screen is the code that works.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
