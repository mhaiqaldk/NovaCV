<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# NovaCV

Resume and cover-letter builder (Next.js 16, React 19, CSS modules). Live: https://nova-cv-three.vercel.app; pushing `main` deploys it.

- Everything the user types lives in the browser (`localStorage.vaultData`, `localStorage.theme`). No accounts, no database.
- Cover letters stream from `/api/generate` (`src/lib/coverLetter.ts`), which calls OpenRouter free models. `OPENROUTER_API_KEY` is server-only (`.env.local` locally, Vercel env in production); never give it a `NEXT_PUBLIC_` name. The real spending cap is the credit limit on the key in the OpenRouter dashboard.
- Look: "tailored suit" (navy pinstripe sidebar, cream paper, brass accent; Fraunces headings, Inter body). The old look is tagged `before-tailored-suit`.

## How to verify (before saying a change is done)

Report what you checked, and also what you could not check.

1. **Checks:** `npm run lint` and `npm run build`. Lint has 5 known errors (ThemeToggle, VaultContext, vault/page): the count must not go up.
2. **Start:** the `novacv` entry in `../.claude/launch.json` (port 3400).
3. **First-timer path** at 375px and at desktop width, after clearing `localStorage`: the home page says "Start with your vault"; fill the vault's 4 sections and watch step 01 count up to Done; the main button changes to "Make my CV".
4. **Resumes:** switch between every template. CV text uses the template's own font (not Fraunces), and the export/print button opens a clean print of the CV.
5. **Cover letter:** write one on `/letters`. Text streams in. If the free model fails or is slow, a readable error shows instead of a blank screen. Needs `OPENROUTER_API_KEY` in `.env.local`; say "not checked" without it.
6. **Themes and layout:** light and dark toggle (the sidebar stays navy in both). On phones the top bar and bottom tab bar show and nothing scrolls sideways. `/prep` opens.
7. **Proof:** screenshots at both widths, the lint and build output, and the list of what wasn't checked. For bigger changes, offer a fresh read-only reviewer with only the diff and this checklist.
