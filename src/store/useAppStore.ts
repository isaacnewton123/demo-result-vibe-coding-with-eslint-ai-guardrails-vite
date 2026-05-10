import { create } from "zustand"

interface AppState {
  sidebarOpen: boolean
  toggleSidebar: () => void
  theme: "dark" | "light"
  setTheme: (theme: "dark" | "light") => void
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  theme: "dark",
  setTheme: (theme) => set({ theme }),
}))
