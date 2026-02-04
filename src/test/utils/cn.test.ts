import { describe, it, expect } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn utility', () => {
  it('merges class names', () => {
    const result = cn('class1', 'class2')
    expect(result).toContain('class1')
    expect(result).toContain('class2')
  })

  it('handles conditional classes', () => {
    const result = cn('base', true && 'truthy', false && 'falsy')
    expect(result).toContain('base')
    expect(result).toContain('truthy')
    expect(result).not.toContain('falsy')
  })

  it('handles undefined and null', () => {
    const result = cn('class', undefined, null, 'another')
    expect(result).toContain('class')
    expect(result).toContain('another')
  })

  it('merges Tailwind classes correctly', () => {
    // Should keep only last conflicting class
    const result = cn('px-4', 'px-8')
    expect(result).toContain('px-8')
  })

  it('handles empty input', () => {
    const result = cn()
    expect(result).toBe('')
  })

  it('handles array input', () => {
    const result = cn(['class1', 'class2'], 'class3')
    expect(result).toContain('class1')
    expect(result).toContain('class2')
    expect(result).toContain('class3')
  })
})
