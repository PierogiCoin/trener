export const storage = {
  get: <T>(key: string, defaultValue?: T): T | undefined => {
    try {
      const item = localStorage.getItem(key)
      if (!item) return defaultValue
      return JSON.parse(item) as T
    } catch (error) {
      console.error(`Error reading from localStorage key "${key}":`, error)
      return defaultValue
    }
  },

  set: <T>(key: string, value: T): boolean => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error writing to localStorage key "${key}":`, error)
      return false
    }
  },

  remove: (key: string): boolean => {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
      return false
    }
  },

  clear: (): boolean => {
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.error('Error clearing localStorage:', error)
      return false
    }
  },

  has: (key: string): boolean => {
    return localStorage.getItem(key) !== null
  },

  keys: (): string[] => {
    try {
      return Object.keys(localStorage)
    } catch (error) {
      console.error('Error getting localStorage keys:', error)
      return []
    }
  }
}

export const sessionStorage = {
  get: <T>(key: string, defaultValue?: T): T | undefined => {
    try {
      const item = window.sessionStorage.getItem(key)
      if (!item) return defaultValue
      return JSON.parse(item) as T
    } catch (error) {
      console.error(`Error reading from sessionStorage key "${key}":`, error)
      return defaultValue
    }
  },

  set: <T>(key: string, value: T): boolean => {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error writing to sessionStorage key "${key}":`, error)
      return false
    }
  },

  remove: (key: string): boolean => {
    try {
      window.sessionStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing sessionStorage key "${key}":`, error)
      return false
    }
  },

  clear: (): boolean => {
    try {
      window.sessionStorage.clear()
      return true
    } catch (error) {
      console.error('Error clearing sessionStorage:', error)
      return false
    }
  },

  has: (key: string): boolean => {
    return window.sessionStorage.getItem(key) !== null
  }
}
