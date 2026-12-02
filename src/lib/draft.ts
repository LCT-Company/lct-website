/**
 * Whether the orange "Draft" note shows on Privacy and Terms.
 *
 * It shows while developing (`npm run dev`) and on Vercel preview deployments, so the
 * founder and the lawyer can see the text is still a draft. It never shows in a
 * production build: not on lct-eg.com, and not in a local `npm run build`.
 * Once the lawyer approves the final text, delete the note and this helper (TODO.md).
 */
export function showDraftNote(env: { dev: boolean; vercelEnv?: string }): boolean {
  return env.dev || env.vercelEnv === 'preview';
}

/** The same check, read from the current build's environment. */
export const draftNoteVisible = (): boolean =>
  showDraftNote({ dev: import.meta.env.DEV, vercelEnv: import.meta.env.VERCEL_ENV });
