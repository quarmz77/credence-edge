/**
 * Integration tests for auth flow.
 * Run with: npm test
 *
 * These test the AuthContext behaviour end-to-end
 * (login → token stored → logout → token cleared).
 */

import { describe, it, expect, beforeEach, vi } from 'vitest'

// Mock localStorage
const localStorageMock = (() => {
  let store = {}
  return {
    getItem:    (k)    => store[k] ?? null,
    setItem:    (k, v) => { store[k] = String(v) },
    removeItem: (k)    => { delete store[k] },
    clear:      ()     => { store = {} },
  }
})()
Object.defineProperty(global, 'localStorage', { value: localStorageMock })

import { authStorage } from '@/lib/storage'

describe('authStorage', () => {
  beforeEach(() => localStorage.clear())

  it('stores and retrieves token', () => {
    authStorage.setToken('test_token_123')
    expect(authStorage.getToken()).toBe('test_token_123')
  })

  it('stores and retrieves user', () => {
    const user = { id: 'u1', name: 'Annastasia', role: 'student' }
    authStorage.setUser(user)
    expect(authStorage.getUser()).toEqual(user)
  })

  it('clears all auth data', () => {
    authStorage.setToken('token')
    authStorage.setUser({ id: 'u1' })
    authStorage.clear()
    expect(authStorage.getToken()).toBeNull()
    expect(authStorage.getUser()).toBeNull()
  })
})

import { isTokenValid, hasRole, canAccessDashboard } from '@/middleware/authMiddleware'

describe('hasRole', () => {
  it('returns true when roles match hierarchy', () => {
    expect(hasRole('admin',   'student')).toBe(true)
    expect(hasRole('admin',   'company')).toBe(true)
    expect(hasRole('admin',   'admin')).toBe(true)
    expect(hasRole('company', 'company')).toBe(true)
    expect(hasRole('student', 'student')).toBe(true)
    expect(hasRole('graduate','student')).toBe(true)
  })

  it('returns false when role is insufficient', () => {
    expect(hasRole('student', 'company')).toBe(false)
    expect(hasRole('student', 'admin')).toBe(false)
    expect(hasRole('company', 'admin')).toBe(false)
  })

  it('returns false for unknown roles', () => {
    expect(hasRole('unknown', 'student')).toBe(false)
  })
})

describe('canAccessDashboard', () => {
  it('allows admin to admin dashboard', () => {
    expect(canAccessDashboard('admin', 'admin')).toBe(true)
  })

  it('denies non-admin to admin dashboard', () => {
    expect(canAccessDashboard('student', 'admin')).toBe(false)
    expect(canAccessDashboard('company', 'admin')).toBe(false)
  })

  it('allows company to company dashboard', () => {
    expect(canAccessDashboard('company', 'company')).toBe(true)
  })

  it('denies student to company dashboard', () => {
    expect(canAccessDashboard('student', 'company')).toBe(false)
  })

  it('allows student and graduate to student dashboard', () => {
    expect(canAccessDashboard('student',  'student')).toBe(true)
    expect(canAccessDashboard('graduate', 'student')).toBe(true)
  })
})
