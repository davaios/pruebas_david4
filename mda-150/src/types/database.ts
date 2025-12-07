export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = "student" | "instructor" | "institution_admin" | "admin"

export type CognitiveStyle = "visual" | "auditory" | "kinesthetic" | "reading_writing" | "mixed"

export type SkillStatus = "locked" | "available" | "in_progress" | "completed" | "mastered"

export type ExerciseType = "multiple_choice" | "coding" | "case_study" | "simulation" | "project"

export type SubscriptionStatus = "active" | "past_due" | "canceled" | "trialing"

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: UserRole
          institution_id: string | null
          cognitive_style: CognitiveStyle | null
          cognitive_profile: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: UserRole
          institution_id?: string | null
          cognitive_style?: CognitiveStyle | null
          cognitive_profile?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: UserRole
          institution_id?: string | null
          cognitive_style?: CognitiveStyle | null
          cognitive_profile?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      institutions: {
        Row: {
          id: string
          name: string
          logo_url: string | null
          domain: string | null
          subscription_tier: string
          max_students: number
          settings: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          logo_url?: string | null
          domain?: string | null
          subscription_tier?: string
          max_students?: number
          settings?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          logo_url?: string | null
          domain?: string | null
          subscription_tier?: string
          max_students?: number
          settings?: Json
          created_at?: string
          updated_at?: string
        }
      }
      learning_paths: {
        Row: {
          id: string
          title: string
          description: string
          slug: string
          thumbnail_url: string | null
          estimated_hours: number
          difficulty_level: number
          category: string
          tags: string[]
          is_published: boolean
          institution_id: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          slug: string
          thumbnail_url?: string | null
          estimated_hours?: number
          difficulty_level?: number
          category?: string
          tags?: string[]
          is_published?: boolean
          institution_id?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          slug?: string
          thumbnail_url?: string | null
          estimated_hours?: number
          difficulty_level?: number
          category?: string
          tags?: string[]
          is_published?: boolean
          institution_id?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      skills: {
        Row: {
          id: string
          learning_path_id: string
          parent_skill_id: string | null
          title: string
          description: string
          order_index: number
          estimated_hours: number
          difficulty_level: number
          prerequisites: string[]
          learning_objectives: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          learning_path_id: string
          parent_skill_id?: string | null
          title: string
          description: string
          order_index?: number
          estimated_hours?: number
          difficulty_level?: number
          prerequisites?: string[]
          learning_objectives?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          learning_path_id?: string
          parent_skill_id?: string | null
          title?: string
          description?: string
          order_index?: number
          estimated_hours?: number
          difficulty_level?: number
          prerequisites?: string[]
          learning_objectives?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      user_progress: {
        Row: {
          id: string
          user_id: string
          learning_path_id: string
          skill_id: string | null
          status: SkillStatus
          progress_percentage: number
          time_spent_minutes: number
          score: number | null
          started_at: string | null
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          learning_path_id: string
          skill_id?: string | null
          status?: SkillStatus
          progress_percentage?: number
          time_spent_minutes?: number
          score?: number | null
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          learning_path_id?: string
          skill_id?: string | null
          status?: SkillStatus
          progress_percentage?: number
          time_spent_minutes?: number
          score?: number | null
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      exercises: {
        Row: {
          id: string
          skill_id: string
          type: ExerciseType
          title: string
          description: string
          content: Json
          difficulty_level: number
          estimated_minutes: number
          points: number
          is_generated: boolean
          generation_context: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          skill_id: string
          type: ExerciseType
          title: string
          description: string
          content: Json
          difficulty_level?: number
          estimated_minutes?: number
          points?: number
          is_generated?: boolean
          generation_context?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          skill_id?: string
          type?: ExerciseType
          title?: string
          description?: string
          content?: Json
          difficulty_level?: number
          estimated_minutes?: number
          points?: number
          is_generated?: boolean
          generation_context?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      exercise_attempts: {
        Row: {
          id: string
          user_id: string
          exercise_id: string
          answer: Json
          is_correct: boolean | null
          score: number | null
          feedback: string | null
          ai_feedback: Json | null
          time_spent_seconds: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          exercise_id: string
          answer: Json
          is_correct?: boolean | null
          score?: number | null
          feedback?: string | null
          ai_feedback?: Json | null
          time_spent_seconds?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          exercise_id?: string
          answer?: Json
          is_correct?: boolean | null
          score?: number | null
          feedback?: string | null
          ai_feedback?: Json | null
          time_spent_seconds?: number
          created_at?: string
        }
      }
      assessments: {
        Row: {
          id: string
          user_id: string
          type: string
          results: Json
          cognitive_style: CognitiveStyle | null
          strengths: string[]
          areas_to_improve: string[]
          recommendations: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: string
          results: Json
          cognitive_style?: CognitiveStyle | null
          strengths?: string[]
          areas_to_improve?: string[]
          recommendations?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: string
          results?: Json
          cognitive_style?: CognitiveStyle | null
          strengths?: string[]
          areas_to_improve?: string[]
          recommendations?: Json | null
          created_at?: string
        }
      }
      certificates: {
        Row: {
          id: string
          user_id: string
          learning_path_id: string
          title: string
          description: string
          issued_at: string
          verification_hash: string | null
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          learning_path_id: string
          title: string
          description: string
          issued_at?: string
          verification_hash?: string | null
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          learning_path_id?: string
          title?: string
          description?: string
          issued_at?: string
          verification_hash?: string | null
          metadata?: Json | null
          created_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string | null
          institution_id: string | null
          stripe_customer_id: string
          stripe_subscription_id: string
          status: SubscriptionStatus
          plan: string
          current_period_start: string
          current_period_end: string
          cancel_at_period_end: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          institution_id?: string | null
          stripe_customer_id: string
          stripe_subscription_id: string
          status?: SubscriptionStatus
          plan?: string
          current_period_start: string
          current_period_end: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          institution_id?: string | null
          stripe_customer_id?: string
          stripe_subscription_id?: string
          status?: SubscriptionStatus
          plan?: string
          current_period_start?: string
          current_period_end?: string
          cancel_at_period_end?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      learning_sessions: {
        Row: {
          id: string
          user_id: string
          skill_id: string | null
          started_at: string
          ended_at: string | null
          duration_minutes: number
          activities: Json
          metrics: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          skill_id?: string | null
          started_at?: string
          ended_at?: string | null
          duration_minutes?: number
          activities?: Json
          metrics?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          skill_id?: string | null
          started_at?: string
          ended_at?: string | null
          duration_minutes?: number
          activities?: Json
          metrics?: Json | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: UserRole
      cognitive_style: CognitiveStyle
      skill_status: SkillStatus
      exercise_type: ExerciseType
      subscription_status: SubscriptionStatus
    }
  }
}
