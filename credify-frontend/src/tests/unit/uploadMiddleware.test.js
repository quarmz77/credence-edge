/**
 * Unit tests for uploadMiddleware utilities.
 * Run with: npm test
 */

import { describe, it, expect, vi } from 'vitest'
import { validateFile, formatFileSize, buildFormData } from '@/middleware/uploadMiddleware'

describe('validateFile', () => {
  const makeFile = (name, sizeBytes) => ({
    name,
    size: sizeBytes,
  })

  it('rejects null/undefined', () => {
    expect(validateFile(null).valid).toBe(false)
    expect(validateFile(undefined).valid).toBe(false)
  })

  it('accepts valid PDF under size limit', () => {
    const file = makeFile('report.pdf', 1 * 1024 * 1024) // 1MB
    expect(validateFile(file).valid).toBe(true)
  })

  it('accepts valid docx file', () => {
    const file = makeFile('document.docx', 500 * 1024)
    expect(validateFile(file).valid).toBe(true)
  })

  it('rejects file over 10MB', () => {
    const file = makeFile('large.pdf', 11 * 1024 * 1024)
    const result = validateFile(file)
    expect(result.valid).toBe(false)
    expect(result.error).toContain('10MB')
  })

  it('rejects unsupported file types', () => {
    const file = makeFile('script.exe', 100 * 1024)
    const result = validateFile(file)
    expect(result.valid).toBe(false)
    expect(result.error).toContain('.exe')
  })

  it('rejects .mp4 video files', () => {
    const file = makeFile('video.mp4', 2 * 1024 * 1024)
    expect(validateFile(file).valid).toBe(false)
  })
})

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(512)).toBe('512 B')
  })

  it('formats kilobytes', () => {
    expect(formatFileSize(1024)).toBe('1.0 KB')
    expect(formatFileSize(2048)).toBe('2.0 KB')
  })

  it('formats megabytes', () => {
    expect(formatFileSize(1048576)).toBe('1.0 MB')
    expect(formatFileSize(5 * 1048576)).toBe('5.0 MB')
  })
})

describe('buildFormData', () => {
  it('creates FormData from fields', () => {
    const fd = buildFormData({ title: 'Test', skill: 'IT' })
    expect(fd.get('title')).toBe('Test')
    expect(fd.get('skill')).toBe('IT')
  })

  it('appends file when provided', () => {
    const mockFile = new File(['content'], 'test.pdf', { type: 'application/pdf' })
    const fd = buildFormData({ title: 'Test' }, mockFile, 'submission')
    expect(fd.get('submission')).toBe(mockFile)
  })

  it('skips null/undefined fields', () => {
    const fd = buildFormData({ title: 'Test', notes: null, desc: undefined })
    expect(fd.get('title')).toBe('Test')
    expect(fd.get('notes')).toBeNull()
    expect(fd.get('desc')).toBeNull()
  })
})
