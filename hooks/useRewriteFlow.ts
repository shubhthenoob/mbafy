import { useCallback, useRef, useState } from "react"
import type { RewriteMode } from "~prompts"
import { rewriteText, type RewriteResult } from "~services/ai"
import { getTextFromElement, setTextInElement } from "~utils/editor"

type FlowState =
  | { type: "idle" }
  | { type: "custom_prompt"; targetElement: HTMLElement }
  | { type: "loading"; targetElement: HTMLElement }
  | { type: "preview"; targetElement: HTMLElement; result: RewriteResult }
  | { type: "error"; message: string }

export function useRewriteFlow() {
  const [flow, setFlow] = useState<FlowState>({ type: "idle" })
  const abortRef = useRef<AbortController | null>(null)

  const startRewrite = useCallback(
    async (mode: RewriteMode, targetElement: HTMLElement, customInstruction?: string) => {
      const text = getTextFromElement(targetElement)

      if (!text.trim()) {
        setFlow({ type: "error", message: "Nothing to rewrite — add some text first." })
        setTimeout(() => setFlow({ type: "idle" }), 2500)
        return
      }

      if (mode === "custom" && !customInstruction) {
        setFlow({ type: "custom_prompt", targetElement })
        return
      }

      setFlow({ type: "loading", targetElement })

      abortRef.current = new AbortController()

      try {
        const result = await rewriteText({
          text,
          mode,
          customInstruction
        })
        setFlow({ type: "preview", targetElement, result })
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          setFlow({ type: "idle" })
        } else {
          const msg =
            err instanceof Error ? err.message : "Something went wrong. Try again."
          setFlow({ type: "error", message: msg })
          setTimeout(() => setFlow({ type: "idle" }), 3000)
        }
      }
    },
    []
  )

  const submitCustomPrompt = useCallback(
    (instruction: string) => {
      if (flow.type !== "custom_prompt") return
      startRewrite("custom", flow.targetElement, instruction)
    },
    [flow, startRewrite]
  )

  const acceptRewrite = useCallback(() => {
    if (flow.type !== "preview") return
    const { targetElement, result } = flow
    setTextInElement(targetElement, result.rewritten)
    targetElement.focus()
    setFlow({ type: "idle" })
  }, [flow])

  const rejectRewrite = useCallback(() => {
    if (flow.type === "loading") {
      abortRef.current?.abort()
    }
    setFlow({ type: "idle" })
  }, [flow])

  const cancelCustomPrompt = useCallback(() => {
    setFlow({ type: "idle" })
  }, [])

  return {
    flow,
    startRewrite,
    submitCustomPrompt,
    acceptRewrite,
    rejectRewrite,
    cancelCustomPrompt
  }
}
