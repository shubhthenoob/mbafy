// supabase/functions/rewrite/index.ts
// Deployed as: https://<project>.supabase.co/functions/v1/rewrite
//
// Environment secrets (set via Supabase dashboard or CLI):
//   OPENROUTER_API_KEY  — your OpenRouter key, never exposed to clients
//   ALLOWED_ORIGIN      — optional: restrict to your extension origin

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

// ─── Types ────────────────────────────────────────────────────────────────────

interface RewriteRequest {
  prompt: string   // The fully-assembled prompt string from the extension
  mode: string     // "restructure" | "professional" | "concise" | "custom"
}

interface OpenRouterMessage {
  role: "user" | "assistant" | "system"
  content: string
}

// ─── CORS Headers ─────────────────────────────────────────────────────────────

function corsHeaders(origin: string): Record<string, string> {
  // Chrome extensions send origin like: chrome-extension://<id>
  // We allow all origins here since there's no user secret to protect.
  // To lock down, set ALLOWED_ORIGIN env var to your extension origin.
  const allowedOrigin = Deno.env.get("ALLOWED_ORIGIN") || "*"
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400"
  }
}

// ─── Main Handler ─────────────────────────────────────────────────────────────

serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "*"
  const headers = corsHeaders(origin)

  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers })
  }

  // Only allow POST
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...headers, "Content-Type": "application/json" } }
    )
  }

  // Parse request body
  let body: RewriteRequest
  try {
    body = await req.json()
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid JSON body" }),
      { status: 400, headers: { ...headers, "Content-Type": "application/json" } }
    )
  }

  const { prompt, mode } = body

  if (!prompt || typeof prompt !== "string") {
    return new Response(
      JSON.stringify({ error: "Missing required field: prompt" }),
      { status: 400, headers: { ...headers, "Content-Type": "application/json" } }
    )
  }

  // Retrieve OpenRouter key from Supabase secrets (never exposed to client)
  const openRouterKey = Deno.env.get("OPENROUTER_API_KEY")
  if (!openRouterKey) {
    console.error("OPENROUTER_API_KEY secret is not set")
    return new Response(
      JSON.stringify({ error: "Service not configured" }),
      { status: 503, headers: { ...headers, "Content-Type": "application/json" } }
    )
  }

  // ── Call OpenRouter ──────────────────────────────────────────────────────────
  let openRouterResponse: Response
  try {
    openRouterResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${openRouterKey}`,
        "HTTP-Referer": "https://mbafy.app",
        "X-Title": "MBAfy Writing Assistant"
      },
      body: JSON.stringify({
        model: "anthropic/claude-3-haiku",
        messages: [
          {
            role: "user",
            content: prompt
          } satisfies OpenRouterMessage
        ],
        temperature: 0.7,
        max_tokens: 1024
      })
    })
  } catch (err) {
    console.error("OpenRouter fetch failed:", err)
    return new Response(
      JSON.stringify({ error: "Failed to reach AI provider" }),
      { status: 502, headers: { ...headers, "Content-Type": "application/json" } }
    )
  }

  if (!openRouterResponse.ok) {
    const errorText = await openRouterResponse.text()
    console.error(`OpenRouter error ${openRouterResponse.status}:`, errorText)
    return new Response(
      JSON.stringify({
        error: "AI provider returned an error",
        status: openRouterResponse.status
      }),
      {
        status: 502,
        headers: { ...headers, "Content-Type": "application/json" }
      }
    )
  }

  const data = await openRouterResponse.json()
  const rewritten = data.choices?.[0]?.message?.content?.trim()

  if (!rewritten) {
    return new Response(
      JSON.stringify({ error: "Empty response from AI provider" }),
      { status: 502, headers: { ...headers, "Content-Type": "application/json" } }
    )
  }

  // Return just the rewritten text
  return new Response(
    JSON.stringify({ rewritten }),
    {
      status: 200,
      headers: { ...headers, "Content-Type": "application/json" }
    }
  )
})
