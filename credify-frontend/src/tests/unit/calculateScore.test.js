/**
 * Unit tests for calculateScore utility.
 * Run with: npm test (after adding vitest to package.json)
 *
 * Install: npm install -D vitest
 * Add to package.json scripts: "test": "vitest"
 */

import { describe, it, expect } from 'vitest'
import { calculateScore, getRatingInfo, getRankSuffix } from '@/utils/calculateScore'

describe('calculateScore', () => {
  it('returns 0 for no ratings', () => {
    expect(calculateScore({})).toBe(0)
    expect(calculateScore({ green: 0, yellow: 0, red: 0 })).toBe(0)
  })

  it('calculates green × 3 correctly', () => {
    expect(calculateScore({ green: 3 })).toBe(9)
  })

  it('calculates yellow × 2 correctly', () => {
    expect(calculateScore({ yellow: 4 })).toBe(8)
  })

  it('calculates red × 1 correctly', () => {
    expect(calculateScore({ red: 2 })).toBe(2)
  })

  it('calculates combined scores correctly', () => {
    expect(calculateScore({ green: 5, yellow: 3, red: 2 })).toBe(19)
    expect(calculateScore({ green: 7, yellow: 2, red: 0 })).toBe(25)
    expect(calculateScore({ green: 1, yellow: 1, red: 1 })).toBe(6)
  })

  it('handles missing keys gracefully', () => {
    expect(calculateScore({ green: 2 })).toBe(6)
    expect(calculateScore({ yellow: 2 })).toBe(4)
  })
})

describe('getRatingInfo', () => {
  it('returns correct info for green', () => {
    const info = getRatingInfo('green')
    expect(info).not.toBeNull()
    expect(info.label).toBe('Excellent')
    expect(info.points).toBe(3)
    expect(info.emoji).toBe('🟢')
  })

  it('returns correct info for yellow', () => {
    const info = getRatingInfo('yellow')
    expect(info.label).toBe('Satisfactory')
    expect(info.points).toBe(2)
  })

  it('returns correct info for red', () => {
    const info = getRatingInfo('red')
    expect(info.label).toBe('Needs Improvement')
    expect(info.points).toBe(1)
  })

  it('returns null for unknown rating', () => {
    expect(getRatingInfo('purple')).toBeNull()
    expect(getRatingInfo('')).toBeNull()
    expect(getRatingInfo(null)).toBeNull()
  })
})

describe('getRankSuffix', () => {
  it('returns medal emoji for top 3', () => {
    expect(getRankSuffix(1)).toBe('🥇')
    expect(getRankSuffix(2)).toBe('🥈')
    expect(getRankSuffix(3)).toBe('🥉')
  })

  it('returns #N for rank 4+', () => {
    expect(getRankSuffix(4)).toBe('#4')
    expect(getRankSuffix(10)).toBe('#10')
    expect(getRankSuffix(99)).toBe('#99')
  })
})
