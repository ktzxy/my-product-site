import Image from 'next/image';
import Link from 'next/link';

export default function ProductSection() {
  const features = [
    {
      icon: '🌼',
      title: '天然生长',
      description: '原生态种植环境，无农药无化肥，自然生长周期',
    },
    {
      icon: '💎',
      title: '精心挑选',
      description: '人工精选优质花朵，每一朵都经过严格品控',
    },
    {
      icon: '🍵',
      title: '清香甘醇',
      description: '花香浓郁持久，汤色金黄透亮，回甘明显',
    },
    {
      icon: '🎁',
      title: '馈赠佳品',
      description: '精美包装设计，适合自饮或送礼，彰显品味',
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-white">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* 标题区域 */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-block">
            <span className="text-amber-600 text-sm font-medium tracking-widest uppercase">Premium Quality</span>
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent mt-2" />
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 tracking-wide">
            金丝黄菊
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            源自天然，匠心之作。每一朵金丝黄菊都是大自然的馈赠，<br />
            凝聚着阳光雨露的精华，为您带来至臻的品饮体验。
          </p>
        </div>

        {/* 产品展示 */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-28">
          {/* 左侧图片 */}
          <div className="relative group">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800"
                alt="金丝黄菊产品"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent" />
            </div>
            {/* 浮动标签 */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 border border-amber-100">
              <div className="text-center">
                <div className="text-3xl font-light text-amber-600">100%</div>
                <div className="text-sm text-gray-600 mt-1">天然纯净</div>
              </div>
            </div>
          </div>

          {/* 右侧特点 */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-3xl font-light text-gray-900">为什么选择我们</h3>
              <p className="text-gray-600 leading-relaxed">
                金丝黄菊生长于海拔千米的纯净山区，吸收天地精华。我们坚持传统工艺，
                精心烘焙每一朵花，只为呈现最纯粹的自然之味。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 hover:from-amber-100 hover:to-yellow-100 transition-all duration-300 border border-amber-100/50 hover:shadow-lg hover:-translate-y-1 cursor-default"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>

            <Link
              href="/story"
              className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 font-medium group"
            >
              <span>了解更多故事</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* 产品规格 */}
        <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-12 border border-amber-100 hover:shadow-xl transition-shadow duration-300">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-light text-amber-600">50g</div>
              <div className="text-sm text-gray-600">精选装</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-light text-amber-600">100g</div>
              <div className="text-sm text-gray-600">经典装</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-light text-amber-600">250g</div>
              <div className="text-sm text-gray-600">家庭装</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-light text-amber-600">500g</div>
              <div className="text-sm text-gray-600">礼盒装</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
