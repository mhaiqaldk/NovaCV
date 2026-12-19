import { NextResponse } from 'next/server';
import type { VaultData } from '@/context/VaultContext';
import { LetterError, streamCoverLetter } from '@/lib/coverLetter';

/**
 * POST /api/generate
 * Body: { jobTitle, company, jobDescription?, vaultData }
 * Success: a plain-text stream of the letter.
 * Error: { success: false, error, code } with a 4xx/5xx status.
 */

const LIMITS = { jobTitle: 120, company: 120, jobDescription: 6000, body: 40_000 };

// Best-effort in-memory rate limit per IP (resets when the server instance restarts).
// The real safety net is the credit limit on the OpenRouter key.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

function fail(status: number, code: string, error: string) {
  return NextResponse.json({ success: false, error, code }, { status });
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const strList = (v: unknown, maxItems: number, maxLen: number) =>
  Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, maxItems).map((x) => x.slice(0, maxLen)) : [];

/** Keep only the fields we expect, with length caps. */
function cleanVault(raw: unknown): VaultData {
  const v = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const p = (v.personalDetails && typeof v.personalDetails === 'object' ? v.personalDetails : {}) as Record<string, unknown>;
  const list = (x: unknown) => (Array.isArray(x) ? x.slice(0, 10) : []) as Record<string, unknown>[];
  return {
    personalDetails: {
      name: str(p.name, 100),
      email: str(p.email, 120),
      phone: '', // not needed for the letter, never sent to the AI
      linkedin: str(p.linkedin, 200),
    },
    experience: list(v.experience).map((e, i) => ({
      id: String(i),
      company: str(e?.company, 120),
      role: str(e?.role, 120),
      startDate: str(e?.startDate, 40),
      endDate: str(e?.endDate, 40),
      description: str(e?.description, 1200),
    })),
    education: list(v.education).map((e, i) => ({
      id: String(i),
      institution: str(e?.institution, 160),
      degree: str(e?.degree, 160),
      year: str(e?.year, 40),
    })),
    skills: strList(v.skills, 40, 60),
  };
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  if (rateLimited(ip)) {
    return fail(429, 'RATE_LIMITED', 'You have made a lot of letters this hour. Please try again later.');
  }

  const text = await request.text().catch(() => '');
  if (text.length > LIMITS.body) return fail(413, 'TOO_LARGE', 'That is too much text. Shorten the job description.');

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object') throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, 'BAD_REQUEST', 'Invalid request.');
  }

  const jobTitle = str(body.jobTitle, LIMITS.jobTitle);
  const company = str(body.company, LIMITS.company);
  const jobDescription = str(body.jobDescription, LIMITS.jobDescription);
  if (!jobTitle || !company) return fail(400, 'MISSING_FIELDS', 'Please enter a job title and company.');

  try {
    const stream = await streamCoverLetter({ jobTitle, company, jobDescription, vault: cleanVault(body.vaultData) });
    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    if (error instanceof LetterError) return fail(error.status, error.code, error.message);
    console.error('[api/generate] unexpected error', error);
    return fail(500, 'INTERNAL_ERROR', 'Something went wrong. Please try again.');
  }
}
