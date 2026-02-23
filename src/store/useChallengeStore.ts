import { create } from 'zustand'
import type { Challenge } from '../types'

interface ChallengeStore {
  activeChallenge: Challenge | null
  currentStep: number
  completed: boolean
  startChallenge: (challenge: Challenge) => void
  nextStep: () => void
  exitChallenge: () => void
}

export const useChallengeStore = create<ChallengeStore>()((set, get) => ({
  activeChallenge: null,
  currentStep: 0,
  completed: false,

  startChallenge: (challenge) => set({ activeChallenge: challenge, currentStep: 0, completed: false }),

  nextStep: () => {
    const { activeChallenge, currentStep } = get()
    if (!activeChallenge) return
    if (currentStep + 1 >= activeChallenge.steps.length) {
      set({ completed: true })
    } else {
      set({ currentStep: currentStep + 1 })
    }
  },

  exitChallenge: () => set({ activeChallenge: null, currentStep: 0, completed: false }),
}))
