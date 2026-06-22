/**
 * Unit tests for certificate ID generation.
 * Run with: npm test
 */

import { describe, it, expect } from 'vitest'
import { generateCertificateId, formatCertificateId } from '@/utils/generateCertificateId'

describe('generateCertificateId', () => {
  it('generates a non-empty string', () => {
    const id = generateCertificateId()
    expect(typeof id).toBe('string')
    expect(id.length).toBeGreaterThan(0)
  })

  it('starts with CRED prefix', () => {
    const id = generateCertificateId()
    expect(id.startsWith('CRED-')).toBe(true)
  })

  it('includes current year', () => {
    const id = generateCertificateId()
    const year = new Date().getFullYear().toString()
    expect(id).toContain(year)
  })

  it('generates unique IDs on each call', () => {
    const ids = new Set(Array.from({ length: 50 }, () => generateCertificateId()))
    expect(ids.size).toBe(50)
  })

  it('matches expected format CRED-YYYY-XXXXXX', () => {
    const id = generateCertificateId()
    const parts = id.split('-')
    expect(parts).toHaveLength(3)
    expect(parts[0]).toBe('CRED')
    expect(parts[1]).toMatch(/^\d{4}$/)
    expect(parts[2].length).toBeGreaterThanOrEqual(4)
  })
})

describe('formatCertificateId', () => {
  it('uppercases the ID', () => {
    const result = formatCertificateId('cred-2025-abc123')
    expect(result).toBe('CRED-2025-ABC123')
  })

  it('returns dash for null/undefined', () => {
    expect(formatCertificateId(null)).toBe('—')
    expect(formatCertificateId(undefined)).toBe('—')
  })
})
