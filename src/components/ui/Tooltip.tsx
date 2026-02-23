import './Tooltip.css'

interface TooltipProps {
  text: string
  tipIndex: number
  totalTips: number
  onNext: () => void
  onDismiss: () => void
}

export function Tooltip({ text, tipIndex, totalTips, onNext, onDismiss }: TooltipProps) {
  const isLast = tipIndex + 1 >= totalTips

  return (
    <div className="onboarding-tooltip">
      <p>{text}</p>
      <div className="tooltip-footer">
        <span className="tooltip-dots">
          {Array.from({ length: totalTips }, (_, i) => (
            <span key={i} className={`dot ${i === tipIndex ? 'active' : ''}`} />
          ))}
        </span>
        <div className="tooltip-buttons">
          <button className="tooltip-btn skip" onClick={onDismiss}>Skip</button>
          <button className="tooltip-btn next" onClick={onNext}>
            {isLast ? 'Got it!' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
