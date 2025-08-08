'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { BookOpen, Sparkles, Heart } from 'lucide-react'

export default function HeroStorybook() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-yellow-100 via-blue-50 to-green-100 overflow-hidden">
      {/* 背景装饰元素 */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-10 w-16 h-16 bg-pink-300 rounded-full opacity-60"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-12 h-12 bg-purple-300 rounded-full opacity-60"
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-20 h-20 bg-green-300 rounded-full opacity-60"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          {/* 主标题 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-800 mb-6">
              <span className="text-yellow-500">✨ 魔法</span>
              <span className="text-blue-500">绘本</span>
              <span className="text-green-500">世界</span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 font-medium">
              用AI创造属于你的奇妙故事
            </p>
          </motion.div>

          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            只需要一个想法，AI就能为你创造出精美的插图、动听的故事和温暖的声音。
            让每个孩子都能成为故事的主角！
          </motion.p>

          {/* 主要按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link
              href="/create"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-xl font-bold text-white bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <Sparkles className="w-6 h-6 mr-2" />
              开始创作魔法故事
              <motion.div
                className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-full"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              />
            </Link>
            
            <Link
              href="/library"
              className="inline-flex items-center justify-center px-8 py-4 text-xl font-semibold text-gray-700 bg-white border-2 border-gray-300 rounded-full shadow-md hover:shadow-lg hover:border-gray-400 transform hover:scale-105 transition-all duration-300"
            >
              <BookOpen className="w-6 h-6 mr-2" />
              探索故事世界
            </Link>
          </motion.div>

          {/* 特色功能卡片 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-yellow-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">AI智能创作</h3>
              <p className="text-gray-600">
                输入你的想法，AI会为你生成精美的插图和有趣的故事情节
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">沉浸式阅读</h3>
              <p className="text-gray-600">
                全屏阅读模式，配合温暖的配音，给孩子最好的阅读体验
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">安全友好</h3>
              <p className="text-gray-600">
                专为儿童设计的界面和内容，让家长放心，孩子开心
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

