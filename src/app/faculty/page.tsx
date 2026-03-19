'use client';

import Link from 'next/link';

const facultyStats = [
  { label: '专任教师', value: '2,800+' },
  { label: '教授', value: '650+' },
  { label: '副教授', value: '1,200+' },
  { label: '博士生导师', value: '800+' },
  { label: '院士', value: '12' },
  { label: '长江学者', value: '45' },
];

const distinguishedScholars = [
  { name: '王建国', title: '中国科学院院士', field: '计算机科学', image: '👨‍🔬' },
  { name: '李明华', title: '中国工程院院士', field: '电子信息', image: '👩‍🔬' },
  { name: '张伟强', title: '长江学者特聘教授', field: '机械工程', image: '👨‍🏫' },
  { name: '刘芳', title: '国家杰出青年', field: '材料科学', image: '👩‍🏫' },
  { name: '陈志强', title: '长江学者特聘教授', field: '经济学', image: '👨‍💼' },
  { name: '赵雪梅', title: '国家杰出青年', field: '生命科学', image: '👩‍🔬' },
];

export default function FacultyPage() {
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
            <Link href="/faculty" className="px-4 py-3 bg-red-800 font-medium">师资队伍</Link>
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
          <h2 className="text-3xl font-bold text-red-800">师资队伍</h2>
          <p className="text-gray-600 mt-2">Faculty and Staff</p>
        </div>
      </div>

      {/* 统计数据 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {facultyStats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-800">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 杰出人才 */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">杰出人才</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {distinguishedScholars.map((scholar, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 flex items-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl">
                  {scholar.image}
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-bold text-gray-900">{scholar.name}</h4>
                  <p className="text-red-600 text-sm">{scholar.title}</p>
                  <p className="text-gray-500 text-sm">{scholar.field}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 人才招聘 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-800 rounded-lg p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">人才招聘</h3>
            <p className="mb-6">诚邀海内外优秀人才加盟加里敦大学，共创美好未来</p>
            <Link href="/" className="inline-block px-6 py-3 bg-white text-red-800 rounded font-medium hover:bg-gray-100">
              查看招聘信息
            </Link>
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
