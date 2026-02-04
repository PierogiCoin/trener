import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { useKV } from '@github/spark/hooks'

type SupabaseTable = 
  | 'profiles'
  | 'posts'
  | 'post_reactions'
  | 'comments'
  | 'events'
  | 'event_participants'
  | 'bookings'
  | 'training_progress'
  | 'challenges'
  | 'personal_goals'
  | 'following'

interface UseSupabaseStateOptions<T> {
  table: SupabaseTable
  userId?: string
  fallbackKey?: string
  defaultValue: T
  filter?: (query: any) => any
}

export function useSupabaseState<T>(options: UseSupabaseStateOptions<T>) {
  const { table, userId, fallbackKey, defaultValue, filter } = options
  
  const [kvValue, setKvValue] = useKV<T>(fallbackKey || `${table}-${userId}`, defaultValue)
  const [data, setData] = useState<T>(kvValue || defaultValue)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const isSupabaseConfigured = Boolean(
    import.meta.env.VITE_SUPABASE_URL && 
    import.meta.env.VITE_SUPABASE_ANON_KEY
  )

  const fetchData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setData(kvValue || defaultValue)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      let query = supabase.from(table).select('*')
      
      if (filter) {
        query = filter(query)
      } else if (userId) {
        query = query.eq('user_id', userId)
      }

      const { data: fetchedData, error: fetchError } = await query

      if (fetchError) throw fetchError

      const processedData = (fetchedData as any) || defaultValue
      setData(processedData)
      
      if (fallbackKey) {
        setKvValue(processedData)
      }
    } catch (err) {
      console.error(`Error fetching from ${table}:`, err)
      setError(err as Error)
      setData(kvValue || defaultValue)
    } finally {
      setLoading(false)
    }
  }, [table, userId, filter, isSupabaseConfigured, fallbackKey])

  const updateData = useCallback(async (newValue: T | ((current: T) => T)) => {
    const resolvedValue = typeof newValue === 'function' 
      ? (newValue as (current: T) => T)(data)
      : newValue

    setData(resolvedValue)
    
    if (fallbackKey) {
      setKvValue(resolvedValue)
    }

    if (!isSupabaseConfigured || !supabase) {
      return
    }

    try {
      if (Array.isArray(resolvedValue) && resolvedValue.length > 0) {
        const itemsToUpsert = resolvedValue.map((item: any) => ({
          ...item,
          user_id: userId,
        }))

        const { error: upsertError } = await supabase
          .from(table as any)
          .upsert(itemsToUpsert as any)

        if (upsertError) throw upsertError
      }
    } catch (err) {
      console.error(`Error updating ${table}:`, err)
      setError(err as Error)
    }
  }, [data, table, userId, isSupabaseConfigured, fallbackKey])

  const deleteData = useCallback(async () => {
    setData(defaultValue)
    
    if (fallbackKey) {
      setKvValue(defaultValue)
    }

    if (!isSupabaseConfigured || !userId || !supabase) {
      return
    }

    try {
      const { error: deleteError } = await supabase
        .from(table)
        .delete()
        .eq('user_id', userId)

      if (deleteError) throw deleteError
    } catch (err) {
      console.error(`Error deleting from ${table}:`, err)
      setError(err as Error)
    }
  }, [table, userId, defaultValue, isSupabaseConfigured, fallbackKey])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    if (!isSupabaseConfigured || !table || !supabase) return

    const channel = supabase
      .channel(`${table}-changes`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: table,
          filter: userId ? `user_id=eq.${userId}` : undefined,
        },
        () => {
          fetchData()
        }
      )
      .subscribe()

    return () => {
      if (supabase) {
        supabase.removeChannel(channel)
      }
    }
  }, [table, userId, fetchData, isSupabaseConfigured])

  return {
    data,
    setData: updateData,
    deleteData,
    loading,
    error,
    isSupabaseConfigured,
  }
}

export function useSupabaseProfile(userId?: string) {
  const { data, setData, loading, error, isSupabaseConfigured } = useSupabaseState({
    table: 'profiles',
    userId,
    fallbackKey: 'user-profile',
    defaultValue: {
      name: '',
      location: '',
      spheres: [],
      level: 'intermediate' as const,
      energy: 25,
      badges: ['early_adopter'],
    },
    filter: userId ? (query) => query.eq('user_id', userId).single() : undefined,
  })

  return [data, setData, loading, error, isSupabaseConfigured] as const
}

export function useSupabasePosts(userId?: string) {
  return useSupabaseState({
    table: 'posts',
    userId,
    fallbackKey: 'social-posts',
    defaultValue: [],
  })
}

export function useSupabaseEvents(userId?: string) {
  return useSupabaseState({
    table: 'events',
    fallbackKey: 'events',
    defaultValue: [],
  })
}

export function useSupabaseBookings(userId?: string) {
  return useSupabaseState({
    table: 'bookings',
    userId,
    fallbackKey: 'trainer-bookings',
    defaultValue: [],
  })
}

export function useSupabaseChallenges(userId?: string) {
  return useSupabaseState({
    table: 'challenges',
    userId,
    fallbackKey: 'user-challenges',
    defaultValue: [],
  })
}

export function useSupabaseGoals(userId?: string) {
  return useSupabaseState({
    table: 'personal_goals',
    userId,
    fallbackKey: 'personal-goals',
    defaultValue: [],
  })
}

export function useSupabaseFollowing(userId?: string) {
  return useSupabaseState({
    table: 'following',
    userId,
    fallbackKey: 'following-users',
    defaultValue: [],
    filter: userId ? (query) => query.eq('follower_id', userId) : undefined,
  })
}
