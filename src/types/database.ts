export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          email: string | null
          location: string | null
          bio: string | null
          level: 'beginner' | 'intermediate' | 'advanced'
          energy: number
          points: number
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          email?: string | null
          location?: string | null
          bio?: string | null
          level?: 'beginner' | 'intermediate' | 'advanced'
          energy?: number
          points?: number
          avatar_url?: string | null
        }
        Update: {
          name?: string
          email?: string | null
          location?: string | null
          bio?: string | null
          level?: 'beginner' | 'intermediate' | 'advanced'
          energy?: number
          points?: number
          avatar_url?: string | null
        }
      }
      user_badges: {
        Row: {
          id: string
          user_id: string
          badge_code: string
          unlocked_at: string
        }
        Insert: {
          user_id: string
          badge_code: string
        }
        Update: {
          badge_code?: string
        }
      }
      user_spheres: {
        Row: {
          id: string
          user_id: string
          sphere_id: string
          joined_at: string
        }
        Insert: {
          user_id: string
          sphere_id: string
        }
        Update: {
          sphere_id?: string
        }
      }
      posts: {
        Row: {
          id: string
          author_id: string
          content: string
          sphere_id: string | null
          image_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          author_id: string
          content: string
          sphere_id?: string | null
          image_url?: string | null
        }
        Update: {
          content?: string
          sphere_id?: string | null
          image_url?: string | null
        }
      }
      post_reactions: {
        Row: {
          id: string
          post_id: string
          user_id: string
          reaction_type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful'
          created_at: string
        }
        Insert: {
          post_id: string
          user_id: string
          reaction_type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful'
        }
        Update: {
          reaction_type?: 'like' | 'love' | 'celebrate' | 'support' | 'insightful'
        }
      }
      post_comments: {
        Row: {
          id: string
          post_id: string
          user_id: string
          text: string
          likes: number
          created_at: string
        }
        Insert: {
          post_id: string
          user_id: string
          text: string
        }
        Update: {
          text?: string
          likes?: number
        }
      }
      events: {
        Row: {
          id: string
          organizer_id: string
          sphere_id: string
          title: string
          description: string | null
          location: string
          event_date: string
          event_time: string
          max_attendees: number | null
          current_attendees: number
          created_at: string
          updated_at: string
        }
        Insert: {
          organizer_id: string
          sphere_id: string
          title: string
          description?: string | null
          location: string
          event_date: string
          event_time: string
          max_attendees?: number | null
        }
        Update: {
          title?: string
          description?: string | null
          location?: string
          event_date?: string
          event_time?: string
          max_attendees?: number | null
        }
      }
      event_participants: {
        Row: {
          id: string
          event_id: string
          user_id: string
          joined_at: string
        }
        Insert: {
          event_id: string
          user_id: string
        }
        Update: {}
      }
      user_follows: {
        Row: {
          id: string
          follower_id: string
          following_id: string
          created_at: string
        }
        Insert: {
          follower_id: string
          following_id: string
        }
        Update: {}
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          notification_type: string
          title: string
          description: string | null
          link: string | null
          read: boolean
          created_at: string
        }
        Insert: {
          user_id: string
          notification_type: string
          title: string
          description?: string | null
          link?: string | null
        }
        Update: {
          read?: boolean
        }
      }
      privacy_settings: {
        Row: {
          id: string
          user_id: string
          profile_visibility: 'public' | 'friends' | 'private'
          show_location: boolean
          show_activity: boolean
          show_email: boolean
          allow_messages: 'everyone' | 'friends' | 'nobody'
          email_notifications: boolean
          push_notifications: boolean
          activity_notifications: boolean
          event_reminders: boolean
          weekly_digest: boolean
          updated_at: string
        }
        Insert: {
          user_id: string
          profile_visibility?: 'public' | 'friends' | 'private'
          show_location?: boolean
          show_activity?: boolean
          show_email?: boolean
          allow_messages?: 'everyone' | 'friends' | 'nobody'
          email_notifications?: boolean
          push_notifications?: boolean
          activity_notifications?: boolean
          event_reminders?: boolean
          weekly_digest?: boolean
        }
        Update: {
          profile_visibility?: 'public' | 'friends' | 'private'
          show_location?: boolean
          show_activity?: boolean
          show_email?: boolean
          allow_messages?: 'everyone' | 'friends' | 'nobody'
          email_notifications?: boolean
          push_notifications?: boolean
          activity_notifications?: boolean
          event_reminders?: boolean
          weekly_digest?: boolean
        }
      }
      weekly_stats: {
        Row: {
          id: string
          user_id: string
          week_start: string
          posts: number
          comments: number
          reactions: number
          events_joined: number
          created_at: string
        }
        Insert: {
          user_id: string
          week_start: string
          posts?: number
          comments?: number
          reactions?: number
          events_joined?: number
        }
        Update: {
          posts?: number
          comments?: number
          reactions?: number
          events_joined?: number
        }
      }
      activity_streaks: {
        Row: {
          id: string
          user_id: string
          current_streak: number
          longest_streak: number
          total_active_days: number
          last_activity_date: string | null
          updated_at: string
        }
        Insert: {
          user_id: string
        }
        Update: {
          current_streak?: number
          longest_streak?: number
          total_active_days?: number
          last_activity_date?: string | null
        }
      }
      trainers: {
        Row: {
          id: string
          user_id: string
          specializations: string[]
          experience_years: number | null
          rating: number
          review_count: number
          hourly_rate: number | null
          bio: string | null
          certifications: string[]
          verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          specializations?: string[]
          experience_years?: number | null
          hourly_rate?: number | null
          bio?: string | null
          certifications?: string[]
        }
        Update: {
          specializations?: string[]
          experience_years?: number | null
          hourly_rate?: number | null
          bio?: string | null
          certifications?: string[]
          verified?: boolean
        }
      }
      training_sessions: {
        Row: {
          id: string
          trainer_id: string
          title: string
          description: string | null
          session_type: 'individual' | 'group'
          session_date: string
          session_time: string
          duration: number
          location: string
          price: number
          max_participants: number | null
          current_participants: number
          level: 'beginner' | 'intermediate' | 'advanced' | 'all'
          is_live: boolean
          live_session_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          trainer_id: string
          title: string
          description?: string | null
          session_type?: 'individual' | 'group'
          session_date: string
          session_time: string
          duration: number
          location: string
          price: number
          max_participants?: number | null
          level?: 'beginner' | 'intermediate' | 'advanced' | 'all'
        }
        Update: {
          title?: string
          description?: string | null
          session_date?: string
          session_time?: string
          duration?: number
          location?: string
          price?: number
          max_participants?: number | null
          level?: 'beginner' | 'intermediate' | 'advanced' | 'all'
          is_live?: boolean
          live_session_id?: string | null
        }
      }
      session_bookings: {
        Row: {
          id: string
          session_id: string
          user_id: string
          status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
          booked_at: string
          notes: string | null
        }
        Insert: {
          session_id: string
          user_id: string
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed'
          notes?: string | null
        }
        Update: {
          status?: 'pending' | 'confirmed' | 'cancelled' | 'completed'
          notes?: string | null
        }
      }
      personal_goals: {
        Row: {
          id: string
          user_id: string
          category: string
          title: string
          description: string | null
          target: number
          current_progress: number
          reward: string | null
          created_at: string
          completed_at: string | null
        }
        Insert: {
          user_id: string
          category: string
          title: string
          description?: string | null
          target: number
          reward?: string | null
        }
        Update: {
          current_progress?: number
          completed_at?: string | null
        }
      }
      user_achievements: {
        Row: {
          id: string
          user_id: string
          achievement_id: string
          unlocked_at: string
        }
        Insert: {
          user_id: string
          achievement_id: string
        }
        Update: {}
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
