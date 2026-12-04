import { create } from 'zustand'

const useStore = create((set) => ({
  isLoading: true,
  setIsLoading: (val) => set({ isLoading: val }),

  activeSection: 'hero',
  setActiveSection: (section) => set({ activeSection: section }),
}))

export default useStore
