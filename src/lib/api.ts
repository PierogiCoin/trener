import { UserProfile, Event, Trainer, TrainingSession, Booking, Post, Purchase, TrainerStream, Message, Conversation } from '@/types'

const API_BASE_URL = '/api'

interface AuthResponse {
  success: boolean
  user?: UserProfile
  token?: string
  error?: string
}

interface MessageResponse {
  success: boolean
  message?: Message
  error?: string
}

export const api = {
  auth: {
    async register(data: {
      name: string
      email: string
      password: string
      location: string
      level: 'beginner' | 'intermediate' | 'advanced'
    }): Promise<AuthResponse> {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        })
        return await response.json()
      } catch (error) {
        return { success: false, error: 'Błąd połączenia z serwerem' }
      }
    },

    async login(email: string, password: string): Promise<AuthResponse> {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        })
        return await response.json()
      } catch (error) {
        return { success: false, error: 'Błąd połączenia z serwerem' }
      }
    },

    async logout(): Promise<{ success: boolean }> {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST'
        })
        return await response.json()
      } catch (error) {
        return { success: false }
      }
    },

    async getCurrentUser(): Promise<UserProfile | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/me`)
        if (!response.ok) return null
        const data = await response.json()
        return data.user
      } catch (error) {
        return null
      }
    }
  },

  posts: {
    async create(content: string, sphereId?: string, imageUrl?: string): Promise<Post | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content, sphereId, imageUrl })
        })
        const data = await response.json()
        return data.post
      } catch (error) {
        return null
      }
    },

    async getAll(filter?: 'all' | 'spheres' | 'following'): Promise<Post[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/posts?filter=${filter || 'all'}`)
        const data = await response.json()
        return data.posts || []
      } catch (error) {
        return []
      }
    },

    async addReaction(postId: string, type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful'): Promise<boolean> {
      try {
        const response = await fetch(`${API_BASE_URL}/posts/${postId}/reactions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type })
        })
        return response.ok
      } catch (error) {
        return false
      }
    },

    async addComment(postId: string, text: string): Promise<boolean> {
      try {
        const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text })
        })
        return response.ok
      } catch (error) {
        return false
      }
    }
  },

  events: {
    async create(data: {
      title: string
      location: string
      date: string
      time: string
      maxAttendees: number
      sphereId: string
    }): Promise<Event | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/events`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        })
        const result = await response.json()
        return result.event
      } catch (error) {
        return null
      }
    },

    async getAll(sphereId?: string): Promise<Event[]> {
      try {
        const url = sphereId 
          ? `${API_BASE_URL}/events?sphereId=${sphereId}`
          : `${API_BASE_URL}/events`
        const response = await fetch(url)
        const data = await response.json()
        return data.events || []
      } catch (error) {
        return []
      }
    },

    async join(eventId: string): Promise<boolean> {
      try {
        const response = await fetch(`${API_BASE_URL}/events/${eventId}/join`, {
          method: 'POST'
        })
        return response.ok
      } catch (error) {
        return false
      }
    }
  },

  messages: {
    async send(recipientId: string, text: string): Promise<MessageResponse> {
      try {
        const response = await fetch(`${API_BASE_URL}/messages`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ recipientId, text })
        })
        return await response.json()
      } catch (error) {
        return { success: false, error: 'Błąd wysyłania wiadomości' }
      }
    },

    async getConversations(): Promise<Conversation[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/messages/conversations`)
        const data = await response.json()
        return data.conversations || []
      } catch (error) {
        return []
      }
    },

    async getConversation(userId: string): Promise<Message[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/messages/${userId}`)
        const data = await response.json()
        return data.messages || []
      } catch (error) {
        return []
      }
    }
  },

  trainers: {
    async getAll(): Promise<Trainer[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/trainers`)
        const data = await response.json()
        return data.trainers || []
      } catch (error) {
        return []
      }
    },

    async bookSession(data: {
      trainerId: string
      date: string
      time: string
      duration: number
      notes: string
    }): Promise<Booking | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/trainers/book`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        })
        const result = await response.json()
        return result.booking
      } catch (error) {
        return null
      }
    }
  },

  marketplace: {
    async purchaseProduct(productId: string): Promise<Purchase | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/marketplace/products/${productId}/purchase`, {
          method: 'POST'
        })
        const data = await response.json()
        return data.purchase
      } catch (error) {
        return null
      }
    },

    async purchaseStream(streamId: string): Promise<Purchase | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/marketplace/streams/${streamId}/purchase`, {
          method: 'POST'
        })
        const data = await response.json()
        return data.purchase
      } catch (error) {
        return null
      }
    },

    async getPurchases(): Promise<Purchase[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/marketplace/purchases`)
        const data = await response.json()
        return data.purchases || []
      } catch (error) {
        return []
      }
    }
  },

  streams: {
    async start(data: {
      title: string
      description: string
      type: 'group' | 'private'
      level: 'beginner' | 'intermediate' | 'advanced' | 'all'
      price: number
      maxParticipants?: number
      duration: number
      chatEnabled: boolean
      recordingEnabled: boolean
    }): Promise<TrainerStream | null> {
      try {
        const response = await fetch(`${API_BASE_URL}/streams/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        })
        const result = await response.json()
        return result.stream
      } catch (error) {
        return null
      }
    },

    async join(streamId: string): Promise<boolean> {
      try {
        const response = await fetch(`${API_BASE_URL}/streams/${streamId}/join`, {
          method: 'POST'
        })
        return response.ok
      } catch (error) {
        return false
      }
    },

    async end(streamId: string): Promise<boolean> {
      try {
        const response = await fetch(`${API_BASE_URL}/streams/${streamId}/end`, {
          method: 'POST'
        })
        return response.ok
      } catch (error) {
        return false
      }
    },

    async getActive(): Promise<TrainerStream[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/streams/active`)
        const data = await response.json()
        return data.streams || []
      } catch (error) {
        return []
      }
    }
  }
}
