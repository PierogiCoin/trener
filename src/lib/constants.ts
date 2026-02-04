export const VALIDATION_RULES = {
  PROFILE: {
    NAME_MIN_LENGTH: 3,
    NAME_MAX_LENGTH: 100,
    LOCATION_MIN_LENGTH: 3,
    LOCATION_MAX_LENGTH: 100
  },
  EVENT: {
    TITLE_MIN_LENGTH: 5,
    TITLE_MAX_LENGTH: 200,
    LOCATION_MIN_LENGTH: 3,
    LOCATION_MAX_LENGTH: 100,
    MIN_ATTENDEES: 2,
    MAX_ATTENDEES: 100
  },
  POST: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 5000
  },
  COMMENT: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 1000
  },
  MESSAGE: {
    MIN_LENGTH: 1,
    MAX_LENGTH: 2000
  },
  GOAL: {
    TITLE_MIN_LENGTH: 3,
    TITLE_MAX_LENGTH: 100,
    DESCRIPTION_MAX_LENGTH: 500,
    MIN_TARGET: 1,
    MAX_TARGET: 1000
  }
} as const

export const ENERGY_REWARDS = {
  CREATE_PROFILE: 25,
  UPDATE_PROFILE: 10,
  CREATE_POST: 5,
  ADD_COMMENT: 2,
  JOIN_EVENT: 5,
  CREATE_EVENT: 15,
  BOOK_SESSION: 10,
  COMPLETE_SESSION: 20,
  COMPLETE_CHALLENGE: 50,
  COMPLETE_GOAL: 50,
  DAILY_LOGIN: 3,
  WEEK_STREAK: 10,
  MONTH_STREAK: 50
} as const

export const POINTS_REWARDS = {
  CREATE_POST: 10,
  ADD_COMMENT: 5,
  RECEIVE_REACTION: 2,
  JOIN_EVENT: 10,
  CREATE_EVENT: 25,
  COMPLETE_CHALLENGE: 100,
  COMPLETE_GOAL: 75,
  BOOK_SESSION: 15,
  COMPLETE_SESSION: 30,
  FOLLOW_USER: 5,
  DAILY_ACTIVITY: 10,
  WEEK_STREAK: 50,
  UNLOCK_ACHIEVEMENT: 100
} as const

export const LIMITS = {
  MAX_SPHERES: 5,
  MAX_DAILY_POSTS: 20,
  MAX_DAILY_COMMENTS: 50,
  MAX_GOALS: 10,
  MAX_ACTIVE_CHALLENGES: 5,
  MAX_FOLLOWING: 1000,
  MAX_BOOKINGS: 50
} as const

export const TIMEOUTS = {
  TOAST_DURATION: 3000,
  DEBOUNCE_SEARCH: 300,
  ANIMATION_FAST: 150,
  ANIMATION_NORMAL: 300,
  ANIMATION_SLOW: 500,
  AUTO_SAVE: 2000,
  REFRESH_INTERVAL: 60000
} as const

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536
} as const

export const ACHIEVEMENT_RARITIES = {
  COMMON: 'common',
  RARE: 'rare',
  EPIC: 'epic',
  LEGENDARY: 'legendary'
} as const

export const SESSION_TYPES = {
  INDIVIDUAL: 'individual',
  GROUP: 'group'
} as const

export const SESSION_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
  ALL: 'all'
} as const

export const STREAM_STATUS = {
  SCHEDULED: 'scheduled',
  LIVE: 'live',
  ENDED: 'ended',
  CANCELLED: 'cancelled'
} as const

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed'
} as const

export const PRODUCT_TYPES = {
  EBOOK: 'ebook',
  VIDEO: 'video',
  COURSE: 'course',
  GUIDE: 'guide'
} as const

export const CHALLENGE_TYPES = {
  EVENT: 'event',
  SOCIAL: 'social',
  TRAINING: 'training',
  STREAK: 'streak'
} as const

export const GOAL_CATEGORIES = {
  EVENTS: 'events',
  TRAINING: 'training',
  SOCIAL: 'social',
  STREAK: 'streak',
  CUSTOM: 'custom'
} as const

export const REACTION_TYPES = {
  LIKE: 'like',
  LOVE: 'love',
  CELEBRATE: 'celebrate',
  SUPPORT: 'support',
  INSIGHTFUL: 'insightful'
} as const

export const NOTIFICATION_TYPES = {
  EVENT: 'event',
  MATCH: 'match',
  MESSAGE: 'message',
  BOOKING: 'booking',
  ACHIEVEMENT: 'achievement',
  CHALLENGE: 'challenge',
  SYSTEM: 'system'
} as const

export const FEED_FILTERS = {
  ALL: 'all',
  SPHERES: 'spheres',
  FOLLOWING: 'following'
} as const

export const LEADERBOARD_PERIODS = {
  WEEK: 'week',
  MONTH: 'month',
  ALL_TIME: 'alltime'
} as const

export const SORT_OPTIONS = {
  DISTANCE: 'distance',
  ENERGY: 'energy',
  NAME: 'name',
  DATE: 'date',
  RATING: 'rating',
  PRICE: 'price'
} as const

export const USER_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
} as const

export const APP_NAME = 'StyleSphere'
export const APP_TAGLINE = 'Znajdź swoją sferę'
export const APP_DESCRIPTION = 'Platforma łącząca ludzi o wspólnych pasjach i stylach życia'

export const CONTACT = {
  EMAIL: 'kontakt@stylesphere.pl',
  SUPPORT_EMAIL: 'pomoc@stylesphere.pl'
} as const

export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com/stylesphere',
  INSTAGRAM: 'https://instagram.com/stylesphere',
  TWITTER: 'https://twitter.com/stylesphere'
} as const

export const STORAGE_KEYS = {
  THEME: 'theme-preference',
  LANGUAGE: 'language-preference',
  ONBOARDING_COMPLETED: 'onboarding-completed',
  LAST_VISIT: 'last-visit-date'
} as const
