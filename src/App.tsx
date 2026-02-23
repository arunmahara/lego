import { useState } from 'react'
import { Scene } from './components/Scene'
import { Toolbar } from './components/ui/Toolbar'
import { BrickPalette } from './components/ui/BrickPalette'
import { ColorPicker } from './components/ui/ColorPicker'
import { ChallengePanel } from './components/ui/ChallengePanel'
import { LandingScreen } from './components/ui/LandingScreen'
import { Tooltip } from './components/ui/Tooltip'
import { MobileFAB } from './components/ui/MobileFAB'
import { PanelHandle } from './components/ui/PanelHandle'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useOnboarding } from './hooks/useOnboarding'
import { useLayoutStore } from './store/useLayoutStore'
import './App.css'

const COLLAPSED_PALETTE_WIDTH = 36

function App() {
  const [showLanding, setShowLanding] = useState(true)
  const { showOnboarding, currentTip, tipIndex, totalTips, nextTip, dismissOnboarding } = useOnboarding()
  useKeyboardShortcuts()

  const paletteCollapsed = useLayoutStore((s) => s.paletteCollapsed)
  const paletteWidth = useLayoutStore((s) => s.paletteWidth)
  const colorPickerCollapsed = useLayoutStore((s) => s.colorPickerCollapsed)

  const effectivePaletteWidth = paletteCollapsed ? COLLAPSED_PALETTE_WIDTH : paletteWidth
  const effectiveColorPickerHeight = colorPickerCollapsed ? 0 : 48

  if (showLanding) {
    return <LandingScreen onStartSandbox={() => setShowLanding(false)} />
  }

  return (
    <div
      className="app"
      style={{
        '--palette-width': `${effectivePaletteWidth}px`,
        '--colorpicker-height': `${effectiveColorPickerHeight}px`,
      } as React.CSSProperties}
    >
      <Toolbar onGoHome={() => setShowLanding(true)} />
      <BrickPalette />
      <PanelHandle />
      <div className="canvas-container">
        <Scene />
      </div>
      <ColorPicker />
      <ChallengePanel />
      <MobileFAB />
      {showOnboarding && currentTip && (
        <Tooltip
          text={currentTip.text}
          tipIndex={tipIndex}
          totalTips={totalTips}
          onNext={nextTip}
          onDismiss={dismissOnboarding}
        />
      )}
    </div>
  )
}

export default App
