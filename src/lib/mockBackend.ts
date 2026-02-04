import { UserProfile, Event, Post, Trainer, Message, Conversation, Purchase, TrainerStream, Booking } from '@/types'

interface Database {
  users: Map<string, UserProfile & { email: string; password: string; isTrainer?: boolean }>
  posts: Post[]
  events: Event[]
  messages: Message[]
  trainers: Trainer[]
  purchases: Purchase[]
  streams: TrainerStream[]
  bookings: Booking[]
  sessions: Map<string, string>
}

const db: Database = {
  users: new Map(),
  posts: [],
  events: [],
  messages: [],
  trainers: [],
  purchases: [],
  streams: [],
  bookings: [],
  sessions: new Map()
}

let currentUserId: string | null = null

export const mockBackend = {
  getCurrentUserId: () => currentUserId,
  
  setCurrentUserId: (userId: string | null) => {
    currentUserId = userId
  },

  auth: {
    register: async (data: {
      name: string
      email: string
      password: string
      location: string
      level: 'beginner' | 'intermediate' | 'advanced'
      accountType?: 'user' | 'trainer'
    }) => {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      for (const [, user] of db.users) {
        if (user.email === data.email) {
          return { success: false, error: 'Email już istnieje' }
        }
      }

      const userId = `user-${Date.now()}`
      const user: UserProfile & { email: string; password: string; isTrainer?: boolean } = {
        name: data.name,
        email: data.email,
        password: data.password,
        location: data.location,
        level: data.level,
        spheres: [],
        energy: 25,
        badges: ['early_adopter'],
        isTrainer: data.accountType === 'trainer'
      }

      db.users.set(userId, user)
      const token = `token-${userId}-${Date.now()}`
      db.sessions.set(token, userId)
      currentUserId = userId

      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_id', userId)

      const { password, email, ...userProfile } = user
      return { success: true, user: userProfile, token }
    },

    login: async (email: string, password: string) => {
      await new Promise(resolve => setTimeout(resolve, 500))

      for (const [userId, user] of db.users) {
        if (user.email === email && user.password === password) {
          const token = `token-${userId}-${Date.now()}`
          db.sessions.set(token, userId)
          currentUserId = userId

          localStorage.setItem('auth_token', token)
          localStorage.setItem('user_id', userId)

          const { password: _, email: __, ...userProfile } = user
          return { success: true, user: userProfile, token }
        }
      }

      return { success: false, error: 'Nieprawidłowy email lub hasło' }
    },

    logout: async () => {
      await new Promise(resolve => setTimeout(resolve, 200))
      
      const token = localStorage.getItem('auth_token')
      if (token) {
        db.sessions.delete(token)
      }
      
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_id')
      currentUserId = null
      
      return { success: true }
    },

    getCurrentUser: async () => {
      const token = localStorage.getItem('auth_token')
      if (!token) return null

      const userId = db.sessions.get(token)
      if (!userId) return null

      const user = db.users.get(userId)
      if (!user) return null

      const { password, email, ...userProfile } = user
      return userProfile
    }
  },

  posts: {
    create: async (content: string, sphereId?: string, imageUrl?: string) => {
      await new Promise(resolve => setTimeout(resolve, 300))

      if (!currentUserId) return null

      const user = db.users.get(currentUserId)
      if (!user) return null

      const post: Post = {
        id: `post-${Date.now()}`,
        authorId: currentUserId,
        authorName: user.name,
        authorLocation: user.location,
        authorSphere: sphereId,
        content,
        imageUrl,
        timestamp: new Date().toISOString(),
        reactions: [],
        comments: [],
        sphereId
      }

      db.posts.unshift(post)
      return post
    },

    getAll: async (filter?: 'all' | 'spheres' | 'following') => {
      await new Promise(resolve => setTimeout(resolve, 200))
      return db.posts
    },

    addReaction: async (postId: string, type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful') => {
      await new Promise(resolve => setTimeout(resolve, 150))

      if (!currentUserId) return false

      const user = db.users.get(currentUserId)
      if (!user) return false

      const post = db.posts.find(p => p.id === postId)
      if (!post) return false

      const existingIndex = post.reactions.findIndex(r => r.userId === currentUserId)
      
      if (existingIndex >= 0) {
        if (post.reactions[existingIndex].type === type) {
          post.reactions.splice(existingIndex, 1)
        } else {
          post.reactions[existingIndex] = {
            userId: currentUserId,
            userName: user.name,
            type
          }
        }
      } else {
        post.reactions.push({
          userId: currentUserId,
          userName: user.name,
          type
        })
      }

      return true
    },

    addComment: async (postId: string, text: string) => {
      await new Promise(resolve => setTimeout(resolve, 150))

      if (!currentUserId) return false

      const user = db.users.get(currentUserId)
      if (!user) return false

      const post = db.posts.find(p => p.id === postId)
      if (!post) return false

      post.comments.push({
        id: `comment-${Date.now()}`,
        userId: currentUserId,
        userName: user.name,
        text,
        timestamp: 'Teraz',
        likes: 0
      })

      return true
    }
  },

  events: {
    create: async (data: {
      title: string
      location: string
      date: string
      time: string
      maxAttendees: number
      sphereId: string
    }) => {
      await new Promise(resolve => setTimeout(resolve, 300))

      const event: Event = {
        id: `event-${Date.now()}`,
        sphereId: data.sphereId,
        title: data.title,
        location: data.location,
        date: new Date(data.date).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }),
        time: data.time,
        attendees: 1,
        maxAttendees: data.maxAttendees
      }

      db.events.push(event)
      return event
    },

    getAll: async (sphereId?: string) => {
      await new Promise(resolve => setTimeout(resolve, 200))
      if (sphereId) {
        return db.events.filter(e => e.sphereId === sphereId)
      }
      return db.events
    },

    join: async (eventId: string) => {
      await new Promise(resolve => setTimeout(resolve, 200))

      const event = db.events.find(e => e.id === eventId)
      if (!event) return false

      if (event.attendees < event.maxAttendees) {
        event.attendees++
        return true
      }

      return false
    }
  },

  messages: {
    send: async (recipientId: string, text: string) => {
      await new Promise(resolve => setTimeout(resolve, 250))

      if (!currentUserId) {
        return { success: false, error: 'Nie jesteś zalogowany' }
      }

      const user = db.users.get(currentUserId)
      if (!user) {
        return { success: false, error: 'Użytkownik nie znaleziony' }
      }

      const message: Message = {
        id: `msg-${Date.now()}`,
        senderId: currentUserId,
        text,
        timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
      }

      db.messages.push(message)
      return { success: true, message }
    },

    getConversations: async () => {
      await new Promise(resolve => setTimeout(resolve, 200))
      return []
    },

    getConversation: async (userId: string) => {
      await new Promise(resolve => setTimeout(resolve, 200))
      return db.messages.filter(m => 
        (m.senderId === currentUserId && m.senderId === userId) ||
        (m.senderId === userId && m.senderId === currentUserId)
      )
    }
  },

  trainers: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 200))
      return db.trainers
    },

    bookSession: async (data: {
      trainerId: string
      date: string
      time: string
      duration: number
      notes: string
    }) => {
      await new Promise(resolve => setTimeout(resolve, 300))

      if (!currentUserId) return null

      const booking: Booking = {
        id: `booking-${Date.now()}`,
        sessionId: `session-${Date.now()}`,
        userId: currentUserId,
        status: 'pending',
        bookedAt: new Date().toISOString()
      }

      db.bookings.push(booking)
      return booking
    }
  },

  marketplace: {
    purchaseProduct: async (productId: string) => {
      await new Promise(resolve => setTimeout(resolve, 400))

      if (!currentUserId) return null

      const purchase: Purchase = {
        id: `purchase-${Date.now()}`,
        userId: currentUserId,
        productId,
        type: 'digital_product',
        amount: 99,
        currency: 'PLN',
        status: 'completed',
        purchasedAt: new Date().toISOString(),
        accessGrantedAt: new Date().toISOString()
      }

      db.purchases.push(purchase)
      return purchase
    },

    purchaseStream: async (streamId: string) => {
      await new Promise(resolve => setTimeout(resolve, 400))

      if (!currentUserId) return null

      const purchase: Purchase = {
        id: `purchase-${Date.now()}`,
        userId: currentUserId,
        streamId,
        type: 'live_stream',
        amount: 29,
        currency: 'PLN',
        status: 'completed',
        purchasedAt: new Date().toISOString(),
        accessGrantedAt: new Date().toISOString()
      }

      db.purchases.push(purchase)
      return purchase
    },

    getPurchases: async () => {
      await new Promise(resolve => setTimeout(resolve, 200))
      if (!currentUserId) return []
      return db.purchases.filter(p => p.userId === currentUserId)
    }
  },

  streams: {
    start: async (data: any) => {
      await new Promise(resolve => setTimeout(resolve, 300))

      if (!currentUserId) return null

      const user = db.users.get(currentUserId)
      if (!user) return null

      const stream: TrainerStream = {
        id: `stream-${Date.now()}`,
        trainerId: currentUserId,
        trainerName: user.name,
        title: data.title,
        description: data.description,
        type: data.type,
        level: data.level,
        price: data.price,
        maxParticipants: data.maxParticipants,
        currentParticipants: 0,
        duration: data.duration,
        isLive: true,
        startedAt: new Date().toISOString(),
        participants: [],
        chatMessages: [],
        chatEnabled: data.chatEnabled,
        recordingEnabled: data.recordingEnabled,
        viewCount: 0,
        peakViewers: 0,
        status: 'live'
      }

      db.streams.push(stream)
      return stream
    },

    join: async (streamId: string) => {
      await new Promise(resolve => setTimeout(resolve, 200))

      const stream = db.streams.find(s => s.id === streamId)
      if (!stream) return false

      stream.currentParticipants++
      return true
    },

    end: async (streamId: string) => {
      await new Promise(resolve => setTimeout(resolve, 200))

      const stream = db.streams.find(s => s.id === streamId)
      if (!stream) return false

      stream.isLive = false
      stream.endedAt = new Date().toISOString()
      stream.status = 'ended'
      return true
    },

    getActive: async () => {
      await new Promise(resolve => setTimeout(resolve, 200))
      return db.streams.filter(s => s.isLive)
    }
  }
}
