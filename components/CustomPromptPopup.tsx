import React, { useEffect, useRef, useState } from "react"

interface CustomPromptPopupProps {
  onSubmit: (instruction: string) => void
  onCancel: () => void
}

export function CustomPromptPopup({ onSubmit, onCancel }: CustomPromptPopupProps) {
  const [value, setValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = () => {
    if (!value.trim()) return
    onSubmit(value.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleSubmit()
    }
    if (e.key === "Escape") {
      e.preventDefault()
      onCancel()
    }
  }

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
          padding: "24px",
          width: "420px",
          maxWidth: "calc(100vw - 32px)",
          animation: "mbafy-scale-in 0.15s ease-out"
        }}
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <span style={{ fontSize: "16px" }}>🛠</span>
            <span
              style={{
                fontSize: "15px",
                fontWeight: "600",
                color: "var(--mbafy-text-primary)"
              }}>
              Custom Rewrite
            </span>
          </div>
          <p
            style={{
              fontSize: "12.5px",
              color: "var(--mbafy-text-muted)",
              margin: 0,
              lineHeight: "1.5"
            }}>
            Describe how you want the text rewritten
          </p>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='e.g., "Make this sound more confident"'
          style={{
            width: "100%",
            padding: "10px 12px",
            border: "1.5px solid var(--mbafy-border-strong)",
            borderRadius: "var(--mbafy-radius-sm)",
            background: "var(--mbafy-bg)",
            color: "var(--mbafy-text-primary)",
            fontSize: "13.5px",
            outline: "none",
            transition: "border-color 0.15s ease",
            boxSizing: "border-box",
            marginBottom: "16px"
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "var(--mbafy-accent)"
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "var(--mbafy-border-strong)"
          }}
        />

        {/* Actions */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
          <button
            onClick={onCancel}
            style={{
              padding: "8px 14px",
              border: "1px solid var(--mbafy-border-strong)",
              borderRadius: "var(--mbafy-radius-sm)",
              background: "transparent",
              color: "var(--mbafy-text-secondary)",
              fontSize: "13px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.1s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--mbafy-bg-hover)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent"
            }}>
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!value.trim()}
            style={{
              padding: "8px 16px",
              border: "none",
              borderRadius: "var(--mbafy-radius-sm)",
              background: value.trim() ? "var(--mbafy-accent)" : "var(--mbafy-text-muted)",
              color: "#fff",
              fontSize: "13px",
              fontWeight: "500",
              cursor: value.trim() ? "pointer" : "not-allowed",
              transition: "all 0.15s ease",
              opacity: value.trim() ? 1 : 0.5
            }}
            onMouseEnter={(e) => {
              if (value.trim()) {
                e.currentTarget.style.background = "var(--mbafy-accent-hover)"
                e.currentTarget.style.transform = "scale(1.02)"
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = value.trim()
                ? "var(--mbafy-accent)"
                : "var(--mbafy-text-muted)"
              e.currentTarget.style.transform = "scale(1)"
            }}>
            Rewrite ↵
          </button>
        </div>
      </div>

      <style>{`
        @keyframes mbafy-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes mbafy-scale-in {
          from { opacity: 0; transform: scale(0.96) translateY(-4px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}
