import { create } from 'zustand'

interface UiState {
  cartOpen: boolean
  searchOpen: boolean
  menuOpen: boolean
  introSeen: boolean
  announcementDismissed: boolean
  setCartOpen: (v: boolean) => void
  setSearchOpen: (v: boolean) => void
  setMenuOpen: (v: boolean) => void
  setIntroSeen: (v: boolean) => void
  dismissAnnouncement: () => void
}

const introKey = 'sthapana-intro-seen'
const announcementKey = 'sthapana-announcement'

function readSession(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function readLocal(key: string): boolean {
  try {
    return localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

export const useUi = create<UiState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  introSeen: typeof sessionStorage !== 'undefined' ? readSession(introKey) : true,
  announcementDismissed: typeof localStorage !== 'undefined' ? readLocal(announcementKey) : false,
  setCartOpen: (v) => set({ cartOpen: v, menuOpen: false, searchOpen: false }),
  setSearchOpen: (v) => set({ searchOpen: v, menuOpen: false }),
  setMenuOpen: (v) => set({ menuOpen: v }),
  setIntroSeen: (v) => {
    try {
      if (v) sessionStorage.setItem(introKey, '1')
    } catch {
      /* ignore */
    }
    set({ introSeen: v })
  },
  dismissAnnouncement: () => {
    try {
      localStorage.setItem(announcementKey, '1')
    } catch {
      /* ignore */
    }
    set({ announcementDismissed: true })
  },
}))
