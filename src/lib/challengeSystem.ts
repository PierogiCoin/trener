import { Challenge } from '@/types'

export type ChallengeFrequency = 'daily' | 'weekly' | 'seasonal'
export type ChallengeCategory = 'event' | 'training' | 'social' | 'streak' | 'special'

interface ChallengeTemplate {
  id: string
  title: string
  description: string
  type: ChallengeCategory
  target: number
  rewardEnergy: number
  icon: string
  color: string
  frequency: ChallengeFrequency
  season?: string
  expiresIn?: string
  bonusMultiplier?: number
}

const DAILY_CHALLENGES: ChallengeTemplate[] = [
  {
    id: 'daily-post',
    title: 'Dzisiejszy Wpis',
    description: 'Opublikuj 1 post',
    type: 'social',
    target: 1,
    rewardEnergy: 10,
    icon: 'Article',
    color: 'oklch(0.65 0.18 130)',
    frequency: 'daily',
    expiresIn: '24h'
  },
  {
    id: 'daily-comment',
    title: 'Aktywny Komentator',
    description: 'Dodaj 3 komentarze',
    type: 'social',
    target: 3,
    rewardEnergy: 15,
    icon: 'ChatCircle',
    color: 'oklch(0.72 0.15 340)',
    frequency: 'daily',
    expiresIn: '24h'
  },
  {
    id: 'daily-reaction',
    title: 'Pozytywne Wibracje',
    description: 'Zareaguj na 5 postów',
    type: 'social',
    target: 5,
    rewardEnergy: 10,
    icon: 'Heart',
    color: 'oklch(0.70 0.20 50)',
    frequency: 'daily',
    expiresIn: '24h'
  },
  {
    id: 'daily-event-join',
    title: 'Dołącz do Aktywności',
    description: 'Dołącz do 1 wydarzenia',
    type: 'event',
    target: 1,
    rewardEnergy: 20,
    icon: 'CalendarPlus',
    color: 'oklch(0.60 0.15 200)',
    frequency: 'daily',
    expiresIn: '24h'
  },
  {
    id: 'daily-connection',
    title: 'Nowe Znajomości',
    description: 'Połącz się z 1 osobą',
    type: 'social',
    target: 1,
    rewardEnergy: 15,
    icon: 'Users',
    color: 'oklch(0.70 0.20 50)',
    frequency: 'daily',
    expiresIn: '24h'
  }
]

const WEEKLY_CHALLENGES: ChallengeTemplate[] = [
  {
    id: 'weekly-social',
    title: 'Społecznikowiec Tygodnia',
    description: 'Weź udział w 3 wydarzeniach',
    type: 'event',
    target: 3,
    rewardEnergy: 50,
    icon: 'CalendarPlus',
    color: 'oklch(0.60 0.15 200)',
    frequency: 'weekly',
    expiresIn: '7 dni'
  },
  {
    id: 'weekly-training',
    title: 'Wojownik Treningów',
    description: 'Ukończ 4 sesje treningowe',
    type: 'training',
    target: 4,
    rewardEnergy: 80,
    icon: 'Barbell',
    color: 'oklch(0.62 0.24 25)',
    frequency: 'weekly',
    expiresIn: '7 dni'
  },
  {
    id: 'weekly-streak',
    title: 'Płomienna Seria',
    description: 'Utrzymaj 7-dniową serię aktywności',
    type: 'streak',
    target: 7,
    rewardEnergy: 100,
    icon: 'Fire',
    color: 'oklch(0.68 0.20 80)',
    frequency: 'weekly',
    expiresIn: '7 dni',
    bonusMultiplier: 1.5
  },
  {
    id: 'weekly-posts',
    title: 'Twórca Treści',
    description: 'Opublikuj 10 postów',
    type: 'social',
    target: 10,
    rewardEnergy: 60,
    icon: 'Article',
    color: 'oklch(0.65 0.18 130)',
    frequency: 'weekly',
    expiresIn: '7 dni'
  },
  {
    id: 'weekly-networking',
    title: 'Super Networker',
    description: 'Połącz się z 5 nowymi osobami',
    type: 'social',
    target: 5,
    rewardEnergy: 70,
    icon: 'Users',
    color: 'oklch(0.70 0.20 50)',
    frequency: 'weekly',
    expiresIn: '7 dni'
  }
]

const SEASONAL_CHALLENGES: ChallengeTemplate[] = [
  {
    id: 'spring-awakening',
    title: 'Wiosenne Przebudzenie',
    description: 'Weź udział w 15 wydarzeniach na świeżym powietrzu',
    type: 'event',
    target: 15,
    rewardEnergy: 200,
    icon: 'Sun',
    color: 'oklch(0.75 0.18 120)',
    frequency: 'seasonal',
    season: 'spring',
    expiresIn: '90 dni',
    bonusMultiplier: 2
  },
  {
    id: 'summer-fitness',
    title: 'Letnia Kondycja',
    description: 'Ukończ 25 sesji treningowych',
    type: 'training',
    target: 25,
    rewardEnergy: 300,
    icon: 'Lightning',
    color: 'oklch(0.68 0.20 80)',
    frequency: 'seasonal',
    season: 'summer',
    expiresIn: '90 dni',
    bonusMultiplier: 2
  },
  {
    id: 'autumn-challenge',
    title: 'Jesienny Maraton Aktywności',
    description: 'Osiągnij 30-dniową serię',
    type: 'streak',
    target: 30,
    rewardEnergy: 400,
    icon: 'Trophy',
    color: 'oklch(0.62 0.24 40)',
    frequency: 'seasonal',
    season: 'autumn',
    expiresIn: '90 dni',
    bonusMultiplier: 3
  },
  {
    id: 'winter-warrior',
    title: 'Zimowy Wojownik',
    description: 'Trenuj przez cały sezon zimowy - 50 sesji',
    type: 'training',
    target: 50,
    rewardEnergy: 500,
    icon: 'Snowflake',
    color: 'oklch(0.70 0.15 230)',
    frequency: 'seasonal',
    season: 'winter',
    expiresIn: '90 dni',
    bonusMultiplier: 3
  }
]

