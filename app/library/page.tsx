'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Heart, BookOpen, Star, Clock } from 'lucide-react'

interface Book {
  id: string
  title: string
  description: string
  cover_image_url?: string
  tags: string[]
  age_group: string
  is_public: boolean
  created_at: string
  author?: string
  rating?: number
  read_count?: number
}

export default function LibraryPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [loading, setLoading] = useState(true)

  const ageGroups = [
    { value: 'all', label: '全部年龄' },
    { value: '3-6', label: '3-6岁' },
    { value: '6-9', label: '6-9岁' },
    { value: '9-12', label: '9-12岁' }
  ]

  const categories = [
    { value: 'all', label: '全部分类' },
    { value: '冒险', label: '冒险' },
    { value: '友谊', label: '友谊' },
    { value: '动物', label: '动物' },
    { value: '魔法', label: '魔法' },
    { value: '公主', label: '公主' },
    { value: '超级英雄', label: '超级英雄' }
  ]

  const sortOptions = [
    { value: 'newest', label: '最新发布' },
    { value: 'popular', label: '最受欢迎' },
    { value: 'rating', label: '评分最高' }
  ]

  useEffect(() => {
    loadBooks()
  }, [])

  useEffect(() => {
    filterBooks()
  }, [books, searchQuery, selectedAgeGroup, selectedCategory, sortBy])

  const loadBooks = async () => {
    try {
      // 模拟数据
      const mockBooks: Book[] = [
        {
          id: '1',
          title: '小兔子的魔法冒险',
          description: '一只勇敢的小兔子在森林里发现了神奇的魔法种子...',
          tags: ['冒险', '魔法', '动物'],
          age_group: '3-6',
          is_public: true,
          created_at: '2024-01-15',
          author: '小明',
          rating: 4.8,
          read_count: 1250
        },
        {
          id: '2',
          title: '公主和龙的友谊',
          description: '一个关于公主和善良的龙成为朋友的温暖故事...',
          tags: ['友谊', '公主', '龙'],
          age_group: '6-9',
          is_public: true,
          created_at: '2024-01-14',
          author: '小红',
          rating: 4.6,
          read_count: 980
        },
        {
          id: '3',
          title: '太空小英雄',
          description: '一个小男孩在太空中拯救星球的英雄故事...',
          tags: ['冒险', '太空', '超级英雄'],
          age_group: '6-9',
          is_public: true,
          created_at: '2024-01-13',
          author: '小李',
          rating: 4.7,
          read_count: 1100
        },
        {
          id: '4',
          title: '森林里的音乐会',
          description: '动物们一起举办音乐会的快乐故事...',
          tags: ['动物', '音乐', '友谊'],
          age_group: '3-6',
          is_public: true,
          created_at: '2024-01-12',
          author: '小王',
          rating: 4.5,
          read_count: 850
        },
        {
          id: '5',
          title: '独角兽的彩虹之旅',
          description: '独角兽寻找失落彩虹的奇幻冒险...',
          tags: ['魔法', '独角兽', '冒险'],
          age_group: '3-6',
          is_public: true,
          created_at: '2024-01-11',
          author: '小张',
          rating: 4.9,
          read_count: 1500
        },
        {
          id: '6',
          title: '小猫咪的烘焙店',
          description: '一只小猫咪开烘焙店的温馨故事...',
          tags: ['动物', '美食', '友谊'],
          age_group: '3-6',
          is_public: true,
          created_at: '2024-01-10',
          author: '小刘',
          rating: 4.4,
          read_count: 720
        }
      ]
      
      setBooks(mockBooks)
      setLoading(false)
    } catch (error) {
      console.error('加载绘本失败:', error)
      setLoading(false)
    }
  }

  const filterBooks = () => {
    let filtered = [...books]

    // 搜索过滤
    if (searchQuery) {
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // 年龄组过滤
    if (selectedAgeGroup !== 'all') {
      filtered = filtered.filter(book => book.age_group === selectedAgeGroup)
    }

    // 分类过滤
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(book => book.tags.includes(selectedCategory))
    }

    // 排序
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
      case 'popular':
        filtered.sort((a, b) => (b.read_count || 0) - (a.read_count || 0))
        break
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
    }

    setFilteredBooks(filtered)
  }

  const BookCard = ({ book }: { book: Book }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
    >
      {/* 封面图片 */}
      <div className="aspect-[3/4] bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center relative overflow-hidden">
        <span className="text-6xl">📚</span>
        {/* 悬停效果 */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white text-gray-800 px-4 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors">
            立即阅读
          </button>
        </div>
      </div>

      {/* 书籍信息 */}
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{book.description}</p>
        
        {/* 标签 */}
        <div className="flex flex-wrap gap-1 mb-3">
          {book.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 底部信息 */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-3">
            <span className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 mr-1" />
              {book.rating}
            </span>
            <span className="flex items-center">
              <BookOpen className="w-4 h-4 mr-1" />
              {book.read_count}
            </span>
          </div>
          <span>{book.age_group}</span>
        </div>

        {/* 作者和时间 */}
        <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
          <span>作者: {book.author}</span>
          <span className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {new Date(book.created_at).toLocaleDateString()}
          </span>
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* 顶部导航 */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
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
              <a href="/library" className="text-purple-600 font-medium">
                故事库
              </a>
              <a href="/help" className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                帮助
              </a>
            </nav>

            <button className="bg-purple-500 text-white px-4 py-2 rounded-full hover:bg-purple-600 transition-colors">
              登录
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面标题 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            📖 故事图书馆
          </h1>
          <p className="text-xl text-gray-600">
            发现无数精彩的儿童绘本故事
          </p>
        </div>

        {/* 搜索和筛选区域 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          {/* 搜索框 */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="搜索故事标题、描述或标签..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl text-lg focus:border-purple-400 focus:outline-none transition-colors"
            />
          </div>

          {/* 筛选选项 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 年龄组 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">年龄组</label>
              <select
                value={selectedAgeGroup}
                onChange={(e) => setSelectedAgeGroup(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-purple-400 focus:outline-none"
              >
                {ageGroups.map((group) => (
                  <option key={group.value} value={group.value}>
                    {group.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 分类 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-purple-400 focus:outline-none"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 排序 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">排序方式</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-purple-400 focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 结果统计 */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            找到 <span className="font-semibold text-purple-600">{filteredBooks.length}</span> 个故事
          </p>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
            <Filter className="w-4 h-4" />
            <span>更多筛选</span>
          </button>
        </div>

        {/* 绘本网格 */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="aspect-[3/4] bg-gray-200"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-3"></div>
                  <div className="flex gap-1 mb-3">
                    <div className="h-6 w-12 bg-gray-200 rounded-full"></div>
                    <div className="h-6 w-12 bg-gray-200 rounded-full"></div>
                  </div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <a key={book.id} href={`/read/${book.id}`}>
                <BookCard book={book} />
              </a>
            ))}
          </div>
        )}

        {/* 空状态 */}
        {!loading && filteredBooks.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">没有找到匹配的故事</h3>
            <p className="text-gray-600 mb-6">试试调整搜索条件或浏览其他分类</p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedAgeGroup('all')
                setSelectedCategory('all')
              }}
              className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors"
            >
              重置筛选
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

