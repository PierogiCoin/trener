import { supabase, isSupabaseConfigured } from './supabaseClient'
import type { UserProfile } from '@/types'

export class SupabaseService {
  async signUp(email: string, password: string, name: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (authError) throw authError

    if (authData.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: authData.user.id,
          name,
          email,
          energy: 25,
          points: 0,
          level: 'intermediate'
        })

      if (profileError) throw profileError
    }

    return authData
  }

  async signIn(email: string, password: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    return data
  }

  async signOut() {
    if (!supabase) throw new Error('Supabase not configured')

    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async getCurrentUser() {
    if (!supabase) return null

    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return null

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    return profile
  }

  async updateProfile(userId: string, updates: Partial<UserProfile>) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  }

  async getUserSpheres(userId: string) {
    if (!supabase) return []

    const { data, error } = await supabase
      .from('user_spheres')
      .select('sphere_id')
      .eq('user_id', userId)

    if (error) throw error
    return data.map(s => s.sphere_id)
  }

  async addUserSphere(userId: string, sphereId: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { error } = await supabase
      .from('user_spheres')
      .insert({ user_id: userId, sphere_id: sphereId })

    if (error) throw error
  }

  async removeUserSphere(userId: string, sphereId: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { error } = await supabase
      .from('user_spheres')
      .delete()
      .eq('user_id', userId)
      .eq('sphere_id', sphereId)

    if (error) throw error
  }

  async createEvent(event: {
    creator_id: string
    sphere_id: string
    title: string
    description?: string
    location: string
    event_date: string
    event_time: string
    max_attendees: number
  }) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('events')
      .insert(event)
      .select()
      .single()

    if (error) throw error
    return data
  }

  async getEvents(sphereId?: string) {
    if (!supabase) return []

    let query = supabase
      .from('events')
      .select('*')
      .eq('status', 'scheduled')
      .gte('event_date', new Date().toISOString().split('T')[0])

    if (sphereId) {
      query = query.eq('sphere_id', sphereId)
    }

    const { data, error } = await query.order('event_date', { ascending: true })

    if (error) throw error
    return data
  }

  async joinEvent(eventId: string, userId: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { error } = await supabase
      .from('event_attendees')
      .insert({ event_id: eventId, user_id: userId })

    if (error) throw error

    const { error: updateError } = await supabase.rpc('increment_event_attendees', {
      event_id: eventId
    })

    if (updateError) console.error('Failed to increment attendees:', updateError)
  }

  async createPost(post: {
    author_id: string
    sphere_id?: string
    content: string
    image_url?: string
  }) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('posts')
      .insert(post)
      .select('*, profiles!posts_author_id_fkey(name, avatar_url)')
      .single()

    if (error) throw error
    return data
  }

  async getPosts(sphereId?: string, limit = 50) {
    if (!supabase) return []

    let query = supabase
      .from('posts')
      .select(`
        *,
        profiles!posts_author_id_fkey(name, avatar_url, location),
        post_reactions(id, reaction_type, user_id, profiles!post_reactions_user_id_fkey(name)),
        comments(id, content, created_at, author_id, likes, profiles!comments_author_id_fkey(name))
      `)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (sphereId) {
      query = query.eq('sphere_id', sphereId)
    }

    const { data, error } = await query

    if (error) throw error
    return data
  }

  async addReaction(postId: string, userId: string, reactionType: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data: existing } = await supabase
      .from('post_reactions')
      .select('*')
      .eq('post_id', postId)
      .eq('user_id', userId)
      .single()

    if (existing) {
      const { error } = await supabase
        .from('post_reactions')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', userId)

      if (error) throw error
      return null
    }

    const { data, error } = await supabase
      .from('post_reactions')
      .insert({
        post_id: postId,
        user_id: userId,
        reaction_type: reactionType
      })
      .select()
      .single()

    if (error) throw error
    return data
  }

  async addComment(postId: string, authorId: string, content: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { data, error } = await supabase
      .from('comments')
      .insert({
        post_id: postId,
        author_id: authorId,
        content
      })
      .select('*, profiles!comments_author_id_fkey(name, avatar_url)')
      .single()

    if (error) throw error
    return data
  }

  async getNotifications(userId: string) {
    if (!supabase) return []

    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) throw error
    return data
  }

  async markNotificationAsRead(notificationId: string) {
    if (!supabase) throw new Error('Supabase not configured')

    const { error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId)

    if (error) throw error
  }

  onAuthStateChange(callback: (user: any) => void) {
    if (!supabase) return () => {}

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user || null)
    })

    return () => subscription.unsubscribe()
  }

  subscribeToPostsInSphere(sphereId: string, callback: (payload: any) => void) {
    if (!supabase) return () => {}

    const subscription = supabase
      .channel(`posts-${sphereId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'posts',
          filter: `sphere_id=eq.${sphereId}`
        },
        callback
      )
      .subscribe()

    return () => subscription.unsubscribe()
  }
}

export const supabaseService = new SupabaseService()
export { isSupabaseConfigured }
