import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { registerGsap } from '@/motion/gsap'

registerGsap()

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 30_000,
          },
        },
      }),
  )
  return (
    <QueryClientProvider client={client}>
      {children}
      <Toaster
        position="bottom-right"
        offset={{ bottom: 24, right: 24 }}
        mobileOffset={{ bottom: 84, right: 16, left: 16 }}
        gap={10}
        visibleToasts={3}
        className="z-[70]"
        icons={{
          success: <Check size={15} strokeWidth={2.4} />,
          error: <X size={15} strokeWidth={2.4} />,
        }}
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              'flex w-full items-center gap-2.5 rounded-[10px] border-2 border-kumkum-500 bg-white px-4 py-3 text-clay-800 shadow-[0_12px_30px_-8px_rgb(148_24_26/0.35)]',
            title: 'text-[13px] font-semibold leading-snug',
            description: 'mt-0.5 text-[12px] leading-snug text-clay-600',
            icon: 'shrink-0 text-kumkum-500',
            actionButton:
              'ml-auto shrink-0 rounded-full bg-kumkum-500 px-2.5 py-1 text-[12px] font-semibold text-white',
            cancelButton: 'ml-1 shrink-0 text-[12px] font-medium text-clay-600',
            closeButton: 'border-hairline-light bg-white text-clay-600',
          },
        }}
      />
    </QueryClientProvider>
  )
}
