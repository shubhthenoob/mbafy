# MBAfy — AI Writing Assistant Chrome Extension

> ✨ Rewrite any text on any website with AI. Works on Gmail, LinkedIn, Notion, Slack, and everywhere else.

---

## Features

- 🎯 **Detects** textareas, input fields, and contenteditable editors automatically
- ✨ **Floating button** appears when you focus any text field
- 💼 **4 rewrite modes**: Restructure, Professional, Concise, Custom
- 👀 **Preview modal** — compare original vs rewritten before accepting
- ⌨️ **Keyboard shortcuts**: TAB to accept, ESC to reject
- 🌙 **Dark/Light mode** support
- 🔌 **OpenRouter-ready** — plug in your API key for real AI rewrites

---

## Prerequisites

- **Node.js** v18+ (check: `node --version`)
- **pnpm** (recommended) or npm

Install pnpm if you don't have it:
```bash
npm install -g pnpm
```

---

## Installation & Setup

### 1. Clone / set up the project

```bash
# Navigate to the project folder
cd mbafy

# Install dependencies
pnpm install
# or: npm install
```

### 2. Start development build

```bash
pnpm dev
# or: npm run dev
```

This starts Plasmo in watch mode and outputs to `build/chrome-mv3-dev/`.

### 3. Load into Chrome

1. Open Chrome → go to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **"Load unpacked"**
4. Select the folder: `mbafy/build/chrome-mv3-dev`
5. The MBAfy extension icon appears in your toolbar ✅

### 4. Production build

```bash
pnpm build
# or: npm run build
```

Output: `build/chrome-mv3-prod/`

### 5. Package for Chrome Web Store

```bash
pnpm package
# or: npm run package
```

Creates a `.zip` file ready to submit.

---

## Configuration

### Enable real AI (OpenRouter)

1. Click the **MBAfy icon** in Chrome toolbar
2. Paste your [OpenRouter API key](https://openrouter.ai/keys) into the settings
3. Click **Save Settings**

Without a key, MBAfy runs in **demo mode** with local text transformations.

### Switch to real AI in code

In `services/ai.ts`, change:
```typescript
const MOCK_MODE = true   // ← change to false
const OPENROUTER_API_KEY = ""  // ← or set via extension settings
```

The service auto-reads the API key from Chrome storage when `MOCK_MODE = false`.

---

## Project Structure

```
mbafy/
├── contents/
│   ├── index.tsx         # Main content script (injected into all pages)
│   └── styles.css        # Global CSS variables + animations
├── components/
│   ├── FloatingButton.tsx    # ✨ Improve button + dropdown
│   ├── CustomPromptPopup.tsx # Custom instruction input
│   ├── LoadingSpinner.tsx    # Loading state UI
│   └── PreviewModal.tsx      # Original vs Rewritten comparison
├── hooks/
│   ├── useEditorDetection.ts  # MutationObserver + focus tracking
│   └── useRewriteFlow.ts      # State machine for rewrite flow
├── services/
│   └── ai.ts              # AI service (mock + OpenRouter-ready)
├── prompts/
│   └── index.ts           # Prompt templates + rewrite options
├── utils/
│   └── editor.ts          # Text extraction, injection, DOM helpers
├── popup.tsx              # Extension popup (settings page)
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `TAB` | Accept rewrite |
| `ESC` | Reject rewrite / close modal |
| `Enter` | Submit custom prompt |

---

## Supported Sites

| Site | Editor Type | Notes |
|------|-------------|-------|
| Gmail | contenteditable | Full support |
| LinkedIn | contenteditable | Full support |
| Notion | contenteditable | Full support |
| Slack | contenteditable | Full support |
| Any `<textarea>` | Native | Full support |
| Any `<input type="text">` | Native | Full support |

---

## Extending with Real AI

The `services/ai.ts` file is structured for easy provider swapping:

```typescript
// Current: Mock mode
const MOCK_MODE = true

// To use OpenRouter:
// 1. Set MOCK_MODE = false
// 2. Add API key via popup settings (stored in chrome.storage.sync)
// 3. The openRouterRewrite() function handles the rest
```

To add a different AI provider (e.g., direct Anthropic, OpenAI), just add a new function following the same signature as `openRouterRewrite()`.

---

## Troubleshooting

**Button doesn't appear:**
- Make sure the extension is loaded and enabled
- Try refreshing the page
- Check `chrome://extensions` for any errors

**Rewrites seem basic (demo mode):**
- Add your OpenRouter API key in the extension popup
- Make sure `MOCK_MODE = false` in `services/ai.ts`

**Works on most sites but not a specific editor:**
- Some editors use Shadow DOM — open an issue with the site URL

---

## Tech Stack

- [Plasmo](https://docs.plasmo.com/) — Chrome extension framework
- [React 18](https://react.dev/) — UI
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [TailwindCSS](https://tailwindcss.com/) — Styling
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/) — Extension manifest

---

## License

MIT
