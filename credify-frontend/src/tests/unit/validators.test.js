/**
 * Unit tests for validators utility.
 * Run with: npm test
 */

import { describe, it, expect } from 'vitest'
import { isValidEmail, isValidPhone, isValidPassword, isValidURL, validators } from '@/utils/validators'

describe('isValidEmail', () => {
  it('accepts valid emails', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
    expect(isValidEmail('annastasia@gmail.com')).toBe(true)
    expect(isValidEmail('test.name+tag@domain.co.uk')).toBe(true)
  })

  it('rejects invalid emails', () => {
    expect(isValidEmail('')).toBe(false)
    expect(isValidEmail('notanemail')).toBe(false)
    expect(isValidEmail('@nodomain.com')).toBe(false)
    expect(isValidEmail('missing@')).toBe(false)
  })
})

describe('isValidPhone', () => {
  it('accepts valid Ghanaian numbers', () => {
    expect(isValidPhone('0244123456')).toBe(true)
    expect(isValidPhone('0302111222')).toBe(true)
    expect(isValidPhone('0554321000')).toBe(true)
  })

  it('rejects invalid phone numbers', () => {
    expect(isValidPhone('123')).toBe(false)
    expect(isValidPhone('1234567890')).toBe(false)  // doesn't start with 0
    expect(isValidPhone('024412345')).toBe(false)    // too short
    expect(isValidPhone('')).toBe(false)
  })
})

describe('isValidPassword', () => {
  it('accepts passwords of 8+ characters', () => {
    expect(isValidPassword('password')).toBe(true)
    expect(isValidPassword('securePass123!')).toBe(true)
  })

  it('rejects passwords under 8 characters', () => {
    expect(isValidPassword('short')).toBe(false)
    expect(isValidPassword('')).toBe(false)
    expect(isValidPassword('1234567')).toBe(false)
  })
})

describe('isValidURL', () => {
  it('accepts valid URLs', () => {
    expect(isValidURL('https://github.com/user/repo')).toBe(true)
    expect(isValidURL('http://example.com')).toBe(true)
    expect(isValidURL('https://docs.google.com/document/d/abc123')).toBe(true)
  })

  it('rejects invalid URLs', () => {
    expect(isValidURL('not-a-url')).toBe(false)
    expect(isValidURL('just text')).toBe(false)
  })
})

describe('validators object', () => {
  it('required returns true for non-empty values', () => {
    expect(validators.required('hello')).toBe(true)
    expect(validators.required('  ')).not.toBe(true)
    expect(validators.required('')).not.toBe(true)
  })

  it('email validator returns true or error string', () => {
    expect(validators.email('valid@example.com')).toBe(true)
    expect(typeof validators.email('bad')).toBe('string')
  })

  it('minLength returns true when met', () => {
    expect(validators.minLength(3)('abc')).toBe(true)
    expect(validators.minLength(5)('ab')).not.toBe(true)
  })

  it('maxLength returns true when not exceeded', () => {
    expect(validators.maxLength(10)('hello')).toBe(true)
    expect(validators.maxLength(3)('toolong')).not.toBe(true)
  })
})
