export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const isValidDate = (date: string): boolean => {
  const d = new Date(date)
  return d instanceof Date && !isNaN(d.getTime())
}

export const isFutureDate = (date: string | Date): boolean => {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  d.setHours(0, 0, 0, 0)
  return d >= now
}

export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^(\+48)?[\s-]?[\d]{3}[\s-]?[\d]{3}[\s-]?[\d]{3}$/
  return phoneRegex.test(phone)
}

export const isValidPostalCode = (code: string): boolean => {
  const postalCodeRegex = /^\d{2}-\d{3}$/
  return postalCodeRegex.test(code)
}

export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '')
    .trim()
}

export const isWithinRange = (value: number, min: number, max: number): boolean => {
  return value >= min && value <= max
}

export const hasMinLength = (text: string, minLength: number): boolean => {
  return text.trim().length >= minLength
}

export const hasMaxLength = (text: string, maxLength: number): boolean => {
  return text.trim().length <= maxLength
}

export const containsOnlyLetters = (text: string): boolean => {
  const lettersRegex = /^[a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s]+$/
  return lettersRegex.test(text)
}

export const containsOnlyNumbers = (text: string): boolean => {
  const numbersRegex = /^\d+$/
  return numbersRegex.test(text)
}

export const validateProfileData = (data: {
  name: string
  location: string
  level: string
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (!data.name?.trim()) {
    errors.push('Imię i nazwisko jest wymagane')
  } else if (!hasMinLength(data.name, 3)) {
    errors.push('Imię i nazwisko musi mieć minimum 3 znaki')
  } else if (!hasMaxLength(data.name, 100)) {
    errors.push('Imię i nazwisko może mieć maksymalnie 100 znaków')
  }

  if (!data.location?.trim()) {
    errors.push('Lokalizacja jest wymagana')
  } else if (!hasMinLength(data.location, 3)) {
    errors.push('Lokalizacja musi mieć minimum 3 znaki')
  } else if (!hasMaxLength(data.location, 100)) {
    errors.push('Lokalizacja może mieć maksymalnie 100 znaków')
  }

  if (!['beginner', 'intermediate', 'advanced'].includes(data.level)) {
    errors.push('Nieprawidłowy poziom zaawansowania')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateEventData = (data: {
  title: string
  location: string
  date: string
  time: string
  maxAttendees: string
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (!data.title?.trim()) {
    errors.push('Tytuł wydarzenia jest wymagany')
  } else if (!hasMinLength(data.title, 5)) {
    errors.push('Tytuł musi mieć minimum 5 znaków')
  } else if (!hasMaxLength(data.title, 200)) {
    errors.push('Tytuł może mieć maksymalnie 200 znaków')
  }

  if (!data.location?.trim()) {
    errors.push('Lokalizacja jest wymagana')
  } else if (!hasMinLength(data.location, 3)) {
    errors.push('Lokalizacja musi mieć minimum 3 znaki')
  }

  if (!data.date) {
    errors.push('Data wydarzenia jest wymagana')
  } else if (!isFutureDate(data.date)) {
    errors.push('Data wydarzenia nie może być w przeszłości')
  }

  if (!data.time) {
    errors.push('Godzina wydarzenia jest wymagana')
  }

  const maxAttendees = parseInt(data.maxAttendees)
  if (isNaN(maxAttendees)) {
    errors.push('Liczba uczestników musi być liczbą')
  } else if (!isWithinRange(maxAttendees, 2, 100)) {
    errors.push('Liczba uczestników musi być między 2 a 100')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validatePostContent = (content: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (!content?.trim()) {
    errors.push('Treść posta nie może być pusta')
  } else if (!hasMinLength(content, 3)) {
    errors.push('Post musi mieć minimum 3 znaki')
  } else if (!hasMaxLength(content, 5000)) {
    errors.push('Post może mieć maksymalnie 5000 znaków')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export const validateCommentContent = (content: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (!content?.trim()) {
    errors.push('Komentarz nie może być pusty')
  } else if (!hasMinLength(content, 2)) {
    errors.push('Komentarz musi mieć minimum 2 znaki')
  } else if (!hasMaxLength(content, 1000)) {
    errors.push('Komentarz może mieć maksymalnie 1000 znaków')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}
