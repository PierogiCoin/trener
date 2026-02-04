import { useState } from 'react'

export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: any) => boolean
  message?: string
}

export interface ValidationRules {
  [key: string]: ValidationRule
}

export interface ValidationErrors {
  [key: string]: string
}

export const useFormValidation = () => {
  const [errors, setErrors] = useState<ValidationErrors>({})

  const validate = (
    values: Record<string, any>,
    rules: ValidationRules
  ): boolean => {
    const newErrors: ValidationErrors = {}

    Object.keys(rules).forEach((fieldName) => {
      const rule = rules[fieldName]
      const value = values[fieldName]

      if (rule.required && (!value || (typeof value === 'string' && !value.trim()))) {
        newErrors[fieldName] = rule.message || 'To pole jest wymagane'
        return
      }

      if (typeof value === 'string' && value.trim()) {
        if (rule.minLength && value.trim().length < rule.minLength) {
          newErrors[fieldName] = rule.message || `Minimalna długość to ${rule.minLength} znaków`
          return
        }

        if (rule.maxLength && value.trim().length > rule.maxLength) {
          newErrors[fieldName] = rule.message || `Maksymalna długość to ${rule.maxLength} znaków`
          return
        }

        if (rule.pattern && !rule.pattern.test(value)) {
          newErrors[fieldName] = rule.message || 'Nieprawidłowy format'
          return
        }
      }

      if (rule.custom && !rule.custom(value)) {
        newErrors[fieldName] = rule.message || 'Nieprawidłowa wartość'
        return
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const clearErrors = () => {
    setErrors({})
  }

  const clearError = (fieldName: string) => {
    setErrors((prev) => {
      const newErrors = { ...prev }
      delete newErrors[fieldName]
      return newErrors
    })
  }

  return {
    errors,
    validate,
    clearErrors,
    clearError
  }
}
