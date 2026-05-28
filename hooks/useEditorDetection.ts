import { useCallback, useEffect, useRef, useState } from "react"
import {
  debounce,
  getButtonPosition,
  getElementRect,
  isEditableElement
} from "~utils/editor"

interface EditorState {
  activeElement: HTMLElement | null
  buttonPosition: { top: number; left: number } | null
}

const MBAFY_ATTR = "data-mbafy-tracked"

export function useEditorDetection() {
  const [state, setState] = useState<EditorState>({
    activeElement: null,
    buttonPosition: null
  })
  const observerRef = useRef<MutationObserver | null>(null)
  const cleanupFnsRef = useRef<Map<HTMLElement, () => void>>(new Map())
  const scrollHandlerRef = useRef<(() => void) | null>(null)
  const resizeHandlerRef = useRef<(() => void) | null>(null)

  // Update button position based on active element
  const updatePosition = useCallback(
    debounce((el: HTMLElement | null) => {
      if (!el) return
      const rect = getElementRect(el)
      const pos = getButtonPosition(rect)
      setState((prev) => ({ ...prev, buttonPosition: pos }))
    }, 50) as (el: HTMLElement | null) => void,
    []
  )

  // Handle focus on editable element
  const handleFocus = useCallback((el: HTMLElement) => {
    const rect = getElementRect(el)
    const pos = getButtonPosition(rect)
    setState({ activeElement: el, buttonPosition: pos })
  }, [])

  // Handle blur
  const handleBlur = useCallback((e: FocusEvent) => {
    // Small delay so click on button isn't lost
    setTimeout(() => {
      const related = e.relatedTarget as HTMLElement | null
      // Don't hide if focus moved to MBAfy UI
      if (related?.closest?.(".mbafy-root")) return
      setState({ activeElement: null, buttonPosition: null })
    }, 200)
  }, [])

  // Attach listeners to a single element
  const attachToElement = useCallback(
    (el: HTMLElement) => {
      if (el.getAttribute(MBAFY_ATTR)) return
      el.setAttribute(MBAFY_ATTR, "1")

      const onFocus = () => handleFocus(el)
      const onBlur = (e: FocusEvent) => handleBlur(e)

      el.addEventListener("focus", onFocus, { passive: true })
      el.addEventListener("blur", onBlur, { passive: true })

      const cleanup = () => {
        el.removeEventListener("focus", onFocus)
        el.removeEventListener("blur", onBlur)
        el.removeAttribute(MBAFY_ATTR)
      }

      cleanupFnsRef.current.set(el, cleanup)
    },
    [handleFocus, handleBlur]
  )

  // Scan DOM for editable elements
  const scanDOM = useCallback(() => {
    const selectors = [
      "textarea",
      "input:not([type=submit]):not([type=button]):not([type=reset]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=image]):not([type=hidden]):not([type=range]):not([type=color])",
      "[contenteditable='true']",
      "[contenteditable='']",
      "[role='textbox']"
    ]

    const elements = document.querySelectorAll<HTMLElement>(selectors.join(","))
    elements.forEach((el) => {
      if (isEditableElement(el)) {
        attachToElement(el)
      }
    })
  }, [attachToElement])

  // Initialize
  useEffect(() => {
    // Initial scan
    scanDOM()

    // Watch for dynamically added elements
    observerRef.current = new MutationObserver((mutations) => {
      let shouldScan = false
      for (const mutation of mutations) {
        if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
          shouldScan = true
          break
        }
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "contenteditable"
        ) {
          const el = mutation.target as HTMLElement
          if (isEditableElement(el)) {
            attachToElement(el)
          }
        }
      }
      if (shouldScan) {
        // Debounce the scan
        setTimeout(scanDOM, 100)
      }
    })

    observerRef.current.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["contenteditable"]
    })

    // Update position on scroll / resize
    scrollHandlerRef.current = debounce(() => {
      setState((prev) => {
        if (!prev.activeElement) return prev
        const rect = getElementRect(prev.activeElement)
        const pos = getButtonPosition(rect)
        return { ...prev, buttonPosition: pos }
      })
    }, 50) as () => void

    resizeHandlerRef.current = scrollHandlerRef.current

    window.addEventListener("scroll", scrollHandlerRef.current, {
      passive: true,
      capture: true
    })
    window.addEventListener("resize", resizeHandlerRef.current, {
      passive: true
    })

    return () => {
      // Cleanup observers
      observerRef.current?.disconnect()

      if (scrollHandlerRef.current) {
        window.removeEventListener("scroll", scrollHandlerRef.current, {
          capture: true
        })
      }
      if (resizeHandlerRef.current) {
        window.removeEventListener("resize", resizeHandlerRef.current)
      }

      // Cleanup element listeners
      cleanupFnsRef.current.forEach((fn) => fn())
      cleanupFnsRef.current.clear()
    }
  }, [scanDOM, attachToElement])

  const clearActiveElement = useCallback(() => {
    setState({ activeElement: null, buttonPosition: null })
  }, [])

  return {
    activeElement: state.activeElement,
    buttonPosition: state.buttonPosition,
    clearActiveElement
  }
}
