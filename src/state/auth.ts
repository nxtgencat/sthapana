import { create } from 'zustand'
import type { User } from '../data/schemas'

interface AuthState {
  user: User | null
  setUser: (user: User | null) => void
  signOut: () => void
}

const KEY = 'sthapana-user'

function readUser(): User | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export const useAuth = create<AuthState>((set) => ({
  user: typeof localStorage !== 'undefined' ? readUser() : null,
  setUser: (user) => {
    try {
      if (user) localStorage.setItem(KEY, JSON.stringify(user))
      else localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    set({ user })
  },
  signOut: () => {
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    set({ user: null })
  },
}))
