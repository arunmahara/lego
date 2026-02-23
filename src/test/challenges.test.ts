import { describe, it, expect, beforeEach } from 'vitest'
import { CHALLENGES } from '../data/challenges'
import { useChallengeStore } from '../store/useChallengeStore'

describe('Challenges data', () => {
  it('has 8 challenges', () => {
    expect(CHALLENGES).toHaveLength(8)
  })

  it('each challenge has required fields', () => {
    for (const c of CHALLENGES) {
      expect(c).toHaveProperty('id')
      expect(c).toHaveProperty('name')
      expect(c).toHaveProperty('difficulty')
      expect(c.steps.length).toBeGreaterThan(0)
    }
  })

  it('each step has instruction and bricks', () => {
    for (const c of CHALLENGES) {
      for (const step of c.steps) {
        expect(step.instruction).toBeTruthy()
        expect(step.bricks.length).toBeGreaterThan(0)
      }
    }
  })
})

describe('useChallengeStore', () => {
  beforeEach(() => {
    useChallengeStore.setState(useChallengeStore.getInitialState())
  })

  it('starts with no active challenge', () => {
    expect(useChallengeStore.getState().activeChallenge).toBeNull()
    expect(useChallengeStore.getState().currentStep).toBe(0)
  })

  it('can start a challenge', () => {
    useChallengeStore.getState().startChallenge(CHALLENGES[0])
    const state = useChallengeStore.getState()
    expect(state.activeChallenge).toBe(CHALLENGES[0])
    expect(state.currentStep).toBe(0)
  })

  it('can advance to next step', () => {
    useChallengeStore.getState().startChallenge(CHALLENGES[0])
    useChallengeStore.getState().nextStep()
    expect(useChallengeStore.getState().currentStep).toBe(1)
  })

  it('marks completed on last step', () => {
    useChallengeStore.getState().startChallenge(CHALLENGES[0])
    const steps = CHALLENGES[0].steps.length
    for (let i = 0; i < steps; i++) {
      useChallengeStore.getState().nextStep()
    }
    expect(useChallengeStore.getState().completed).toBe(true)
  })

  it('can exit a challenge', () => {
    useChallengeStore.getState().startChallenge(CHALLENGES[0])
    useChallengeStore.getState().exitChallenge()
    expect(useChallengeStore.getState().activeChallenge).toBeNull()
  })
})
