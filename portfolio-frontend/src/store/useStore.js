import { create } from 'zustand'

const useStore = create((set) => ({
  isLoading: true,
  setIsLoading: (val) => set({ isLoading: val }),

  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),

  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),

  terminalOpen: false,
  setTerminalOpen: (val) => set({ terminalOpen: val }),

  aiOpen: false,
  setAiOpen: (val) => set({ aiOpen: val }),

  theme: 'dark',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}))

export default useStore
