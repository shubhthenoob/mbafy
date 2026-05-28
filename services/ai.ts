import {
  restructurePrompt,
  professionalPrompt,
  concisePrompt,
  customPrompt,
  type RewriteMode
} from "~prompts"

// ─── Configuration ─────────────────────────────────────────────────────────────
//
// Set your Supabase project URL here.
// The Edge Function holds the OpenRouter key — it never reaches the extension.
//
// Replace with your actual project URL from:
//   Supabase Dashboard → Settings → API → Project URL
//
const SUPABASE_FUNCTION_URL =
  "https://YOUR_PROJECT_REF.supabase.co/functions/v1/rewrite"

// Set to true to use local rewrites during development (no network calls)
const MOCK_MODE = false

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface RewriteRequest {
  text: string
  mode: RewriteMode
  customInstruction?: string
}

export interface RewriteResult {
  rewritten: string
  original: string
}

// ─── Prompt builder ────────────────────────────────────────────────────────────

function buildPrompt(request: RewriteRequest): string {
  switch (request.mode) {
    case "restructure":
      return restructurePrompt(request.text)
    case "professional":
      return professionalPrompt(request.text)
    case "concise":
      return concisePrompt(request.text)
    case "custom":
      return customPrompt(request.customInstruction ?? "", request.text)
  }
}

// ─── Supabase Edge Function caller ────────────────────────────────────────────

async function callEdgeFunction(request: RewriteRequest): Promise<string> {
  const prompt = buildPrompt(request)

  const response = await fetch(SUPABASE_FUNCTION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
      // No Authorization header needed — verify_jwt = false in supabase config
    },
    body: JSON.stringify({
      prompt,
      mode: request.mode
    })
  })

  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const err = await response.json()
      if (err.error) message = err.error
    } catch {
      // ignore parse errors
    }
    throw new Error(message)
  }

  const data = await response.json()

  if (!data.rewritten) {
    throw new Error("Empty response from server")
  }

  return data.rewritten as string
}

// ─── Mock rewriter (local dev / demo) ─────────────────────────────────────────

const MOCK_REWRITES: Record<RewriteMode, (text: string) => string> = {
  restructure: (text) => {
    const sentences = text
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean)
    return sentences.length <= 1 ? text : sentences.join("\n\n")
  },
  professional: (text) =>
    text
      .replace(/\bcan't\b/g, "cannot")
      .replace(/\bwon't\b/g, "will not")
      .replace(/\bdon't\b/g, "do not")
      .replace(/\bisn't\b/g, "is not")
      .replace(/\baren't\b/g, "are not")
      .replace(/\bI'm\b/g, "I am")
      .replace(/\bwe're\b/g, "we are")
      .replace(/\bthey're\b/g, "they are")
      .replace(/\bit's\b/g, "it is")
      .replace(/\bgonna\b/gi, "going to")
      .replace(/\bwanna\b/gi, "want to"),
  concise: (text) =>
    text
      .replace(/\bin order to\b/gi, "to")
      .replace(/\bdue to the fact that\b/gi, "because")
      .replace(/\bat this point in time\b/gi, "now")
      .replace(/\bin the event that\b/gi, "if")
      .replace(/\b(very|really|quite|rather|somewhat)\s+/gi, "")
      .replace(/\s{2,}/g, " ")
      .trim(),
  custom: (text) =>
    text + "\n\n[Custom rewrite — set MOCK_MODE=false and deploy Edge Function for real AI]"
}

async function mockRewrite(request: RewriteRequest): Promise<string> {
  await new Promise((r) => setTimeout(r, 700 + Math.random() * 400))
  return MOCK_REWRITES[request.mode](request.text)
}

// ─── Public API ────────────────────────────────────────────────────────────────

export async function rewriteText(request: RewriteRequest): Promise<RewriteResult> {
  if (!request.text.trim()) {
    throw new Error("Text cannot be empty")
  }

  const rewritten = MOCK_MODE
    ? await mockRewrite(request)
    : await callEdgeFunction(request)

  return {
    original: request.text,
    rewritten
  }
}
