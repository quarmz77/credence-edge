/**
 * Unit tests for date formatting utilities.
 * Run with: npm test
 */

import { describe, it, expect } from 'vitest'
import { formatDate, formatDateShort, timeAgo } from '@/utils/formatDate'

describe('formatDate', () => {
  it('formats a valid date string', () => {
    const result = formatDate('2025-04-12')
    expect(result).toContain('2025')
    expect(result).toContain('Apr')
    expect(result).toContain('12')
  })

  it('returns dash for null/undefined', () => {
    expect(formatDate(null)).toBe('—')
    expect(formatDate(undefined)).toBe('—')
    expect(formatDate('')).toBe('—')
  })
})

describe('formatDateShort', () => {
  it('formats without year', () => {
    const result = formatDateShort('2025-04-12')
    expect(result).toContain('Apr')
    expect(result).toContain('12')
    expect(result).not.toContain('2025')
  })

  it('returns dash for empty input', () => {
    expect(formatDateShort('')).toBe('—')
  })
})

describe('timeAgo', () => {
  it('returns "just now" for very recent timestamps', () => {
    const recent = new Date(Date.now() - 10000).toISOString()
    expect(timeAgo(recent)).toBe('just now')
  })

  it('returns minutes for timestamps under an hour', () => {
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()
    expect(timeAgo(fiveMinAgo)).toMatch(/\dm ago/)
  })

  it('returns hours for timestamps under a day', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    expect(timeAgo(twoHoursAgo)).toMatch(/\dh ago/)
  })

  it('returns days for timestamps under a month', () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    expect(timeAgo(threeDaysAgo)).toMatch(/\dd ago/)
  })

  it('returns empty string for empty input', () => {
    expect(timeAgo('')).toBe('')
  })
})
