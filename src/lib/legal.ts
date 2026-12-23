import { company } from '../data/company';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Left-to-right runs inside the legal text: the company email, the site address
// (lct-eg.com and lct-eg.com/ar/, but not the domain inside the email) and the tax number.
const email = company.email.replace(/\./g, '\\.');
const ltr = new RegExp(`(${email}|(?<!@)lct-eg\\.com(?:/ar/)?|\\d{3}-\\d{3}-\\d{3})`, 'g');

// A link to another site, written in the text as [words](https://…).
const link = /\[([^\]]+)\]\((https:\/\/[^\s)"]+)\)/g;

/**
 * Escapes a plain-text line of the Privacy policy or Terms of use and wraps its left-to-right
 * runs in <bdi class="email">, so they keep their order in Arabic text and never break apart.
 * [words](https://…) becomes a link.
 */
export function legalHtml(text: string): string {
  return escape(text)
    .replace(ltr, '<bdi class="email">$1</bdi>')
    .replace(link, '<a href="$2">$1</a>');
}
