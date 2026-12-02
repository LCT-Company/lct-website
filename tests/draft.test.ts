import { describe, expect, it } from 'vitest';
import { showDraftNote } from '../src/lib/draft';

describe('showDraftNote', () => {
  it('shows while developing and on Vercel previews', () => {
    expect(showDraftNote({ dev: true })).toBe(true);
    expect(showDraftNote({ dev: false, vercelEnv: 'preview' })).toBe(true);
  });

  it('never shows on the live site or in a local production build', () => {
    expect(showDraftNote({ dev: false, vercelEnv: 'production' })).toBe(false);
    expect(showDraftNote({ dev: false })).toBe(false);
    expect(showDraftNote({ dev: false, vercelEnv: '' })).toBe(false);
  });
});
