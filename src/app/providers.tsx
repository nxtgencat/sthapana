import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { registerGsap } from '@/motion/gsap'
import { Toaster } from '@/ui/Toaster'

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
      <Toaster />
    </QueryClientProvider>
  )
}
