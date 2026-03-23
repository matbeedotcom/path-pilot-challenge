import {
  JobCardSchema,
  CourseCardSchema,
  SalaryCardSchema,
  WebSearchCardSchema,
} from './defaultApiToolSchemas'
import type {
  CardData,
  JobCardData,
  CourseCardData,
  SalaryCardData,
  WebSearchCardData,
} from './defaultApiToolSchemas'

export type {
  CardData,
  JobCardData,
  CourseCardData,
  SalaryCardData,
  WebSearchCardData,
}

export interface ParsedFunctionReturn {
  cards: CardData[]
  rawContent: string
}

// --- Payload extraction helpers ---

function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

/**
 * Dig out the data payload from a chunk.
 * `content` may be a JSON string, an object, or an array.
 */
function extractPayload(chunk: unknown): unknown {
  if (!isRecord(chunk)) return chunk
  const content = chunk.content
  if (typeof content === 'string') {
    try {
      return JSON.parse(content)
    } catch {
      return null
    }
  }
  if (content !== undefined && content !== null) return content
  return chunk
}

// --- Per-type array parsers ---

function tryParseJobs(items: unknown[]): CardData[] {
  return items
    .map((item) => JobCardSchema.safeParse(item))
    .filter((r) => r.success)
    .map((r) => r.data)
}

function tryParseCourses(items: unknown[]): CardData[] {
  return items
    .map((item) => CourseCardSchema.safeParse(item))
    .filter((r) => r.success)
    .map((r) => r.data)
}

function tryParseWebResults(items: unknown[]): CardData[] {
  return items
    .map((item) => WebSearchCardSchema.safeParse(item))
    .filter((r) => r.success)
    .map((r) => r.data)
}

// --- Main entry point ---

/**
 * Attempt to extract structured cards from a stringified FUNCTION_RETURN chunk.
 * Supports: jobs, courses, salary data, and web search results.
 * Uses per-item Zod validation so one bad record doesn't break the rest.
 */
export function parseFunctionReturn(rawJson: string): ParsedFunctionReturn {
  const fail: ParsedFunctionReturn = { cards: [], rawContent: rawJson }
  const ok = (cards: CardData[]) =>
    cards.length > 0 ? { cards, rawContent: rawJson } : null

  let chunk: unknown
  try {
    chunk = JSON.parse(rawJson)
  } catch {
    return fail
  }

  const fnName =
    isRecord(chunk) && typeof chunk.function_name === 'string'
      ? chunk.function_name
      : ''

  const payload = extractPayload(chunk)
  if (payload == null) return fail

  // --- Single-object responses (salary) ---
  if (isRecord(payload) && !Array.isArray(payload)) {
    if (/salary/i.test(fnName) || 'avg_salary' in payload || 'min_salary' in payload) {
      const result = SalaryCardSchema.safeParse(payload)
      if (result.success) {
        return { cards: [result.data], rawContent: rawJson }
      }
    }

    // Wrapped array responses: { jobs: [...] }, { courses: [...] }, { results: [...] }
    if (Array.isArray(payload.jobs) && payload.jobs.length > 0) {
      return ok(tryParseJobs(payload.jobs)) ?? fail
    }
    if (Array.isArray(payload.courses) && payload.courses.length > 0) {
      return ok(tryParseCourses(payload.courses)) ?? fail
    }
    if (Array.isArray(payload.results) && payload.results.length > 0) {
      if (/search/i.test(fnName) || 'results' in payload) {
        return ok(tryParseWebResults(payload.results)) ?? fail
      }
    }
  }

  // --- Raw array responses ---
  if (Array.isArray(payload) && payload.length > 0) {
    const isJobHint = /job/i.test(fnName)
    const isCourseHint = /course|udemy/i.test(fnName)
    const isSearchHint = /search/i.test(fnName)

    if (isJobHint) return ok(tryParseJobs(payload)) ?? fail
    if (isCourseHint) return ok(tryParseCourses(payload)) ?? fail
    if (isSearchHint) return ok(tryParseWebResults(payload)) ?? fail

    // No function name hint — try each in order
    return (
      ok(tryParseJobs(payload)) ??
      ok(tryParseCourses(payload)) ??
      ok(tryParseWebResults(payload)) ??
      fail
    )
  }

  return fail
}
