import React from "react"

interface LoadingSpinnerProps {
  onCancel?: () => void
}

export function LoadingSpinner({ onCancel }: LoadingSpinnerProps) {
  return (
    <div
      className="mbafy-root"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483647,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--mbafy-overlay)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        animation: "mbafy-fade-in 0.15s ease-out"
      }}>
      <div
        style={{
          background: "var(--mbafy-bg-modal)",
          backdropFilter: "var(--mbafy-backdrop)",
          WebkitBackdropFilter: "var(--mbafy-backdrop)",
          border: "1px solid var(--mbafy-border)",
          borderRadius: "var(--mbafy-radius-lg)",
          boxShadow: "var(--mbafy-shadow-lg)",
          padding: "32px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          animation: "mbafy-scale-in 0.15s ease-out"
        }}>
        {/* Spinner ring */}
        <div style={{ position: "relative", width: "40px", height: "40px" }}>
          <div style={{
            position: "absolute",
            inset: 0,
            border: "2px solid var(--mbafy-border)",
            borderRadius: "50%"
          }} />
          <div style={{
            position: "absolute",
            inset: 0,
            border: "2px solid transparent",
            borderTopColor: "var(--mbafy-accent)",
            borderRadius: "50%",
            animation: "mbafy-spin 0.8s linear infinite"
          }} />
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{
            margin: "0 0 4px",
            fontSize: "14px",
            fontWeight: "600",
            color: "var(--mbafy-text-primary)"
          }}>
            Rewriting...
          </p>
          <p style={{
            margin: 0,
            fontSize: "12px",
            color: "var(--mbafy-text-muted)"
          }}>
            Improving your text ✨
          </p>
        </div>

        {onCancel && (
          <button
            onClick={onCancel}
            style={{
              padding: "6px 14px",
              border: "1px solid var(--mbafy-border-strong)",
              borderRadius: "var(--mbafy-radius-sm)",
              background: "transparent",
              color: "var(--mbafy-text-secondary)",
              fontSize: "12px",
              cursor: "pointer",
              transition: "all 0.1s ease"
            }}>
            Cancel
          </button>
        )}
      </div>

      <style>{`
        @keyframes mbafy-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes mbafy-scale-in {
          from { opacity: 0; transform: scale(0.94); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes mbafy-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
