import Link from "next/link";
import ButtonSignin from "@/components/ButtonSignin";
import HeroStorybook from "@/components/HeroStorybook";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      {/* 顶部导航 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">📚</span>
              </div>
              <span className="text-xl font-bold text-gray-800">魔法绘本</span>
            </Link>

            {/* 导航菜单 */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/library" className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                故事库
              </Link>
              <Link href="/create" className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                创作故事
              </Link>
              <Link href="/help" className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                帮助
              </Link>
            </nav>

            {/* 登录按钮 */}
            <div className="flex items-center space-x-4">
              <ButtonSignin text="登录" />
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero区域 */}
        <HeroStorybook />

        {/* 热门绘本展示区域 */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                🌟 热门故事
              </h2>
              <p className="text-lg text-gray-600">
                看看其他小朋友创作的精彩故事
              </p>
            </div>

            {/* 故事卡片网格 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {/* 示例故事卡片 */}
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                    <span className="text-4xl">🎨</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 mb-2">小兔子的冒险</h3>
                    <p className="text-sm text-gray-600 mb-3">一只勇敢的小兔子在森林里的奇妙旅程...</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">3-6岁</span>
                      <button className="text-blue-500 text-sm font-medium hover:text-blue-600">
                        阅读 →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/library"
                className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                查看更多故事 →
              </Link>
            </div>
          </div>
        </section>

        {/* 如何使用区域 */}
        <section className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                🚀 三步创作你的故事
              </h2>
              <p className="text-lg text-gray-600">
                简单几步，就能创作出属于你的精彩绘本
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">💭</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">1. 说出你的想法</h3>
                <p className="text-gray-600">
                  告诉我们你想要什么样的故事，比如&ldquo;一只会飞的小猫&rdquo;
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">🎨</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">2. AI创作魔法</h3>
                <p className="text-gray-600">
                  AI会为你生成精美的插图、有趣的故事和温暖的配音
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">📖</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">3. 享受阅读时光</h3>
                <p className="text-gray-600">
                  和家人一起阅读你的专属绘本，分享快乐时光
                </p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}

