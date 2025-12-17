import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Story() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Head>
        <title>品牌故事 - 金丝黄菊</title>
        <meta name="description" content="了解金丝黄菊的品牌故事，探索自然与匠心的完美融合" />
      </Head>

      <div className="min-h-screen bg-white">
        {/* 顶部导航 */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-light text-gray-900 tracking-wider hover:text-amber-600 transition-colors">
              金丝黄菊
            </Link>
            <Link href="/" className="text-gray-600 hover:text-amber-600 transition-colors">
              返回首页
            </Link>
          </div>
        </nav>

        {/* 头部图片 */}
        <div className="relative h-[60vh] mt-16">
          <Image
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1920"
            alt="金丝黄菊田园"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-white" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h1 className="text-6xl md:text-7xl font-light text-white tracking-wider drop-shadow-2xl">
                品牌故事
              </h1>
              <p className="text-xl text-amber-100 tracking-widest">The Story Behind Golden Chrysanthemum</p>
            </div>
          </div>
        </div>

        {/* 故事内容 */}
        <article className="container mx-auto px-6 py-24 max-w-4xl">
          <div className="prose prose-lg prose-amber max-w-none">
            {/* 起源 */}
            <section className="mb-20">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400" />
                <h2 className="text-4xl font-light text-gray-900 tracking-wide">源自自然的馈赠</h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400" />
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800"
                    alt="金丝黄菊花田"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p className="text-xl">
                    在海拔千米的山区，阳光洒落在金色的花田上，微风拂过，带来淡淡的清香。
                    这里就是金丝黄菊的故乡——一片远离尘嚣的净土。
                  </p>
                  <p>
                    金丝黄菊生长在这片得天独厚的土地上，吸收着天地精华，沐浴着清晨的露水，
                    在自然的怀抱中缓慢生长。每一朵花都凝聚着阳光雨露的滋养，
                    蕴含着大自然最纯粹的能量。
                  </p>
                </div>
              </div>
            </section>

            {/* 匠心工艺 */}
            <section className="mb-20 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400" />
                <h2 className="text-4xl font-light text-gray-900 tracking-wide">匠心传承的工艺</h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400" />
              </div>

              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-xl">
                  采摘的时机至关重要。我们坚持在清晨露水未干时采摘，
                  这时的花朵最为饱满，香气最为浓郁。
                </p>
                <p>
                  每一朵花都经过人工精心挑选，只有最优质的花朵才能进入下一道工序。
                  我们传承传统的烘焙技艺，精确控制温度和时间，
                  最大程度地保留花朵的天然香气和营养成分。
                </p>
                <p>
                  这份对品质的执着，源于我们对自然的敬畏，对传统的尊重，
                  以及对每一位品鉴者的责任。
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                  <div className="text-5xl mb-3">🌅</div>
                  <div className="font-medium text-gray-900 mb-2">清晨采摘</div>
                  <div className="text-sm text-gray-600">露水未干时采摘</div>
                </div>
                <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                  <div className="text-5xl mb-3">👐</div>
                  <div className="font-medium text-gray-900 mb-2">人工挑选</div>
                  <div className="text-sm text-gray-600">精选优质花朵</div>
                </div>
                <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                  <div className="text-5xl mb-3">🔥</div>
                  <div className="font-medium text-gray-900 mb-2">传统烘焙</div>
                  <div className="text-sm text-gray-600">精确温控工艺</div>
                </div>
              </div>
            </section>

            {/* 品质承诺 */}
            <section className="mb-20">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400" />
                <h2 className="text-4xl font-light text-gray-900 tracking-wide">我们的承诺</h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400" />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 bg-white border-2 border-amber-200 rounded-2xl hover:shadow-xl transition-shadow">
                  <h3 className="text-2xl font-light text-amber-700 mb-4 flex items-center gap-3">
                    <span className="text-3xl">🌿</span>
                    100% 天然
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    不使用任何农药和化肥，遵循自然生长规律，
                    保证每一朵花都是纯天然、无污染的。
                  </p>
                </div>

                <div className="p-8 bg-white border-2 border-amber-200 rounded-2xl hover:shadow-xl transition-shadow">
                  <h3 className="text-2xl font-light text-amber-700 mb-4 flex items-center gap-3">
                    <span className="text-3xl">✨</span>
                    严格品控
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    从种植到包装，每个环节都经过严格的质量检测，
                    确保产品达到最高标准。
                  </p>
                </div>

                <div className="p-8 bg-white border-2 border-amber-200 rounded-2xl hover:shadow-xl transition-shadow">
                  <h3 className="text-2xl font-light text-amber-700 mb-4 flex items-center gap-3">
                    <span className="text-3xl">🎋</span>
                    可持续发展
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    保护生态环境，采用可持续的种植方式，
                    让这片土地世代传承下去。
                  </p>
                </div>

                <div className="p-8 bg-white border-2 border-amber-200 rounded-2xl hover:shadow-xl transition-shadow">
                  <h3 className="text-2xl font-light text-amber-700 mb-4 flex items-center gap-3">
                    <span className="text-3xl">💝</span>
                    用心服务
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    为每一位客户提供优质的产品和贴心的服务，
                    让您感受到我们的诚意。
                  </p>
                </div>
              </div>
            </section>

            {/* 结语 */}
            <section className="text-center py-16 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 rounded-3xl">
              <div className="max-w-2xl mx-auto space-y-6">
                <h2 className="text-4xl font-light text-gray-900 tracking-wide">
                  一杯金菊茶，一份健康生活
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  我们相信，最好的产品来自于对自然的尊重和对品质的坚持。
                  每一杯金丝黄菊茶，都是我们与您分享的一份心意。
                </p>
                <Link
                  href="/#contact"
                  className="inline-block mt-8 px-10 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-xl"
                >
                  联系我们
                </Link>
              </div>
            </section>
          </div>
        </article>

        {/* 页脚 */}
        <footer className="bg-gradient-to-b from-amber-50 to-amber-100 py-12 mt-24">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gray-600">© 2025 金丝黄菊. 匠心之选 · 天然珍品</p>
          </div>
        </footer>

        {/* 返回顶部按钮 */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50 animate-fade-in"
            aria-label="返回顶部"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        )}
      </div>
    </>
  );
}
