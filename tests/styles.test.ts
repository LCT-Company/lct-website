import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = ['lct.css', 'additions.css']
  .map((f) => readFileSync(new URL(`../src/styles/${f}`, import.meta.url), 'utf8'))
  .join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '');

describe('styles', () => {
  // The Arabic font has no digit 0, so `ch` changes with the font package. See DECISIONS.md, 2027-01-01.
  it('gives every ch width the same width in em on Arabic pages', () => {
    const inCh = [...css.matchAll(/([^{}]+)\{[^{}]*max-width:(\d+)ch/g)];
    expect(inCh.length).toBeGreaterThan(0);
    for (const [, selector, n] of inCh) {
      expect(css).toContain(`.lct[data-l=ar] ${selector.trim()}{max-width:${Number(n) / 2}em}`);
    }
    expect(css.match(/\dch\b/g)).toHaveLength(inCh.length);
  });
});
