import { describe, it, expect } from 'vitest'
import {
  calculateStreakBonus,
  getStreakBonusMessage,
} from '@/lib/challengeSystem'

// Simple week number function for testing
function getWeekNumber(date: Date): number {
  const onejan = new Date(date.getFullYear(), 0, 1)
  const millisecsInDay = 86400000
  return Math.ceil((((date.getTime() - onejan.getTime()) / millisecsInDay) + onejan.getDay() + 1) / 7)
}

describe('Challenge System Utils', () => {
  describe('calculateStreakBonus', () => {
    it('returns correct bonus for 7 day streak', () => {
      expect(calculateStreakBonus(7)).toBe(25)
    })

    it('returns correct bonus for 14 day streak', () => {
      expect(calculateStreakBonus(14)).toBe(50)
    })

    it('returns correct bonus for 21 day streak', () => {
      expect(calculateStreakBonus(21)).toBe(75)
    })

    it('returns correct bonus for 30 day streak', () => {
      expect(calculateStreakBonus(30)).toBe(100)
    })

    it('returns correct bonus for 100+ day streak', () => {
      expect(calculateStreakBonus(100)).toBe(100)
    })

    it('returns 0 for streaks less than 7 days', () => {
      expect(calculateStreakBonus(5)).toBe(0)
      expect(calculateStreakBonus(0)).toBe(0)
    })
  })

  describe('getStreakBonusMessage', () => {
    it('returns message for 7 day milestone', () => {
      const message = getStreakBonusMessage(7)
      expect(message).toContain('Świetnie')
      expect(message).toContain('25')
    })

    it('returns message for 30 day milestone', () => {
      const message = getStreakBonusMessage(30)
      expect(message).toContain('Mistrz')
      expect(message).toContain('100')
    })

    it('returns null for non-milestone streak', () => {
      const message = getStreakBonusMessage(5)
      expect(message).toBe(null)
    })
  })

  describe('getWeekNumber', () => {
    it('returns valid week number', () => {
      const weekNum = getWeekNumber(new Date('2024-01-15'))
      expect(weekNum).toBeGreaterThan(0)
      expect(weekNum).toBeLessThanOrEqual(53)
    })

    it('returns consistent week number for same week', () => {
      const date1 = new Date('2024-01-15')
      const date2 = new Date('2024-01-16')
      
      const week1 = getWeekNumber(date1)
      const week2 = getWeekNumber(date2)
      
      expect(week1).toBe(week2)
    })
  })
})
