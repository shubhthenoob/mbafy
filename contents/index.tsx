import type { PlasmoCSConfig } from "plasmo"
import React from "react"
import { FloatingButton } from "~components/FloatingButton"
import { CustomPromptPopup } from "~components/CustomPromptPopup"
import { LoadingSpinner } from "~components/LoadingSpinner"
import { PreviewModal } from "~components/PreviewModal"
import { useEditorDetection } from "~hooks/useEditorDetection"
import { useRewriteFlow } from "~hooks/useRewriteFlow"
import type { RewriteMode } from "~prompts"

// Tell Plasmo this is a content script
export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"],
  run_at: "document_idle"
}

// Import our styles
import "./styles.css"

// ─── Root Component ───────────────────────────────────────────────────────────

function MBAfyApp() {
  const { activeElement, buttonPosition, clearActiveElement } =
    useEditorDetection()

  const {
    flow,
    startRewrite,
    submitCustomPrompt,
    acceptRewrite,
    rejectRewrite,
    cancelCustomPrompt
  } = useRewriteFlow()

  const handleSelectMode = (mode: RewriteMode) => {
    if (!activeElement) return
    startRewrite(mode, activeElement)
  }

  const handleAccept = () => {
    acceptRewrite()
    clearActiveElement()
  }

  const handleReject = () => {
    rejectRewrite()
  }

  const isModalOpen =
    flow.type === "loading" ||
    flow.type === "preview" ||
    flow.type === "custom_prompt"

  return (
    <>
      {/* Floating button — only show when editor focused and no modal open */}
      {buttonPosition && activeElement && !isModalOpen && (
        <FloatingButton
          top={buttonPosition.top}
          left={buttonPosition.left}
          onSelectMode={handleSelectMode}
        />
      )}

      {/* Custom prompt popup */}
      {flow.type === "custom_prompt" && (
        <CustomPromptPopup
          onSubmit={submitCustomPrompt}
          onCancel={cancelCustomPrompt}
        />
      )}

      {/* Loading state */}
      {flow.type === "loading" && (
        <LoadingSpinner onCancel={handleReject} />
      )}

      {/* Preview modal */}
      {flow.type === "preview" && (
        <PreviewModal
          result={flow.result}
          onAccept={handleAccept}
          onReject={handleReject}
        />
      )}

      {/* Error toast */}
      {flow.type === "error" && (
        <ErrorToast message={flow.message} />
      )}
    </>
  )
}

// ─── Error Toast ──────────────────────────────────────────────────────────────

function ErrorToast({ message }: { message: string }) {
  return (
    <div
      className="mbafy-root"
      style={{
        position: "fixed",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 2147483647,
        background: "#ef4444",
        color: "#fff",
        padding: "10px 18px",
        borderRadius: "var(--mbafy-radius-md)",
        fontSize: "13px",
        fontWeight: "500",
        boxShadow: "var(--mbafy-shadow-lg)",
        animation: "mbafy-slide-up 0.2s ease-out",
        whiteSpace: "nowrap",
        pointerEvents: "none"
      }}>
      ⚠️ {message}
      <style>{`
        @keyframes mbafy-slide-up {
          from { opacity: 0; transform: translate(-50%, 8px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  )
}

export default MBAfyApp
