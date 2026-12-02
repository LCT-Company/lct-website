import { company } from '../data/company';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Escapes a plain-text string and wraps the company email in <bdi class="email">, so the
 * address keeps its left-to-right order in Arabic text and never breaks at its hyphen.
 */
export function markEmail(text: string): string {
  return escape(text).split(company.email).join(`<bdi class="email">${company.email}</bdi>`);
}
