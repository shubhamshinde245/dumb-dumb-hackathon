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
          email: string
          full_name: string
          avatar_url: string | null
          user_type: string
          bio: string | null
          rating: number
          total_reviews: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          avatar_url?: string | null
          user_type?: string
          bio?: string | null
          rating?: number
          total_reviews?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          avatar_url?: string | null
          user_type?: string
          bio?: string | null
          rating?: number
          total_reviews?: number
          created_at?: string
          updated_at?: string
        }
      }
      images: {
        Row: {
          id: string
          creator_id: string
          title: string
          description: string | null
          category: string
          image_url: string
          thumbnail_url: string | null
          base_price: number
          view_count: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          creator_id: string
          title: string
          description?: string | null
          category: string
          image_url: string
          thumbnail_url?: string | null
          base_price?: number
          view_count?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          creator_id?: string
          title?: string
          description?: string | null
          category?: string
          image_url?: string
          thumbnail_url?: string | null
          base_price?: number
          view_count?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      customization_requests: {
        Row: {
          id: string
          image_id: string
          customer_id: string
          creator_id: string
          description: string
          budget: number | null
          timeline_days: number | null
          status: string
          final_price: number | null
          created_at: string
          updated_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          image_id: string
          customer_id: string
          creator_id: string
          description: string
          budget?: number | null
          timeline_days?: number | null
          status?: string
          final_price?: number | null
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
        Update: {
          id?: string
          image_id?: string
          customer_id?: string
          creator_id?: string
          description?: string
          budget?: number | null
          timeline_days?: number | null
          status?: string
          final_price?: number | null
          created_at?: string
          updated_at?: string
          completed_at?: string | null
        }
      }
      messages: {
        Row: {
          id: string
          request_id: string
          sender_id: string
          content: string
          message_type: string
          created_at: string
        }
        Insert: {
          id?: string
          request_id: string
          sender_id: string
          content: string
          message_type?: string
          created_at?: string
        }
        Update: {
          id?: string
          request_id?: string
          sender_id?: string
          content?: string
          message_type?: string
          created_at?: string
        }
      }
      request_files: {
        Row: {
          id: string
          request_id: string
          uploader_id: string
          file_name: string
          file_url: string
          file_type: string | null
          file_size: number | null
          created_at: string
        }
        Insert: {
          id?: string
          request_id: string
          uploader_id: string
          file_name: string
          file_url: string
          file_type?: string | null
          file_size?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          request_id?: string
          uploader_id?: string
          file_name?: string
          file_url?: string
          file_type?: string | null
          file_size?: number | null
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
      [_ in never]: never
    }
  }
}