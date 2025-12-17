import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Carousel from '@/components/Carousel';
import ProductSection from '@/components/ProductSection';
import ContactForm from '@/components/ContactForm';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
  
  const carouselImages = [
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1920',
    'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1920',
    'https://images.unsplash.com/photo-1478144592103-25e218a04891?q=80&w=1920',
  ];

  return (
    <>
      <Head>
        <title>金丝黄菊 - 天然珍品 · 匠心之选</title>
        <meta name="description" content="金丝黄菊官网，源自天然的优质黄菊，为您带来健康生活。100%天然种植，传统工艺，清香甘醇。" />
        <meta name="keywords" content="金丝黄菊,菊花茶,天然茶饮,健康养生,黄菊,花茶" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="金丝黄菊 - 天然珍品 · 匠心之选" />
        <meta property="og:description" content="源自天然，匠心之作。每一朵金丝黄菊都是大自然的馈赠。" />
        <meta property="og:url" content="https://your-domain.com" />
        
        {/* 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "金丝黄菊",
              "description": "源自天然的优质黄菊，为您带来健康生活",
              "brand": {
                "@type": "Brand",
                "name": "金丝黄菊"
              },
              "offers": {
                "@type": "AggregateOffer",
                "priceCurrency": "CNY",
                "availability": "https://schema.org/InStock"
              }
            })
          }}
        />
      </Head>

      <div className="min-h-screen bg-white">
        {/* 顶部导航 */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-amber-100">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-light text-gray-900 tracking-wider hover:text-amber-600 transition-colors">
              金丝黄菊
            </Link>
            
            {/* 桌面端菜单 */}
            <div className="hidden md:flex gap-8">
              <a href="#product" className="text-gray-600 hover:text-amber-600 transition-colors">产品</a>
              <Link href="/story" className="text-gray-600 hover:text-amber-600 transition-colors">故事</Link>
              <a href="#contact" className="text-gray-600 hover:text-amber-600 transition-colors">联系</a>
            </div>

            {/* 移动端菜单按钮 */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-gray-600 hover:text-amber-600 transition-colors"
              aria-label="菜单"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* 移动端菜单展开 */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-amber-100 animate-fade-in">
              <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                <a 
                  href="#product" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-600 hover:text-amber-600 transition-colors py-2"
                >
                  产品介绍
                </a>
                <Link 
                  href="/story" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-600 hover:text-amber-600 transition-colors py-2"
                >
                  品牌故事
                </Link>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-600 hover:text-amber-600 transition-colors py-2"
                >
                  联系我们
                </a>
              </div>
            </div>
          )}
        </nav>

        {/* 轮播图 */}
        <Carousel images={carouselImages} />

        {/* 产品介绍 */}
        <div id="product">
          <ProductSection />
        </div>

        {/* 联系表单 */}
        <div id="contact">
          <ContactForm />
        </div>

        {/* 页脚 */}
        <footer className="bg-gradient-to-b from-amber-50 to-amber-100 py-16">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12 mb-12">
              <div>
                <h3 className="text-2xl font-light text-gray-900 mb-4">金丝黄菊</h3>
                <p className="text-gray-600 leading-relaxed">
                  源自天然，匠心之作。为您带来最纯粹的品茶体验。
                </p>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">快速链接</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#product" className="text-gray-600 hover:text-amber-600 transition-colors">产品介绍</a>
                  </li>
                  <li>
                    <Link href="/story" className="text-gray-600 hover:text-amber-600 transition-colors">品牌故事</Link>
                  </li>
                  <li>
                    <a href="#contact" className="text-gray-600 hover:text-amber-600 transition-colors">联系我们</a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">联系方式</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>邮箱: contact@goldenchrysanthemum.com</li>
                  <li>地址: 中国 · 原产地核心产区</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-amber-200 pt-8 text-center text-gray-600">
              <p>© 2025 金丝黄菊. 匠心之选 · 天然珍品</p>
            </div>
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
