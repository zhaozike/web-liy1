'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ChevronDown, 
  ChevronUp, 
  MessageCircle, 
  Mail, 
  Phone,
  BookOpen,
  Sparkles,
  Users,
  Shield
} from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

export default function HelpPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState('all')

  const faqData: FAQItem[] = [
    {
      question: '如何开始创作我的第一个绘本？',
      answer: '很简单！点击首页的"开始创作魔法故事"按钮，然后输入你的故事想法，选择合适的标签和年龄组，AI就会为你生成精美的绘本。整个过程大约需要1-3分钟。',
      category: 'create'
    },
    {
      question: '创作一个绘本需要多长时间？',
      answer: 'AI生成绘本通常需要1-3分钟，具体时间取决于故事的复杂程度和当前的服务器负载。我们会在生成过程中显示进度，请耐心等待。',
      category: 'create'
    },
    {
      question: '我可以编辑AI生成的绘本吗？',
      answer: '目前暂不支持直接编辑功能，但你可以重新生成绘本或调整提示词来获得不同的结果。我们正在开发编辑功能，敬请期待！',
      category: 'create'
    },
    {
      question: '免费用户有什么限制？',
      answer: '免费用户每月可以创作3个绘本，可以阅读所有公开的绘本。升级到会员后，可以无限创作绘本，享受更多高级功能。',
      category: 'account'
    },
    {
      question: '如何升级到会员？',
      answer: '点击个人中心的"升级会员"按钮，选择合适的套餐即可。我们支持月付和年付，年付享有优惠。',
      category: 'account'
    },
    {
      question: '我的绘本数据安全吗？',
      answer: '我们非常重视用户数据安全。所有绘本数据都经过加密存储，只有你自己可以访问私密绘本。我们不会将你的创作内容用于其他用途。',
      category: 'account'
    },
    {
      question: '绘本适合什么年龄的孩子？',
      answer: '我们的绘本适合3-12岁的儿童，你可以在创作时选择具体的年龄组。AI会根据年龄组调整故事的复杂程度和用词。',
      category: 'general'
    },
    {
      question: '可以分享我的绘本吗？',
      answer: '当然可以！你可以将绘本设置为公开，这样其他用户就能在故事库中发现你的作品。你也可以通过链接分享给朋友和家人。',
      category: 'general'
    },
    {
      question: '如果遇到技术问题怎么办？',
      answer: '如果遇到任何技术问题，请通过页面底部的联系方式联系我们，或发送邮件到support@manus-cloud.space，我们会尽快为你解决。',
      category: 'general'
    }
  ]

  const categories = [
    { id: 'all', name: '全部问题', icon: BookOpen },
    { id: 'create', name: '创作相关', icon: Sparkles },
    { id: 'account', name: '账户相关', icon: Users },
    { id: 'general', name: '常见问题', icon: Shield }
  ]

  const filteredFAQ = activeCategory === 'all' 
    ? faqData 
    : faqData.filter(item => item.category === activeCategory)

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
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

            <nav className="hidden md:flex items-center space-x-8">
              <a href="/create" className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                创作故事
              </a>
              <a href="/library" className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                故事库
              </a>
              <a href="/help" className="text-purple-600 font-medium">
                帮助
              </a>
            </nav>

            <button className="bg-purple-500 text-white px-4 py-2 rounded-full hover:bg-purple-600 transition-colors">
              登录
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            🤝 帮助中心
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            有任何问题？我们来帮助你！查看常见问题或直接联系我们的客服团队。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边栏分类 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">问题分类</h3>
              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeCategory === category.id
                          ? 'bg-purple-100 text-purple-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{category.name}</span>
                    </button>
                  )
                })}
              </div>

              {/* 联系我们 */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-md font-semibold text-gray-800 mb-4">联系我们</h4>
                <div className="space-y-3">
                  <a
                    href="mailto:support@manus-cloud.space"
                    className="flex items-center space-x-3 text-gray-600 hover:text-purple-600 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">邮箱支持</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-3 text-gray-600 hover:text-purple-600 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">在线客服</span>
                  </a>
                  <a
                    href="tel:400-123-4567"
                    className="flex items-center space-x-3 text-gray-600 hover:text-purple-600 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">电话支持</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FAQ内容 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                常见问题 ({filteredFAQ.length})
              </h2>

              <div className="space-y-4">
                {filteredFAQ.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-800">{faq.question}</span>
                      {openFAQ === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                    
                    {openFAQ === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-4 pb-4"
                      >
                        <div className="pt-2 border-t border-gray-100">
                          <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>

              {/* 没有找到答案 */}
              <div className="mt-12 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  没有找到你要的答案？
                </h3>
                <p className="text-gray-600 mb-4">
                  我们的客服团队随时为你提供帮助
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="mailto:support@manus-cloud.space"
                    className="flex items-center justify-center space-x-2 px-6 py-3 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>发送邮件</span>
                  </a>
                  <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-purple-600 border border-purple-600 rounded-full hover:bg-purple-50 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>在线客服</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 使用指南 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              📖 快速使用指南
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">1. 创作故事</h3>
                <p className="text-gray-600">
                  输入你的故事想法，选择标签和年龄组，AI会为你生成精美的绘本
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📚</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2. 阅读体验</h3>
                <p className="text-gray-600">
                  享受沉浸式的阅读体验，支持全屏模式和音频播放
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3. 分享交流</h3>
                <p className="text-gray-600">
                  将你的作品分享给朋友，或在故事库中发现其他精彩内容
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

