export const restructurePrompt = (text: string): string => `
Rewrite the following text with better structure, flow, readability, and organization.

Preserve the exact meaning, tone, and intent — only improve the organization and clarity.
Do not make it unnecessarily formal.
Do not add, remove, or reframe ideas — only reorganize and clarify what is already there.
If the text contains multiple ideas, organize them logically.

Text:
${text}

Return only the rewritten text.
`.trim()

export const professionalPrompt = (text: string): string => `
Rewrite the following text in a professional and polished tone.

Preserve the exact intent and meaning of the original.
Improve grammar, clarity, and wording only.
Do not add apologies, hedging, or filler phrases that weren't in the original.
Do not introduce new ideas or change what the author is trying to say.

Text:
${text}

Return only the rewritten text.
`.trim()

export const concisePrompt = (text: string): string => `
Rewrite the following text in a shorter and more concise way.

Remove unnecessary words and repetition only.
Preserve the exact tone, sentiment, and intent — do not change what the author means or feels.
Do not soften, sanitize, or reframe the message in any way.

Text:
${text}

Return only the rewritten text.
`.trim()

export const customPrompt = (instruction: string, text: string): string => `
Follow the user's instruction and rewrite the text accordingly.

Instruction:
${instruction}

Text:
${text}

Return only the rewritten text, no commentary or explanation.
`.trim()

export type RewriteMode = "restructure" | "professional" | "concise" | "custom"

export const REWRITE_OPTIONS = [
  { id: "restructure" as RewriteMode, label: "Restructure", emoji: "✨" },
  { id: "professional" as RewriteMode, label: "Rewrite Professionally", emoji: "💼" },
  { id: "concise" as RewriteMode, label: "Make Concise", emoji: "✂️" },
  { id: "custom" as RewriteMode, label: "Custom", emoji: "🛠" }
] as const