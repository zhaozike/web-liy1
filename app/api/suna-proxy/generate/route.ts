import { NextRequest, NextResponse } from 'next/server'
import { proxySupabase } from '@/lib/supabase'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/libs/next-auth'

export async function POST(request: NextRequest) {
  try {
    // 验证用户身份
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 获取请求体
    const body = await request.json()
    const { prompt, tags, age_group, style } = body

    // 验证必需参数
    if (!prompt) {
      return NextResponse.json(
        { error: '请提供故事提示词' },
        { status: 400 }
      )
    }

    // 准备发送给Suna AI的数据
    const sunaPayload = {
      prompt: prompt,
      tags: tags || [],
      age_group: age_group || '3-6',
      style: style || 'cartoon',
      user_id: session.user.id
    }

    // 调用Suna AI服务
    const sunaResponse = await fetch(`${process.env.SUNA_API_BASE_URL}/api/generate-storybook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.PROXY_SUPABASE_SERVICE_KEY}`,
      },
      body: JSON.stringify(sunaPayload)
    })

    if (!sunaResponse.ok) {
      const errorText = await sunaResponse.text()
      console.error('Suna AI API错误:', errorText)
      return NextResponse.json(
        { error: 'AI服务暂时不可用，请稍后重试' },
        { status: 500 }
      )
    }

    const sunaResult = await sunaResponse.json()

    // 如果Suna返回任务ID，我们需要轮询状态
    if (sunaResult.task_id) {
      return NextResponse.json({
        success: true,
        task_id: sunaResult.task_id,
        status: 'processing',
        message: '正在生成您的绘本，请稍候...'
      })
    }

    // 如果直接返回结果
    if (sunaResult.storybook) {
      // 保存绘本到代理数据库
      const { data: book, error: saveError } = await proxySupabase
        .from('books')
        .insert({
          user_id: session.user.id,
          title: sunaResult.storybook.title || '我的绘本',
          description: prompt,
          content: sunaResult.storybook,
          tags: tags || [],
          age_group: age_group || '3-6',
          is_public: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      if (saveError) {
        console.error('保存绘本错误:', saveError)
        // 即使保存失败，也返回生成的内容
      }

      return NextResponse.json({
        success: true,
        storybook: sunaResult.storybook,
        book_id: book?.id
      })
    }

    return NextResponse.json({
      success: false,
      error: '未知的响应格式'
    }, { status: 500 })

  } catch (error) {
    console.error('Suna代理API错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

// 获取生成状态的API
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const taskId = searchParams.get('task_id')

    if (!taskId) {
      return NextResponse.json(
        { error: '缺少任务ID' },
        { status: 400 }
      )
    }

    // 验证用户身份
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 查询Suna AI任务状态
    const statusResponse = await fetch(`${process.env.SUNA_API_BASE_URL}/api/task-status/${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.PROXY_SUPABASE_SERVICE_KEY}`,
      }
    })

    if (!statusResponse.ok) {
      return NextResponse.json(
        { error: '无法获取任务状态' },
        { status: 500 }
      )
    }

    const statusResult = await statusResponse.json()

    // 如果任务完成，保存结果到数据库
    if (statusResult.status === 'completed' && statusResult.storybook) {
      const { data: book, error: saveError } = await proxySupabase
        .from('books')
        .insert({
          user_id: session.user.id,
          title: statusResult.storybook.title || '我的绘本',
          content: statusResult.storybook,
          is_public: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .select()
        .single()

      if (!saveError) {
        statusResult.book_id = book.id
      }
    }

    return NextResponse.json(statusResult)

  } catch (error) {
    console.error('获取任务状态错误:', error)
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    )
  }
}

