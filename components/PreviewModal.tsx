import React, { useEffect } from "react"
import type { RewriteResult } from "~services/ai"

interface PreviewModalProps {
  result: RewriteResult
  onAccept: () => void
  onReject: () => void
}

export function PreviewModal({ result, onAccept, onReject }: PreviewModalProps) {
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault()
        e.stopPropagation()
        onAccept()
      }
      if (e.key === "Escape") {
        e.preventDefault()
        e.stopPropagation()
        onReject()
      }
    }
    document.addEventListener("keydown", handleKeyDown, true)
    return () => document.removeEventListener("keydown", handleKeyDown, true)
  }, [onAccept, onReject])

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
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        animation: "mbafy-fade-in 0.18s ease-out",
        padding: "16px"
      }}>
      <div
        style={{
          background: "var(--mbafy-bg-modal)",
          backdropFilter: "var(--mbafy-backdrop)",
          WebkitBackdropFilter: "var(--mbafy-backdrop)",
          border: "1px solid var(--mbafy-border)",
          borderRadius: "var(--mbafy-radius-lg)",
          boxShadow: "var(--mbafy-shadow-lg)",
          padding: "0",
          width: "560px",
          maxWidth: "calc(100vw - 32px)",
          maxHeight: "calc(100vh - 80px)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          animation: "mbafy-scale-in 0.18s ease-out"
        }}
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div style={{
          padding: "18px 20px 14px",
          borderBottom: "1px solid var(--mbafy-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "24px",
              height: "24px",
              borderRadius: "6px",
              background: "var(--mbafy-accent-soft)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "13px"
            }}>
              ✨
            </div>
            <span style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "var(--mbafy-text-primary)"
            }}>
              Review Rewrite
            </span>
          </div>
          <div style={{
            display: "flex",
            gap: "4px",
            fontSize: "11px",
            color: "var(--mbafy-text-muted)"
          }}>
            <kbd style={kbdStyle}>TAB</kbd>
            <span style={{ alignSelf: "center" }}>accept</span>
            <span style={{ margin: "0 2px", alignSelf: "center" }}>·</span>
            <kbd style={kbdStyle}>ESC</kbd>
            <span style={{ alignSelf: "center" }}>reject</span>
          </div>
        </div>

        {/* Content */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0",
          flex: 1,
          overflow: "hidden",
          minHeight: "120px"
        }}>
          {/* Original */}
          <div style={{
            padding: "16px",
            borderRight: "1px solid var(--mbafy-border)",
            overflow: "auto"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginBottom: "10px"
            }}>
              <div style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--mbafy-text-muted)"
              }} />
              <span style={{
                fontSize: "11px",
                fontWeight: "600",
                color: "var(--mbafy-text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.06em"
              }}>
                Original
              </span>
            </div>
            <p style={{
              margin: 0,
              fontSize: "13px",
              color: "var(--mbafy-text-secondary)",
              lineHeight: "1.6",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word"
            }}>
              {result.original}
            </p>
          </div>

          {/* Rewritten */}
          <div style={{
            padding: "16px",
            overflow: "auto",
            background: "var(--mbafy-accent-soft)"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              marginBottom: "10px"
            }}>
              <div style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--mbafy-accent)"
              }} />
              <span style={{
                fontSize: "11px",
                fontWeight: "600",
                color: "var(--mbafy-accent)",
                textTransform: "uppercase",
                letterSpacing: "0.06em"
              }}>
                Rewritten
              </span>
            </div>
            <p style={{
              margin: 0,
              fontSize: "13px",
              color: "var(--mbafy-text-primary)",
              lineHeight: "1.6",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              fontWeight: "450"
            }}>
              {result.rewritten}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: "14px 20px",
          borderTop: "1px solid var(--mbafy-border)",
          display: "flex",
          gap: "8px",
          justifyContent: "flex-end",
          alignItems: "center"
        }}>
          <button
            onClick={onReject}
            style={{
              padding: "8px 16px",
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
              e.currentTarget.style.color = "var(--mbafy-text-primary)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent"
              e.currentTarget.style.color = "var(--mbafy-text-secondary)"
            }}>
            Reject
          </button>
          <button
            onClick={onAccept}
            style={{
              padding: "8px 18px",
              border: "none",
              borderRadius: "var(--mbafy-radius-sm)",
              background: "var(--mbafy-accent)",
              color: "#fff",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.15s ease",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--mbafy-accent-hover)"
              e.currentTarget.style.transform = "scale(1.02)"
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(99,102,241,0.35)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--mbafy-accent)"
              e.currentTarget.style.transform = "scale(1)"
              e.currentTarget.style.boxShadow = "none"
            }}>
            <span>Accept</span>
            <span style={{ opacity: 0.7, fontSize: "11px" }}>TAB</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes mbafy-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes mbafy-scale-in {
          from { opacity: 0; transform: scale(0.96) translateY(-6px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  )
}

const kbdStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "1px 5px",
  border: "1px solid var(--mbafy-border-strong)",
  borderRadius: "4px",
  fontSize: "10px",
  fontFamily: "monospace",
  background: "var(--mbafy-bg-hover)",
  color: "var(--mbafy-text-muted)",
  lineHeight: "1.6"
}
