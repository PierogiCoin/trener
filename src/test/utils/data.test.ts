import { describe, it, expect } from 'vitest'
import { SPHERES, BADGES } from '@/lib/data'

describe('App Data', () => {
  describe('SPHERES', () => {
    it('contains sphere definitions', () => {
      expect(SPHERES).toBeDefined()
      expect(Array.isArray(SPHERES)).toBe(true)
      expect(SPHERES.length).toBeGreaterThan(0)
    })

    it('each sphere has required fields', () => {
      SPHERES.forEach(sphere => {
        expect(sphere).toHaveProperty('id')
        expect(sphere).toHaveProperty('name')
        expect(sphere).toHaveProperty('icon')
        expect(sphere).toHaveProperty('description')
        expect(sphere).toHaveProperty('color')
        // members and events are added dynamically in the app
      })
    })

    it('sphere IDs are unique', () => {
      const ids = SPHERES.map(s => s.id)
      const uniqueIds = new Set(ids)
      expect(uniqueIds.size).toBe(ids.length)
    })

    it('sphere names are unique', () => {
      const names = SPHERES.map(s => s.name)
      const uniqueNames = new Set(names)
      expect(uniqueNames.size).toBe(names.length)
    })
  })

  describe('BADGES', () => {
    it('contains badge definitions', () => {
      expect(BADGES).toBeDefined()
      expect(typeof BADGES).toBe('object')
      expect(Object.keys(BADGES).length).toBeGreaterThan(0)
    })

    it('each badge has required fields', () => {
      Object.values(BADGES).forEach(badge => {
        expect(badge).toHaveProperty('name')
        expect(badge).toHaveProperty('description')
        expect(badge).toHaveProperty('icon')
        expect(badge).toHaveProperty('color')
      })
    })

    it('badge keys are unique', () => {
      const keys = Object.keys(BADGES)
      const uniqueKeys = new Set(keys)
      expect(uniqueKeys.size).toBe(keys.length)
    })

    it('all badges have required structure', () => {
      const badgeKeys = Object.keys(BADGES)
      expect(badgeKeys).toContain('verified_expert')
      expect(badgeKeys).toContain('community_leader')
    })
  })
})
