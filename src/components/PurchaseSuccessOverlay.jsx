import { useEffect, useState } from "react"

const CIRCLE_RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS

function PurchaseSuccessOverlay({ message, onDone }) {
  const [phase, setPhase] = useState("enter")
  const [showClose, setShowClose] = useState(false)

  useEffect(() => {
    const closeTimer = setTimeout(() => setShowClose(true), 1500)
    return () => clearTimeout(closeTimer)
  }, [])

  const handleClose = () => {
    setPhase("exit")
    setTimeout(() => onDone?.(), 500)
  }

  return (
    <div className={`purchase-success-overlay ${phase === "exit" ? "purchase-success-overlay--exit" : ""}`} role="status" aria-live="assertive">
      <div className="purchase-success-overlay__card">
        {showClose && (
          <button
            className="purchase-success-overlay__close"
            onClick={handleClose}
            aria-label="Tancar"
          >
            ✕
          </button>
        )}

        <div className="purchase-success-overlay__circle-wrap">
          <svg className="purchase-success-overlay__svg" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              className="purchase-success-overlay__track"
              cx="50" cy="50" r={CIRCLE_RADIUS}
              fill="none"
              strokeWidth="5"
            />
            <circle
              className="purchase-success-overlay__ring"
              cx="50" cy="50" r={CIRCLE_RADIUS}
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              transform="rotate(-90 50 50)"
            />
            <polyline
              className="purchase-success-overlay__check"
              points="28,52 42,66 72,34"
              fill="none"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <p className="purchase-success-overlay__message">{message}</p>
      </div>
    </div>
  )
}

export default PurchaseSuccessOverlay
