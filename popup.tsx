import React from "react"

function IndexPopup() {
  return (
    <div
      style={{
        width: "300px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: "#0f0f12",
        color: "#f0f0f0"
      }}>
      {/* Header */}
      <div
        style={{
          padding: "20px 20px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 60%)"
        }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #6366f1, #818cf8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              boxShadow: "0 4px 12px rgba(99,102,241,0.4)"
            }}>
            ✨
          </div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: "700", letterSpacing: "-0.01em" }}>
              MBAfy
            </div>
            <div style={{ fontSize: "11px", color: "#888", marginTop: "1px" }}>
              AI Writing Assistant
            </div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div style={{ padding: "16px 20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 12px",
            borderRadius: "10px",
            background: "rgba(34, 197, 94, 0.1)",
            border: "1px solid rgba(34, 197, 94, 0.2)",
            marginBottom: "18px"
          }}>
          <div
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 6px rgba(34,197,94,0.5)"
            }}
          />
          <span style={{ fontSize: "12px", color: "#86efac" }}>
            Active — AI powered via secure backend
          </span>
        </div>

        {/* How to use */}
        <p style={{
          fontSize: "11px",
          fontWeight: "600",
          color: "#555",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          margin: "0 0 10px"
        }}>
          How to use
        </p>
        {[
          ["1", "Click any text field on any website"],
          ["2", 'Click "✨ Improve" button that appears'],
          ["3", "Choose a rewrite style"],
          ["4", "Accept (TAB) or Reject (ESC)"]
        ].map(([num, text]) => (
          <div key={num} style={{ display: "flex", gap: "10px", marginBottom: "8px", alignItems: "flex-start" }}>
            <div style={{
              width: "18px", height: "18px", borderRadius: "50%",
              background: "rgba(99,102,241,0.2)", color: "#818cf8",
              fontSize: "10px", fontWeight: "700",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              {num}
            </div>
            <span style={{ fontSize: "12px", color: "#777", lineHeight: "1.5" }}>{text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default IndexPopup
