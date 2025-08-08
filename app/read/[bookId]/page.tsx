'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Home,
  BookOpen,
  Share2
} from 'lucide-react'

interface BookPage {
  id: number
  image_url: string
  text: string
  audio_url?: string
}

interface Book {
  id: string
  title: string
  description: string
  pages: BookPage[]
  cover_image_url?: string
}

export default function ReadPage({ params }: { params: { bookId: string } }) {
  const [book, setBook] = useState<Book | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)

  useEffect(() => {
    loadBook()
  }, [params.bookId])

  useEffect(() => {
    // 清理音频
    return () => {
      if (audio) {
        audio.pause()
        audio.src = ''
      }
    }
  }, [audio])

  const loadBook = async () => {
    try {
      // 这里应该从API获取绘本数据
      // 暂时使用模拟数据
      const mockBook: Book = {
        id: params.bookId,
        title: '小兔子的魔法冒险',
        description: '一只勇敢的小兔子在森林里发现了神奇的魔法...',
        pages: [
          {
            id: 1,
            image_url: '/api/placeholder/600/400',
            text: '从前，在一个美丽的森林里，住着一只名叫小白的兔子。',
            audio_url: '/audio/page1.mp3'
          },
          {
            id: 2,
            image_url: '/api/placeholder/600/400',
            text: '小白非常好奇，总是喜欢探索森林里的每一个角落。',
            audio_url: '/audio/page2.mp3'
          },
          {
            id: 3,
            image_url: '/api/placeholder/600/400',
            text: '有一天，小白发现了一颗闪闪发光的神奇种子。',
            audio_url: '/audio/page3.mp3'
          },
          {
            id: 4,
            image_url: '/api/placeholder/600/400',
            text: '种子种下后，长出了一棵会说话的魔法树！',
            audio_url: '/audio/page4.mp3'
          },
          {
            id: 5,
            image_url: '/api/placeholder/600/400',
            text: '魔法树告诉小白，它可以实现一个愿望。',
            audio_url: '/audio/page5.mp3'
          },
          {
            id: 6,
            image_url: '/api/placeholder/600/400',
            text: '小白许愿让森林里的所有动物都成为好朋友。',
            audio_url: '/audio/page6.mp3'
          },
          {
            id: 7,
            image_url: '/api/placeholder/600/400',
            text: '从此以后，森林里充满了欢声笑语，大家都很快乐。',
            audio_url: '/audio/page7.mp3'
          }
        ]
      }
      
      setBook(mockBook)
      setLoading(false)
    } catch (error) {
      console.error('加载绘本失败:', error)
      setLoading(false)
    }
  }

  const nextPage = () => {
    if (book && currentPage < book.pages.length - 1) {
      setCurrentPage(currentPage + 1)
      stopAudio()
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
      stopAudio()
    }
  }

  const playAudio = () => {
    if (!book) return
    
    const currentPageData = book.pages[currentPage]
    if (currentPageData.audio_url) {
      if (audio) {
        audio.pause()
      }
      
      const newAudio = new Audio(currentPageData.audio_url)
      newAudio.onended = () => setIsPlaying(false)
      newAudio.onerror = () => {
        console.error('音频播放失败')
        setIsPlaying(false)
      }
      
      setAudio(newAudio)
      newAudio.play()
      setIsPlaying(true)
    }
  }

  const stopAudio = () => {
    if (audio) {
      audio.pause()
      setIsPlaying(false)
    }
  }

  const toggleAudio = () => {
    if (isPlaying) {
      stopAudio()
    } else {
      playAudio()
    }
  }

  const toggleMute = () => {
    if (audio) {
      audio.muted = !audio.muted
      setIsMuted(!isMuted)
    }
  }

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
    setIsFullscreen(!isFullscreen)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">正在加载绘本...</p>
        </div>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">绘本不存在或加载失败</p>
          <a href="/" className="text-purple-600 hover:text-purple-800">返回首页</a>
        </div>
      </div>
    )
  }

  const currentPageData = book.pages[currentPage]

  return (
    <div className={`min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* 顶部控制栏 */}
      {!isFullscreen && (
        <header className="bg-black/20 backdrop-blur-sm text-white p-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center space-x-2 hover:text-yellow-300 transition-colors">
                <Home className="w-6 h-6" />
                <span>返回首页</span>
              </a>
              <div className="text-lg font-semibold">{book.title}</div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleFullscreen}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <BookOpen className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* 主要阅读区域 */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {/* 页面内容 */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                {/* 图片区域 */}
                <div className="aspect-[4/3] bg-gradient-to-br from-yellow-200 to-pink-200 flex items-center justify-center">
                  <div className="text-6xl">🎨</div>
                  {/* 这里应该显示实际的绘本图片 */}
                  {/* <img 
                    src={currentPageData.image_url} 
                    alt={`第${currentPage + 1}页`}
                    className="w-full h-full object-cover"
                  /> */}
                </div>
                
                {/* 文字区域 */}
                <div className="p-8">
                  <p className="text-xl sm:text-2xl text-gray-800 leading-relaxed text-center font-medium">
                    {currentPageData.text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* 导航按钮 */}
            <button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>

            <button
              onClick={nextPage}
              disabled={currentPage === book.pages.length - 1}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* 底部控制栏 */}
          <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center justify-between">
              {/* 页面指示器 */}
              <div className="flex items-center space-x-2">
                {book.pages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentPage ? 'bg-purple-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              {/* 音频控制 */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleAudio}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{isPlaying ? '暂停' : '播放'}</span>
                </button>

                <button
                  onClick={toggleMute}
                  className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>

              {/* 页面信息 */}
              <div className="text-gray-600">
                第 {currentPage + 1} 页 / 共 {book.pages.length} 页
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

