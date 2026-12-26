import type { APIRoute } from 'astro';
import { expensesTrackerLlmsTxt } from '../../lib/llms';

export const GET: APIRoute = () =>
  new Response(expensesTrackerLlmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
