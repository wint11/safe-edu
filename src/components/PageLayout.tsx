'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  showNav?: boolean;
}

export default function PageLayout({ children, title, showNav = true }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        {/* 顶部信息栏 */}
        <div className="bg-slate-900 text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-9 text-xs">
              <div className="flex space-x-6">
                <Link href="/" className="hover:text-white transition-colors">学生</Link>
                <Link href="/" className="hover:text-white transition-colors">教职工</Link>
                <Link href="/" className="hover:text-white transition-colors">校友</Link>
                <Link href="/" className="hover:text-white transition-colors">访客</Link>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-slate-400">中文</span>
                <span className="text-slate-600">|</span>
                <span className="hover:text-white cursor-pointer transition-colors">English</span>
              </div>
            </div>
          </div>
        </div>

        {/* Logo和主标题 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center group">
              <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white text-2xl font-bold">加</span>
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-slate-800 group-hover:text-red-600 transition-colors">加里敦大学</h1>
                <p className="text-sm text-slate-500">Jialidun University</p>
                <p className="text-xs text-slate-400">厚德博学 · 求实创新</p>
              </div>
            </Link>
            
            {/* 返回首页按钮 */}
            <Link
              href="/"
              className="bg-slate-100 text-slate-700 px-5 py-2.5 rounded-lg font-medium hover:bg-slate-200 transition-all flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>返回首页</span>
            </Link>
          </div>
        </div>
      </header>

      {/* 主导航菜单 */}
      {showNav && (
        <nav className="bg-gradient-to-r from-red-700 to-red-800 text-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1 overflow-x-auto">
              {[
                { name: '首页', href: '/' },
                { name: '学校概况', href: '/about' },
                { name: '院系设置', href: '/departments' },
                { name: '师资队伍', href: '/faculty' },
                { name: '本科教学', href: '/courses' },
                { name: '科学研究', href: '/research' },
                { name: '招生就业', href: '/admissions' },
                { name: '合作交流', href: '/cooperation' },
                { name: '信息门户', href: '/messages' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-3 text-sm font-medium whitespace-nowrap hover:bg-red-600 transition-all"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* 页面标题 */}
      {title && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
          </div>
        </div>
      )}

      {/* 主内容区域 */}
      <main className="flex-1">
        {children}
      </main>

      {/* 底部信息 */}
      <footer className="bg-slate-900 text-slate-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center mr-2">
                  <span className="text-white text-sm font-bold">加</span>
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">加里敦大学</h4>
                </div>
              </div>
              <p className="text-xs text-slate-400">
                国家"双一流"建设高校<br />
                教育部直属重点大学
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">联系方式</h4>
              <ul className="space-y-1 text-xs text-slate-400">
                <li>北京市海淀区加里敦路1号</li>
                <li>电话：010-12345678</li>
                <li>邮箱：info@jialidun.edu.cn</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3 text-sm">快速链接</h4>
              <ul className="space-y-1 text-xs">
                <li><Link href="/about" className="text-slate-400 hover:text-white transition-colors">学校概况</Link></li>
                <li><Link href="/courses" className="text-slate-400 hover:text-white transition-colors">教务系统</Link></li>
                <li><Link href="/messages" className="text-slate-400 hover:text-white transition-colors">信息门户</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-6 pt-4 text-center text-xs text-slate-500">
            <p>© 2024 加里敦大学 版权所有 | 京ICP备12345678号-1</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
