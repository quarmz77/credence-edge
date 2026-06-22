/**
 * Unit tests for usePagination hook.
 * Run with: npm test
 */

import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import usePagination from '@/hooks/usePagination'

const ITEMS = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }))

describe('usePagination', () => {
  it('starts on page 1', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    expect(result.current.page).toBe(1)
  })

  it('calculates total pages correctly', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    expect(result.current.totalPages).toBe(5) // ceil(25/6) = 5
  })

  it('slices items correctly for page 1', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    expect(result.current.paginated).toHaveLength(6)
    expect(result.current.paginated[0].id).toBe(1)
    expect(result.current.paginated[5].id).toBe(6)
  })

  it('navigates to next page', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.next())
    expect(result.current.page).toBe(2)
    expect(result.current.paginated[0].id).toBe(7)
  })

  it('navigates to previous page', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.next())
    act(() => result.current.prev())
    expect(result.current.page).toBe(1)
  })

  it('does not go below page 1', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.prev())
    expect(result.current.page).toBe(1)
  })

  it('does not exceed totalPages', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.goTo(100))
    expect(result.current.page).toBe(result.current.totalPages)
  })

  it('goTo navigates to specific page', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.goTo(3))
    expect(result.current.page).toBe(3)
    expect(result.current.paginated[0].id).toBe(13)
  })

  it('reset returns to page 1', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.goTo(4))
    act(() => result.current.reset())
    expect(result.current.page).toBe(1)
  })

  it('hasNext and hasPrev are correct', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    expect(result.current.hasPrev).toBe(false)
    expect(result.current.hasNext).toBe(true)
    act(() => result.current.goTo(5))
    expect(result.current.hasNext).toBe(false)
    expect(result.current.hasPrev).toBe(true)
  })

  it('handles empty array', () => {
    const { result } = renderHook(() => usePagination([], 6))
    expect(result.current.totalPages).toBe(1)
    expect(result.current.paginated).toHaveLength(0)
  })

  it('last page has correct item count', () => {
    const { result } = renderHook(() => usePagination(ITEMS, 6))
    act(() => result.current.goTo(5)) // last page: items 25 (only 1)
    expect(result.current.paginated).toHaveLength(1)
    expect(result.current.paginated[0].id).toBe(25)
  })
})
