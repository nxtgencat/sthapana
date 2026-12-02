import { Toaster as SonnerToaster } from 'sonner'
import { Check, AlertCircle, Info } from 'lucide-react'

/**
 * The app's toasts.
 *
 * Sonner ships a stylesheet with `font-family: ui-sans-serif, system-ui` on
 * `[data-sonner-toaster]`. That selector sits above inheritance, so the toast never picked
 * up Hanken Grotesk however the app set its own type — which is why it looked like another
 * product. `unstyled` drops sonner's own styling and the class rules in `toast.css` set the
 * app's type explicitly, on the toast and on the toaster element.
 *
 * The shape is the store's own: a white card, a hairline border, a 3px accent rule, and an
 * action as a crimson text button rather than a pill floating inside a pill.
 *
 * A default info icon is set because sonner renders no icon node for a plain `toast(...)`,
 * and without one a validation message reads as a passive note instead of something the
 * visitor needs to act on.
 */
export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      offset={{ bottom: 24, right: 24 }}
      mobileOffset={{ bottom: 84, right: 16, left: 16 }}
      gap={10}
      visibleToasts={3}
      closeButton={false}
      className="toaster-root z-[70]"
      icons={{
        success: <Check size={13} strokeWidth={2.8} />,
        error: <AlertCircle size={13} strokeWidth={2.4} />,
        info: <Info size={13} strokeWidth={2.4} />,
        warning: <AlertCircle size={13} strokeWidth={2.4} />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: 'app-toast',
          title: 'app-toast-title',
          description: 'app-toast-description',
          content: 'app-toast-content',
          icon: 'app-toast-icon',
          actionButton: 'app-toast-action',
          cancelButton: 'app-toast-cancel',
        },
      }}
    />
  )
}
