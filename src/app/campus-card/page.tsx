'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function CampusCardPage() {
  const [balance] = useState(156.8);
  const [transactions] = useState([
    { id: 1, type: '消费', location: '第一食堂', amount: -15.5, time: '2024-03-18 12:30' },
    { id: 2, type: '消费', location: '超市', amount: -28.0, time: '2024-03-18 10:15' },
    { id: 3, type: '充值', location: '线上充值', amount: 200.0, time: '2024-03-17 18:20' },
    { id: 4, type: '消费', location: '图书馆打印', amount: -2.0, time: '2024-03-17 15:45' },
    { id: 5, type: '消费', location: '第二食堂', amount: -12.0, time: '2024-03-17 12:00' },
  ]);

  const services = [
    { name: '余额查询', icon: '💳' },
    { name: '在线充值', icon: '💰' },
    { name: '挂失解挂', icon: '🔒' },
    { name: '消费记录', icon: '📋' },
    { name: '密码修改', icon: '🔑' },
    { name: '卡片补办', icon: '🆕' },
  ];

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
            <Link href="/cooperation" className="px-4 py-3 hover:bg-red-600">合作交流</Link>
            <Link href="/messages" className="px-4 py-3 hover:bg-red-600">信息门户</Link>
          </div>
        </div>
      </nav>

      {/* 页面标题 */}
      <div className="bg-red-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-red-800">校园卡服务</h2>
          <p className="text-gray-600 mt-2">Campus Card Services</p>
        </div>
      </div>

      {/* 主要内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：卡片信息 */}
          <div className="lg:col-span-1">
            {/* 校园卡展示 */}
            <div className="bg-gradient-to-br from-red-800 to-red-600 rounded-xl p-6 text-white mb-6">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-red-200 text-sm">加里敦大学</p>
                  <p className="font-bold">校园一卡通</p>
                </div>
                <span className="text-3xl">💳</span>
              </div>
              <div className="mb-4">
                <p className="text-red-200 text-sm">卡号</p>
                <p className="text-lg tracking-wider">2024 0100 1234</p>
              </div>
              <div>
                <p className="text-red-200 text-sm">持卡人</p>
                <p className="text-xl font-bold">张三</p>
              </div>
            </div>

            {/* 余额 */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <p className="text-gray-600 text-sm mb-2">当前余额</p>
              <p className="text-4xl font-bold text-red-800">¥{balance.toFixed(2)}</p>
              <button className="w-full mt-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                立即充值
              </button>
            </div>

            {/* 快捷服务 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-bold text-gray-900 mb-4">快捷服务</h3>
              <div className="grid grid-cols-3 gap-3">
                {services.map((service, index) => (
                  <button
                    key={index}
                    className="p-3 text-center rounded hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-2xl mb-1">{service.icon}</div>
                    <div className="text-xs text-gray-600">{service.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧：消费记录 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="font-bold text-gray-900">最近消费记录</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          tx.type === '充值' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <span className="text-lg">{tx.type === '充值' ? '💰' : '💳'}</span>
                        </div>
                        <div className="ml-3">
                          <p className="font-medium text-gray-900">{tx.location}</p>
                          <p className="text-xs text-gray-500">{tx.time}</p>
                        </div>
                      </div>
                      <span className={`font-bold ${
                        tx.type === '充值' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {tx.type === '充值' ? '+' : ''}{tx.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-2 border border-gray-300 rounded text-gray-600 hover:bg-gray-50">
                  查看更多记录
                </button>
              </div>
            </div>

            {/* 使用说明 */}
            <div className="bg-yellow-50 rounded-lg p-6 mt-6">
              <h4 className="font-bold text-yellow-800 mb-2">💡 使用提示</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• 校园卡可用于食堂、超市、图书馆、门禁等场景</li>
                <li>• 请妥善保管卡片，丢失请及时挂失</li>
                <li>• 单次消费限额为100元，日累计限额500元</li>
                <li>• 充值后金额实时到账</li>
              </ul>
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
