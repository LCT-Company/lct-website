import { describe, expect, it } from 'vitest';
import { markEmail } from '../src/lib/email';

describe('markEmail', () => {
  it('wraps the company email and escapes the rest', () => {
    expect(markEmail('Write to info@lct-eg.com <now>')).toBe(
      'Write to <bdi class="email">info@lct-eg.com</bdi> &lt;now&gt;',
    );
  });

  it('leaves text without the email unchanged', () => {
    expect(markEmail('No address here.')).toBe('No address here.');
  });
});
