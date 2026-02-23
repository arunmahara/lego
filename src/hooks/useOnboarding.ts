import { useState, useCallback } from 'react'

const STORAGE_KEY = 'lego-onboarding-complete'

const tips = [
  { text: 'Pick a brick from the sidebar on the left.', anchor: 'palette' },
  { text: 'Hover over the grid to preview, then click to place.', anchor: 'canvas' },
  { text: 'Right-click to orbit the camera. Scroll to zoom.', anchor: 'canvas' },
]

export function useOnboarding() {
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  })
  const [currentTip, setCurrentTip] = useState(0)

  const nextTip = useCallback(() => {
    if (currentTip + 1 >= tips.length) {
      localStorage.setItem(STORAGE_KEY, 'true')
      setDismissed(true)
    } else {
      setCurrentTip(currentTip + 1)
    }
  }, [currentTip])

  const dismissOnboarding = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, 'true')
    setDismissed(true)
  }, [])

  return {
    showOnboarding: !dismissed,
    currentTip: dismissed ? null : tips[currentTip],
    tipIndex: currentTip,
    totalTips: tips.length,
    nextTip,
    dismissOnboarding,
  }
}
