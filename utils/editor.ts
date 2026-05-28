// ─── Editor Detection ─────────────────────────────────────────────────────────

export function isEditableElement(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false

  const tag = el.tagName.toLowerCase()

  // Standard inputs
  if (tag === "textarea") return true
  if (tag === "input") {
    const type = (el as HTMLInputElement).type.toLowerCase()
    const nonTextTypes = new Set([
      "checkbox", "radio", "submit", "reset", "button",
      "file", "image", "range", "color", "hidden"
    ])
    return !nonTextTypes.has(type)
  }

  // contenteditable
  if (el.getAttribute("contenteditable") === "true" ||
      el.getAttribute("contenteditable") === "") {
    return true
  }

  // Special cases for rich editors
  if (el.getAttribute("role") === "textbox") return true

  return false
}

// ─── Text Extraction ──────────────────────────────────────────────────────────

export function getTextFromElement(el: HTMLElement): string {
  if (el.tagName.toLowerCase() === "textarea" ||
      el.tagName.toLowerCase() === "input") {
    return (el as HTMLInputElement | HTMLTextAreaElement).value
  }
  // contenteditable
  return el.innerText || el.textContent || ""
}

// ─── Text Insertion ───────────────────────────────────────────────────────────

export function setTextInElement(el: HTMLElement, text: string): void {
  const tag = el.tagName.toLowerCase()

  if (tag === "textarea" || tag === "input") {
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set ||
    Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      "value"
    )?.set

    if (nativeInputValueSetter) {
      nativeInputValueSetter.call(el, text)
    } else {
      (el as HTMLInputElement | HTMLTextAreaElement).value = text
    }

    // Trigger React synthetic events
    el.dispatchEvent(new Event("input", { bubbles: true }))
    el.dispatchEvent(new Event("change", { bubbles: true }))
    return
  }

  // contenteditable — handle Gmail, Notion, etc.
  el.focus()

  // Try execCommand first (works in many editors)
  const selection = window.getSelection()
  if (selection) {
    selection.selectAllChildren(el)
    try {
      document.execCommand("insertText", false, text)
      // Verify it worked
      if ((el.innerText || el.textContent || "").trim() === text.trim()) return
    } catch (_) {}
  }

  // Fallback: direct innerText (may not fire events in all editors)
  el.innerText = text
  el.dispatchEvent(new Event("input", { bubbles: true }))

  // Move cursor to end
  const range = document.createRange()
  range.selectNodeContents(el)
  range.collapse(false)
  if (selection) {
    selection.removeAllRanges()
    selection.addRange(range)
  }
}

// ─── Position Utilities ───────────────────────────────────────────────────────

export interface Position {
  top: number
  left: number
  width: number
  height: number
}

export function getElementRect(el: HTMLElement): DOMRect {
  return el.getBoundingClientRect()
}

export function getButtonPosition(
  rect: DOMRect
): { top: number; left: number } {
  return {
    top: rect.top + window.scrollY - 36,
    left: rect.left + window.scrollX + rect.width - 110
  }
}

// ─── Debounce ─────────────────────────────────────────────────────────────────

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// ─── Throttle ─────────────────────────────────────────────────────────────────

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// ─── Site-specific helpers ────────────────────────────────────────────────────

export function getHostname(): string {
  return window.location.hostname
}

export function isGmail(): boolean {
  return getHostname().includes("mail.google.com")
}

export function isLinkedIn(): boolean {
  return getHostname().includes("linkedin.com")
}

export function isNotion(): boolean {
  return getHostname().includes("notion.so") || getHostname().includes("notion.site")
}

export function isSlack(): boolean {
  return getHostname().includes("slack.com") || getHostname().includes("app.slack.com")
}
