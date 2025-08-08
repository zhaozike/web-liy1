import { NextRequest, NextResponse } from 'next/server'
import { createRouteHandlerClient, dbHelpers } from '@/lib/supabase'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/libs/next-auth'

// 获取绘本列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'public'
    const query = searchParams.get('q') || ''
    const ageGroup = searchParams.get('ageGroup')
    const tags = searchParams.get('tags')?.split(',').filter(Boolean)
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    if (type === 'user') {
      // 获取用户的绘本
      const session = await getServerSession(authOptions)
      if (!session?.user?.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const { data, error } = await dbHelpers.getUserBooks(session.user.id)
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ books: data })
    } else if (type === 'search') {
      // 搜索绘本
      const { data, error } = await dbHelpers.searchBooks(query, {
        ageGroup,
        tags
      })
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ books: data })
    } else {
      // 获取公开绘本
      const { data, error } = await dbHelpers.getPublicBooks(limit, offset)
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ books: data })
    }
  } catch (error) {
    console.error('Error fetching books:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// 创建新绘本
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, content, tags, ageGroup, isPublic } = body

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and content are required' }, { status: 400 })
    }

    const bookData = {
      user_id: session.user.id,
      title,
      description,
      content,
      tags: tags || [],
      age_group: ageGroup,
      is_public: isPublic || false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    const { data, error } = await dbHelpers.createBook(bookData)
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ book: data })
  } catch (error) {
    console.error('Error creating book:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

