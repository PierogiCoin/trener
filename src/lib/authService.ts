import { supabase } from './supabase'

export const authService = {
  async signUp(email: string, password: string, name: string) {
    if (!supabase) {
      throw new Error('Supabase nie jest skonfigurowany. Aby używać autentykacji, skonfiguruj Supabase.')
    }
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    })

    if (error) throw error
    return data
  },

  async signIn(email: string, password: string) {
    if (!supabase) {
      throw new Error('Supabase nie jest skonfigurowany. Aby używać autentykacji, skonfiguruj Supabase.')
    }
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    return data
  },

  async signOut() {
    if (!supabase) {
      throw new Error('Supabase nie jest skonfigurowany.')
    }
    
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  async getCurrentUser() {
    if (!supabase) {
      return null
    }
    
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) return null

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('Error fetching profile:', error)
      return null
    }

    return profile
  },

  async updateProfile(userId: string, updates: any) {
    if (!supabase) {
      throw new Error('Supabase nie jest skonfigurowany.')
    }
    
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  onAuthStateChange(callback: (event: string, session: any) => void) {
    if (!supabase) {
      return { data: { subscription: { unsubscribe: () => {} } } }
    }
    
    return supabase.auth.onAuthStateChange(callback)
  },
}
