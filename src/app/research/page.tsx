'use client';

import Link from 'next/link';

const researchStats = [
  { label: '国家级科研平台', value: '8' },
  { label: '省部级科研平台', value: '35' },
  { label: '年度科研经费', value: '15亿+' },
  { label: '发明专利授权', value: '1200+' },
  { label: 'SCI论文', value: '3000+' },
  { label: '国家科技奖', value: '25' },
];

const researchAreas = [
  { name: '人工智能与大数据', description: '机器学习、深度学习、数据挖掘、智能系统', projects: '45' },
  { name: '新能源材料', description: '太阳能电池、储能材料、氢能技术', projects: '32' },
  { name: '生物医药', description: '新药研发、基因工程、医疗器械', projects: '28' },
  { name: '智能制造', description: '工业机器人、自动化系统、精密制造', projects: '38' },
  { name: '环境保护', description: '污染治理、生态修复、环境监测', projects: '25' },
  { name: '金融科技', description: '区块链、量化交易、风险管理', projects: '20' },
];

const achievements = [
  { title: '国家自然科学奖二等奖', year: '2023', field: '材料科学' },
  { title: '国家技术发明奖一等奖', year: '2022', field: '工程技术' },
  { title: '国家科技进步奖二等奖', year: '2023', field: '信息技术' },
  { title: '国际顶尖期刊论文', year: '2024', field: '生命科学' },
];

export default function ResearchPage() {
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
            <Link href="/research" className="px-4 py-3 bg-red-800 font-medium">科学研究</Link>
            <Link href="/admissions" className="px-4 py-3 hover:bg-red-600">招生就业</Link>
            <Link href="/cooperation" className="px-4 py-3 hover:bg-red-600">合作交流</Link>
            <Link href="/messages" className="px-4 py-3 hover:bg-red-600">信息门户</Link>
          </div>
        </div>
      </nav>

      {/* 页面标题 */}
      <div className="bg-red-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-red-800">科学研究</h2>
          <p className="text-gray-600 mt-2">Research and Innovation</p>
        </div>
      </div>

      {/* 统计数据 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {researchStats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-800">{stat.value}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 研究方向 */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">重点研究方向</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <h4 className="text-lg font-bold text-red-800 mb-2">{area.name}</h4>
                <p className="text-gray-600 text-sm mb-4">{area.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">在研项目</span>
                  <span className="text-lg font-bold text-red-600">{area.projects}项</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 科研成果 */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">近期科研成果</h3>
          <div className="bg-red-50 rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center bg-white rounded-lg p-4">
                  <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center text-white text-xl">
                    🏆
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{achievement.title}</h4>
                    <p className="text-sm text-gray-500">{achievement.year} · {achievement.field}</p>
                  </div>
                </div>
              ))}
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
