import { createClient } from '@supabase/supabase-js'
import { createBrowserClient, createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// 客户端Supabase实例
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 浏览器端Supabase实例
export const createClientComponentClient = () => {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}

// 服务器端Supabase实例
export const createServerComponentClient = () => {
  const cookieStore = cookies()
  
  return createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )
}

// 服务器端API路由Supabase实例
export const createRouteHandlerClient = (request: Request) => {
  return createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        get(name: string) {
          const cookie = request.headers.get('cookie')
          if (!cookie) return undefined
          
          const match = cookie.match(new RegExp(`(^| )${name}=([^;]+)`))
          return match ? match[2] : undefined
        },
        set(name: string, value: string, options: any) {
          // 在API路由中设置cookie
        },
        remove(name: string, options: any) {
          // 在API路由中删除cookie
        },
      },
    }
  )
}

// 数据库类型定义
export interface User {
  id: string
  email: string
  username?: string
  avatar_url?: string
  subscription_type: 'free' | 'premium'
  subscription_expires_at?: string
  created_at: string
  updated_at: string
}

export interface Book {
  id: string
  user_id: string
  title: string
  description?: string
  cover_image_url?: string
  content: any // JSONB类型
  audio_urls?: any // JSONB类型
  tags: string[]
  age_group?: string
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  payment_method?: string
  subscription_months?: number
  created_at: string
}


// 代理Supabase客户端（用于AI服务）
const proxySupabaseUrl = process.env.PROXY_SUPABASE_URL!
const proxySupabaseAnonKey = process.env.PROXY_SUPABASE_ANON_KEY!

export const proxySupabase = createClient(proxySupabaseUrl, proxySupabaseAnonKey)

// 服务端Supabase客户端（使用Service Role Key）
export const createServerSupabaseClient = () => {
  return createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )
}

// 用户相关操作
export const authHelpers = {
  signUp: async (email: string, password: string, metadata?: any) => {
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    })
  },

  signIn: async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({
      email,
      password
    })
  },

  signOut: async () => {
    return await supabase.auth.signOut()
  },

  getCurrentUser: async () => {
    return await supabase.auth.getUser()
  }
}

// 数据库操作辅助函数
export const dbHelpers = {
  // 获取用户绘本
  getUserBooks: async (userId: string) => {
    return await supabase
      .from('books')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
  },

  // 获取公开绘本
  getPublicBooks: async (limit = 20, offset = 0) => {
    return await supabase
      .from('books')
      .select('*')
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)
  },

  // 创建绘本
  createBook: async (bookData: any) => {
    return await supabase
      .from('books')
      .insert(bookData)
      .select()
      .single()
  },

  // 更新绘本
  updateBook: async (bookId: string, updates: any) => {
    return await supabase
      .from('books')
      .update(updates)
      .eq('id', bookId)
      .select()
      .single()
  },

  // 删除绘本
  deleteBook: async (bookId: string) => {
    return await supabase
      .from('books')
      .delete()
      .eq('id', bookId)
  },

  // 获取单个绘本
  getBook: async (bookId: string) => {
    return await supabase
      .from('books')
      .select('*')
      .eq('id', bookId)
      .single()
  },

  // 搜索绘本
  searchBooks: async (query: string, filters?: any) => {
    let queryBuilder = supabase
      .from('books')
      .select('*')
      .eq('is_public', true)

    if (query) {
      queryBuilder = queryBuilder.or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    }

    if (filters?.ageGroup) {
      queryBuilder = queryBuilder.eq('age_group', filters.ageGroup)
    }

    if (filters?.tags && filters.tags.length > 0) {
      queryBuilder = queryBuilder.contains('tags', filters.tags)
    }

    return await queryBuilder
      .order('created_at', { ascending: false })
      .limit(20)
  }
}

