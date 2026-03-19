'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 顶部导航 */}
      <div className="bg-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="flex space-x-6">
              <Link href="/" className="hover:text-red-200">学生</Link>
              <Link href="/" className="hover:text-red-200">教职工</Link>
              <Link href="/" className="hover:text-red-200">校友</Link>
              <Link href="/" className="hover:text-red-200">访客</Link>
            </div>
            <div className="flex space-x-4">
              <span>中文</span>
              <span>|</span>
              <span>English</span>
            </div>
          </div>
        </div>
      </div>

      {/* 校徽和校名 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center">
            <div className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-2xl font-bold">加</span>
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-red-800">加里敦大学</h1>
              <p className="text-sm text-gray-600">Jialidun University</p>
              <p className="text-xs text-gray-500">厚德博学 · 求实创新</p>
            </div>
          </Link>
        </div>
      </div>

      {/* 主导航 */}
      <nav className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <Link href="/" className="px-4 py-3 hover:bg-red-600">首页</Link>
            <Link href="/about" className="px-4 py-3 bg-red-800 font-medium">学校概况</Link>
            <Link href="/departments" className="px-4 py-3 hover:bg-red-600">院系设置</Link>
            <Link href="/faculty" className="px-4 py-3 hover:bg-red-600">师资队伍</Link>
            <Link href="/courses" className="px-4 py-3 hover:bg-red-600">本科教学</Link>
            <Link href="/research" className="px-4 py-3 hover:bg-red-600">科学研究</Link>
            <Link href="/admissions" className="px-4 py-3 hover:bg-red-600">招生就业</Link>
            <Link href="/cooperation" className="px-4 py-3 hover:bg-red-600">合作交流</Link>
            <Link href="/messages" className="px-4 py-3 hover:bg-red-600">信息门户</Link>
          </div>
        </div>
      </nav>

      {/* 页面标题 */}
      <div className="bg-red-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-red-800">学校概况</h2>
          <p className="text-gray-600 mt-2">Overview of Jialidun University</p>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边导航 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 bg-red-800 text-white rounded-t-lg">
                <h3 className="font-bold">学校概况</h3>
              </div>
              <ul className="divide-y divide-gray-100">
                <li><Link href="/about" className="block px-4 py-3 text-red-800 bg-red-50 font-medium">学校简介</Link></li>
                <li><Link href="/about" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">现任领导</Link></li>
                <li><Link href="/about" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">历史沿革</Link></li>
                <li><Link href="/about" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">校园风光</Link></li>
                <li><Link href="/about" className="block px-4 py-3 text-gray-700 hover:bg-gray-50">组织机构</Link></li>
              </ul>
            </div>
          </div>

          {/* 主要内容 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">学校简介</h3>
              
              <div className="prose max-w-none text-gray-700 leading-relaxed">
                <p className="mb-4">
                  加里敦大学是一所教育部直属的全国重点大学，是国家"双一流"建设高校、"211工程"和"985工程优势学科创新平台"建设高校。学校始建于1952年，经过70多年的发展，已成为一所以工为主，理工结合，多学科协调发展的研究型大学。
                </p>
                
                <p className="mb-4">
                  学校坐落于北京市海淀区，占地面积2000余亩，建筑面积100余万平方米。校园环境优美，教学科研设施先进，图书馆藏书300余万册，是读书治学的理想园地。
                </p>

                <div className="my-8 p-6 bg-red-50 rounded-lg">
                  <h4 className="text-xl font-bold text-red-800 mb-4">办学规模</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-red-600">30000+</div>
                      <div className="text-sm text-gray-600">在校学生</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-red-600">3500+</div>
                      <div className="text-sm text-gray-600">教职工</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-red-600">25</div>
                      <div className="text-sm text-gray-600">学院</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-red-600">80+</div>
                      <div className="text-sm text-gray-600">本科专业</div>
                    </div>
                  </div>
                </div>

                <p className="mb-4">
                  学校坚持"厚德博学、求实创新"的校训，秉承"严谨治学、追求卓越"的办学理念，致力于培养具有社会责任感、创新精神和实践能力的高素质人才。学校毕业生就业率常年保持在95%以上，深受用人单位好评。
                </p>

                <p>
                  面向未来，加里敦大学将继续深化改革，开拓创新，努力建设成为特色鲜明、国内一流、国际知名的高水平研究型大学，为国家经济社会发展做出更大贡献。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <footer className="bg-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">联系方式</h4>
              <p className="text-sm text-red-200">地址：北京市海淀区加里敦路1号</p>
              <p className="text-sm text-red-200">邮编：100000</p>
              <p className="text-sm text-red-200">电话：010-12345678</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm text-red-200">
                <li><Link href="/about" className="hover:text-white">学校概况</Link></li>
                <li><Link href="/departments" className="hover:text-white">院系设置</Link></li>
                <li><Link href="/faculty" className="hover:text-white">师资队伍</Link></li>
                <li><Link href="/admissions" className="hover:text-white">招生就业</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">公共服务</h4>
              <ul className="space-y-2 text-sm text-red-200">
                <li><Link href="/courses" className="hover:text-white">教务系统</Link></li>
                <li><Link href="/messages" className="hover:text-white">信息门户</Link></li>
                <li><Link href="/library" className="hover:text-white">图书馆</Link></li>
                <li><Link href="/campus-wifi" className="hover:text-white">校园网络</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">关注我们</h4>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-red-800 rounded flex items-center justify-center">
                  <span className="text-xl">📱</span>
                </div>
                <div className="w-10 h-10 bg-red-800 rounded flex items-center justify-center">
                  <span className="text-xl">💬</span>
                </div>
                <div className="w-10 h-10 bg-red-800 rounded flex items-center justify-center">
                  <span className="text-xl">📺</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-red-800 mt-8 pt-4 text-center text-sm text-red-300">
            <p>© 2024 加里敦大学 版权所有 | 京ICP备12345678号</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
