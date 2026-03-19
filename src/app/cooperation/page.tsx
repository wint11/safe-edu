'use client';

import Link from 'next/link';

const partners = [
  { name: '清华大学', type: '国内合作', country: '中国' },
  { name: '北京大学', type: '国内合作', country: '中国' },
  { name: '麻省理工学院', type: '国际合作', country: '美国' },
  { name: '斯坦福大学', type: '国际合作', country: '美国' },
  { name: '剑桥大学', type: '国际合作', country: '英国' },
  { name: '东京大学', type: '国际合作', country: '日本' },
  { name: '新加坡国立大学', type: '国际合作', country: '新加坡' },
  { name: '悉尼大学', type: '国际合作', country: '澳大利亚' },
];

const exchangePrograms = [
  { name: '2+2联合培养', description: '两年国内+两年国外，获得双学位', students: '500+' },
  { name: '学期交换', description: '一学期海外学习经历', students: '800+' },
  { name: '暑期学校', description: '海外名校暑期课程', students: '1000+' },
  { name: '联合实验室', description: '国际合作科研平台', students: '200+' },
];

export default function CooperationPage() {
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
            <Link href="/about" className="px-4 py-3 hover:bg-red-600">学校概况</Link>
            <Link href="/departments" className="px-4 py-3 hover:bg-red-600">院系设置</Link>
            <Link href="/faculty" className="px-4 py-3 hover:bg-red-600">师资队伍</Link>
            <Link href="/courses" className="px-4 py-3 hover:bg-red-600">本科教学</Link>
            <Link href="/research" className="px-4 py-3 hover:bg-red-600">科学研究</Link>
            <Link href="/admissions" className="px-4 py-3 hover:bg-red-600">招生就业</Link>
            <Link href="/cooperation" className="px-4 py-3 bg-red-800 font-medium">合作交流</Link>
            <Link href="/messages" className="px-4 py-3 hover:bg-red-600">信息门户</Link>
          </div>
        </div>
      </nav>

      {/* 页面标题 */}
      <div className="bg-red-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-red-800">合作交流</h2>
          <p className="text-gray-600 mt-2">International Cooperation and Exchange</p>
        </div>
      </div>

      {/* 合作数据 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-3xl font-bold text-red-800">150+</div>
              <div className="text-sm text-gray-600 mt-1">合作伙伴</div>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-3xl font-bold text-red-800">50+</div>
              <div className="text-sm text-gray-600 mt-1">合作国家</div>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-3xl font-bold text-red-800">2000+</div>
              <div className="text-sm text-gray-600 mt-1">年度交流学生</div>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-3xl font-bold text-red-800">30+</div>
              <div className="text-sm text-gray-600 mt-1">联合实验室</div>
            </div>
          </div>
        </div>
      </div>

      {/* 交流项目 */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">交流项目</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {exchangePrograms.map((program, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 text-center">
                <div className="text-3xl mb-4">🌏</div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{program.name}</h4>
                <p className="text-sm text-gray-600 mb-4">{program.description}</p>
                <div className="text-red-600 font-bold">参与人数：{program.students}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 合作伙伴 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">合作伙伴</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {partners.map((partner, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🎓</div>
                <p className="font-medium text-gray-900">{partner.name}</p>
                <p className="text-xs text-gray-500">{partner.country}</p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs rounded ${
                  partner.type === '国际合作' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                }`}>
                  {partner.type}
                </span>
              </div>
            ))}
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
