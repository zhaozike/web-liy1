'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { 
  User, 
  BookOpen, 
  Settings, 
  Crown, 
  Calendar,
  Star,
  Edit3,
  Plus
} from 'lucide-react'

interface UserBook {
  id: string
  title: string
  description: string
  cover_image_url?: string
  created_at: string
  is_public: boolean
  read_count: number
}

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const [userBooks, setUserBooks] = useState<UserBook[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('books')

  useEffect(() => {
    if (status === 'authenticated') {
      loadUserBooks()
    }
  }, [status])

  const loadUserBooks = async () => {
    try {
      // 模拟用户绘本数据
      const mockBooks: UserBook[] = [
        {
          id: '1',
          title: '我的小猫咪',
          description: '关于我家小猫咪的有趣故事',
          created_at: '2024-01-15',
          is_public: true,
          read_count: 45
        },
        {
          id: '2',
          title: '太空冒险记',
          description: '我和朋友们在太空中的奇妙旅程',
          created_at: '2024-01-10',
          is_public: false,
          read_count: 12
        },
        {
          id: '3',
          title: '魔法森林',
          description: '在神奇的魔法森林里遇到的朋友们',
          created_at: '2024-01-05',
          is_public: true,
          read_count: 78
        }
      ]
      
      setUserBooks(mockBooks)
      setLoading(false)
    } catch (error) {
      console.error('加载用户绘本失败:', error)
      setLoading(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">请先登录</h1>
          <p className="text-gray-600 mb-6">您需要登录才能访问个人中心</p>
          <a
            href="/api/auth/signin"
            className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors"
          >
            立即登录
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100">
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
              <a href="/profile" className="text-purple-600 font-medium">
                个人中心
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              {session?.user?.image ? (
                <img
                  src={session.user.image}
                  alt="用户头像"
                  className="w-8 h-8 rounded-full"
                />
              ) : (
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 用户信息卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            {/* 头像 */}
            <div className="relative">
              {session?.user?.image ? (
                <img
                  src={session.user.image}
                  alt="用户头像"
                  className="w-24 h-24 rounded-full border-4 border-purple-200"
                />
              ) : (
                <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center border-4 border-purple-200">
                  <User className="w-12 h-12 text-white" />
                </div>
              )}
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white hover:bg-purple-600 transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            {/* 用户信息 */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {session?.user?.name || '小作家'}
              </h1>
              <p className="text-gray-600 mb-4">{session?.user?.email}</p>
              
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                <div className="flex items-center space-x-2 bg-purple-100 px-3 py-1 rounded-full">
                  <Crown className="w-4 h-4 text-purple-600" />
                  <span className="text-sm text-purple-700">免费用户</span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-100 px-3 py-1 rounded-full">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-700">加入于 2024年1月</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-600">{userBooks.length}</div>
                  <div className="text-sm text-gray-600">创作的故事</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {userBooks.reduce((sum, book) => sum + book.read_count, 0)}
                  </div>
                  <div className="text-sm text-gray-600">总阅读量</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">4.8</div>
                  <div className="text-sm text-gray-600">平均评分</div>
                </div>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex flex-col space-y-2">
              <button className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors">
                <Settings className="w-4 h-4" />
                <span>设置</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors">
                <Crown className="w-4 h-4" />
                <span>升级会员</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 标签页导航 */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('books')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                activeTab === 'books'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              我的故事
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                activeTab === 'favorites'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              收藏的故事
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                activeTab === 'settings'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              账户设置
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'books' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">我的故事</h2>
                  <a
                    href="/create"
                    className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>创作新故事</span>
                  </a>
                </div>

                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="bg-gray-100 rounded-2xl p-4 animate-pulse">
                        <div className="aspect-[4/3] bg-gray-200 rounded-lg mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded mb-4"></div>
                        <div className="flex justify-between">
                          <div className="h-3 w-16 bg-gray-200 rounded"></div>
                          <div className="h-3 w-12 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userBooks.map((book) => (
                      <motion.div
                        key={book.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300"
                      >
                        <div className="aspect-[4/3] bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg mb-4 flex items-center justify-center">
                          <span className="text-4xl">📖</span>
                        </div>
                        <h3 className="font-bold text-gray-800 mb-2">{book.title}</h3>
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{book.description}</p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <span className="flex items-center">
                            <BookOpen className="w-4 h-4 mr-1" />
                            {book.read_count} 次阅读
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            book.is_public 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {book.is_public ? '公开' : '私密'}
                          </span>
                        </div>

                        <div className="flex space-x-2">
                          <a
                            href={`/read/${book.id}`}
                            className="flex-1 bg-purple-500 text-white text-center py-2 rounded-lg hover:bg-purple-600 transition-colors"
                          >
                            阅读
                          </a>
                          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                            编辑
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="text-center py-12">
                <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">还没有收藏的故事</h3>
                <p className="text-gray-500 mb-6">去故事库发现更多精彩内容吧！</p>
                <a
                  href="/library"
                  className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors"
                >
                  浏览故事库
                </a>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">个人信息</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">用户名</label>
                      <input
                        type="text"
                        value={session?.user?.name || ''}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:border-purple-400 focus:outline-none"
                        placeholder="请输入用户名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
                      <input
                        type="email"
                        value={session?.user?.email || ''}
                        className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">隐私设置</h3>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" defaultChecked />
                      <span className="text-gray-700">允许其他用户查看我的公开故事</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-3" defaultChecked />
                      <span className="text-gray-700">接收新功能和更新通知</span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors mr-4">
                    保存设置
                  </button>
                  <button className="text-red-600 hover:text-red-800 transition-colors">
                    退出登录
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