export function getDailyChallenge(): ChallengeTemplate {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000)
  const index = dayOfYear % DAILY_CHALLENGES.length
  return DAILY_CHALLENGES[index]
}

export function getWeeklyChallenge(): ChallengeTemplate {
  const weekNumber = getWeekNumber(new Date())
  const index = weekNumber % WEEKLY_CHALLENGES.length
  return WEEKLY_CHALLENGES[index]
}

export function getCurrentSeason(): string {
  const month = new Date().getMonth()
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 5 && month <= 7) return 'summer'
  if (month >= 8 && month <= 10) return 'autumn'
  return 'winter'
}

export function getSeasonalChallenge(): ChallengeTemplate | null {
  const currentSeason = getCurrentSeason()
  return SEASONAL_CHALLENGES.find(c => c.season === currentSeason) || null
}

export function getWeekNumber(date: Date): number {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1)
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7)
}

export function getLastDailyChallengeDate(): string | null {
  return localStorage.getItem('lastDailyChallengeDate')
}

export function setLastDailyChallengeDate(date: string): void {
  localStorage.setItem('lastDailyChallengeDate', date)
}

export function getLastWeeklyChallengeWeek(): number | null {
  const stored = localStorage.getItem('lastWeeklyChallengeWeek')
  return stored ? parseInt(stored) : null
}

export function setLastWeeklyChallengeWeek(week: number): void {
  localStorage.setItem('lastWeeklyChallengeWeek', week.toString())
}

export function shouldRefreshDailyChallenge(): boolean {
  const lastDate = getLastDailyChallengeDate()
  const today = new Date().toISOString().split('T')[0]
  return lastDate !== today
}

export function shouldRefreshWeeklyChallenge(): boolean {
  const lastWeek = getLastWeeklyChallengeWeek()
  const currentWeek = getWeekNumber(new Date())
  return lastWeek !== currentWeek
}

export function createChallengeFromTemplate(template: ChallengeTemplate, current: number = 0): Challenge {
  return {
    id: `${template.id}-${Date.now()}`,
    title: template.title,
    description: template.description,
    type: template.type,
    target: template.target,
    current,
    reward: `+${template.rewardEnergy} energii`,
    rewardEnergy: template.rewardEnergy,
    icon: template.icon,
    color: template.color,
    completed: current >= template.target,
    expiresAt: template.expiresIn,
    bonusMultiplier: template.bonusMultiplier
  }
}

export function calculateStreakBonus(streakDays: number): number {
  if (streakDays >= 30) return 100
  if (streakDays >= 21) return 75
  if (streakDays >= 14) return 50
  if (streakDays >= 7) return 25
  return 0
}

export function getStreakBonusMessage(streakDays: number): string | null {
  if (streakDays >= 30) return '🏆 Mistrz! 30-dniowa seria! +100 bonus'
  if (streakDays >= 21) return '⭐ Legenda! 21 dni z rzędu! +75 bonus'
  if (streakDays >= 14) return '🔥 Niesamowite! 14 dni aktywności! +50 bonus'
  if (streakDays >= 7) return '✨ Świetnie! Tydzień aktywności! +25 bonus'
  return null
}

export function getAllAvailableChallenges(): ChallengeTemplate[] {
  return [...DAILY_CHALLENGES, ...WEEKLY_CHALLENGES, ...SEASONAL_CHALLENGES]
}

export function getChallengeRecommendations(
  userStats: {
    posts: number
    comments: number
    reactions: number
    eventsJoined: number
    connections: number
    trainingSessions: number
    streak: number
  }
): ChallengeTemplate[] {
  const recommendations: ChallengeTemplate[] = []
  
  if (userStats.posts < 5) {
    recommendations.push(DAILY_CHALLENGES.find(c => c.id === 'daily-post')!)
  }
  
  if (userStats.comments < 10) {
    recommendations.push(DAILY_CHALLENGES.find(c => c.id === 'daily-comment')!)
  }
  
  if (userStats.eventsJoined < 3) {
    recommendations.push(DAILY_CHALLENGES.find(c => c.id === 'daily-event-join')!)
  }
  
  if (userStats.trainingSessions < 5) {
    recommendations.push(WEEKLY_CHALLENGES.find(c => c.id === 'weekly-training')!)
  }
  
  if (userStats.streak < 7) {
    recommendations.push(WEEKLY_CHALLENGES.find(c => c.id === 'weekly-streak')!)
  }
  
  const seasonalChallenge = getSeasonalChallenge()
  if (seasonalChallenge) {
    recommendations.push(seasonalChallenge)
  }
  
  return recommendations.filter(Boolean)
}
