'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, BookOpen, Heart, Wand2, Loader2 } from 'lucide-react'

export default function CreatePage() {
  const [prompt, setPrompt] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [ageGroup, setAgeGroup] = useState('3-6')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationStatus, setGenerationStatus] = useState('')

  const availableTags = [
    '冒险', '友谊', '勇气', '善良', '动物', '魔法',
    '公主', '王子', '森林', '海洋', '太空', '恐龙',
    '独角兽', '龙', '仙女', '超级英雄', '家庭', '学校'
  ]

  const ageGroups = [
    { value: '3-6', label: '3-6岁' },
    { value: '6-9', label: '6-9岁' },
    { value: '9-12', label: '9-12岁' }
  ]

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('请输入您的故事想法！')
      return
    }

    setIsGenerating(true)
    setGenerationStatus('正在准备创作您的绘本...')

    try {
      const response = await fetch('/api/suna-proxy/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          tags: selectedTags,
          age_group: ageGroup
        })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || '生成失败')
      }

      if (result.task_id) {
        // 开始轮询任务状态
        pollTaskStatus(result.task_id)
      } else if (result.storybook) {
        // 直接获得结果
        setGenerationStatus('绘本创作完成！')
        // 这里可以跳转到阅读页面
        setTimeout(() => {
          window.location.href = `/read/${result.book_id}`
        }, 2000)
      }

    } catch (error) {
      console.error('生成错误:', error)
      setGenerationStatus('生成失败，请重试')
      setIsGenerating(false)
    }
  }

  const pollTaskStatus = async (taskId: string) => {
    const maxAttempts = 60 // 最多轮询5分钟
    let attempts = 0

    const poll = async () => {
      try {
        const response = await fetch(`/api/suna-proxy/generate?task_id=${taskId}`)
        const result = await response.json()

        if (result.status === 'completed') {
          setGenerationStatus('绘本创作完成！')
          setTimeout(() => {
            window.location.href = `/read/${result.book_id}`
          }, 2000)
          return
        }

        if (result.status === 'failed') {
          setGenerationStatus('生成失败，请重试')
          setIsGenerating(false)
          return
        }

        // 更新状态信息
        if (result.message) {
          setGenerationStatus(result.message)
        }

        attempts++
        if (attempts < maxAttempts) {
          setTimeout(poll, 5000) // 每5秒轮询一次
        } else {
          setGenerationStatus('生成超时，请重试')
          setIsGenerating(false)
        }

      } catch (error) {
        console.error('轮询错误:', error)
        setGenerationStatus('生成失败，请重试')
        setIsGenerating(false)
      }
    }

    poll()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-yellow-100">
      {/* 顶部导航 */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">📚</span>
              </div>
              <span className="text-xl font-bold text-gray-800">魔法绘本</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!isGenerating ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* 标题区域 */}
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
                <span className="text-purple-600">✨ 创作</span>
                <span className="text-pink-600">你的</span>
                <span className="text-yellow-600">魔法绘本</span>
              </h1>
              <p className="text-xl text-gray-600">
                告诉我们你的想法，AI会为你创造一个精彩的故事
              </p>
            </div>

            {/* 创作表单 */}
            <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
              {/* 故事想法输入 */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  🌟 你想要什么样的故事？
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="比如：一只会飞的小猫咪，它想要找到彩虹的尽头..."
                  className="w-full h-32 p-4 border-2 border-gray-200 rounded-2xl text-lg resize-none focus:border-purple-400 focus:outline-none transition-colors"
                  maxLength={500}
                />
                <div className="text-right text-sm text-gray-500 mt-2">
                  {prompt.length}/500
                </div>
              </div>

              {/* 标签选择 */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  🏷️ 选择故事元素（可选多个）
                </label>
                <div className="flex flex-wrap gap-3">
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        selectedTags.includes(tag)
                          ? 'bg-purple-500 text-white shadow-lg transform scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* 年龄组选择 */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  👶 适合年龄
                </label>
                <div className="flex gap-4">
                  {ageGroups.map((group) => (
                    <button
                      key={group.value}
                      onClick={() => setAgeGroup(group.value)}
                      className={`px-6 py-3 rounded-2xl font-medium transition-all duration-200 ${
                        ageGroup === group.value
                          ? 'bg-yellow-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 生成按钮 */}
              <div className="text-center">
                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim()}
                  className="inline-flex items-center justify-center px-12 py-4 text-xl font-bold text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <Wand2 className="w-6 h-6 mr-2" />
                  开始创作魔法绘本
                </button>
              </div>
            </div>

            {/* 提示信息 */}
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">💡 创作小贴士</h3>
              <ul className="text-blue-700 space-y-2">
                <li>• 描述得越详细，故事会越精彩</li>
                <li>• 可以包含角色、地点、情节等元素</li>
                <li>• 选择合适的标签能让故事更丰富</li>
                <li>• 生成过程大约需要1-3分钟</li>
              </ul>
            </div>
          </motion.div>
        ) : (
          /* 生成中状态 */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="mb-8">
              <Loader2 className="w-16 h-16 text-purple-500 animate-spin mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🎨 AI正在创作您的绘本
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                {generationStatus}
              </p>
            </div>

            {/* 创作进度动画 */}
            <div className="max-w-md mx-auto">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-600">创作进度</span>
                <span className="text-sm text-gray-600">请耐心等待...</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 120, ease: 'linear' }}
                />
              </div>
            </div>

            <div className="mt-12 text-gray-500">
              <p>正在生成精美插图和有趣故事...</p>
              <p className="text-sm mt-2">请不要关闭页面</p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  )
}

