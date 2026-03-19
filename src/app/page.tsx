'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import TimelineManager, { EventNotification } from '@/components/TimelineManager';
import AntiDebug from '@/components/AntiDebug';
import HackedWarning from '@/components/HackedWarning';
import Disclaimer from '@/components/Disclaimer';
import AdultPopup from '@/components/traps/AdultPopup';
import BrushOrderFraud from '@/components/traps/BrushOrderFraud';
import { TimelineEvent } from '@/config/timeline';
import { getCurrentMission, startMission } from '@/config/mission';

export default function Home() {
  const [currentEvent, setCurrentEvent] = useState<TimelineEvent | null>(null);
  const [showTimeline, setShowTimeline] = useState(false);
  const [antiDebugActive, setAntiDebugActive] = useState(false);
  const [showAdultPopup, setShowAdultPopup] = useState(false);
  const [showBrushFraud, setShowBrushFraud] = useState(false);
  const [missionStarted, setMissionStarted] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  useEffect(() => {
    // 检查当前任务状态
    const currentMission = getCurrentMission();
    if (currentMission) {
      setMissionStarted(true);
    }
  }, []);

  const handleDisclaimerAccept = () => {
    setDisclaimerAccepted(true);
  };

  const handleEventTrigger = (event: TimelineEvent) => {
    setCurrentEvent(event);
    
    // 根据事件类型执行不同操作
    switch (event.id) {
      case 'phishing_email_1':
      case 'phishing_email_2':
      case 'phishing_email_3':
        // 触发邮件到达事件
        console.log('新邮件到达:', event.name);
        break;
      case 'adult_popup':
        // 触发色情弹窗
        setShowAdultPopup(true);
        break;
      case 'brush_fraud':
        // 触发刷单诈骗
        setShowBrushFraud(true);
        break;
      case 'wifi_anomaly':
      case 'download_anomaly':
      case 'info_collection_trap':
        // 网站被入侵迹象越来越明显，激活反调试
        setAntiDebugActive(true);
        break;
      case 'truth_reveal':
        // 真相揭晓，关闭反调试
        setAntiDebugActive(false);
        console.log('真相揭晓！');
        break;
    }
  };

  const startCourse = () => {
    setShowTimeline(true);
    // 标记课程已开始
    localStorage.setItem('safeedu_course_started', 'true');
    // 自动开始第一个任务
    startMission('mission_1');
    setMissionStarted(true);
  };

  const handleTrapTriggered = (trapType: string) => {
    console.log('陷阱触发:', trapType);
    // 记录陷阱触发
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* 免责声明 - 首次访问时显示 */}
      {!disclaimerAccepted && <Disclaimer onAccept={handleDisclaimerAccept} />}

      {/* 反调试组件 - 在网站被"入侵"后激活 */}
      <AntiDebug isActive={antiDebugActive} />
      
      {/* 被入侵警告 */}
      <HackedWarning isActive={antiDebugActive} />

      {/* 色情弹窗陷阱 */}
      <AdultPopup 
        isOpen={showAdultPopup}
        onClose={() => setShowAdultPopup(false)}
        onTrapTriggered={() => handleTrapTriggered('adult_popup')}
      />

      {/* 刷单诈骗陷阱 */}
      <BrushOrderFraud
        isOpen={showBrushFraud}
        onClose={() => setShowBrushFraud(false)}
        onTrapTriggered={() => handleTrapTriggered('brush_fraud')}
      />

      {/* 时间线管理器 */}
      {showTimeline && (
        <TimelineManager 
          onEventTrigger={handleEventTrigger}
          isActive={showTimeline}
        />
      )}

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
            
            {/* 登录/课程按钮 */}
            <div className="flex items-center space-x-3">
              <Link
                href="/login"
                className="bg-slate-100 text-slate-700 px-5 py-2.5 rounded-lg font-medium hover:bg-slate-200 transition-all"
              >
                登录
              </Link>
              {!showTimeline ? (
                <button
                  onClick={startCourse}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white px-5 py-2.5 rounded-lg font-medium hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-lg transition-all"
                >
                  开始课程
                </button>
              ) : (
                <div className="bg-green-50 text-green-700 px-5 py-2.5 rounded-lg font-medium flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>课程进行中</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 主导航菜单 */}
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
              { name: '信息门户', href: '/messages', active: true },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-all ${
                  item.active 
                    ? 'bg-red-900 text-white' 
                    : 'hover:bg-red-600 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero区域 */}
      <section className="relative h-[400px] bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              欢迎访问<span className="text-red-400">加里敦大学</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-8">
              国家"双一流"建设高校 · 教育部直属重点大学
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/register" 
                className="bg-white text-red-700 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl"
              >
                新生入学
              </Link>
              <Link 
                href="/messages" 
                className="border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                信息门户
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 快速入口 */}
      <section className="bg-white shadow-sm -mt-8 relative z-10 mx-4 sm:mx-6 lg:mx-8 max-w-7xl lg:mx-auto rounded-xl">
        <div className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { name: '教务系统', icon: '📚', href: '/courses', color: 'bg-blue-50 text-blue-600' },
              { name: '邮件系统', icon: '📧', href: '/messages', color: 'bg-green-50 text-green-600' },
              { name: '图书馆', icon: '📖', href: '/library', color: 'bg-amber-50 text-amber-600' },
              { name: '校园网', icon: '📶', href: '/campus-wifi', color: 'bg-purple-50 text-purple-600' },
              { name: '成绩查询', icon: '📊', href: '/grades', color: 'bg-rose-50 text-rose-600' },
              { name: '软件下载', icon: '💿', href: '/downloads', color: 'bg-cyan-50 text-cyan-600' },
              { name: '个人信息', icon: '👤', href: '/profile-edit', color: 'bg-indigo-50 text-indigo-600' },
              { name: '校园卡', icon: '💳', href: '/campus-card', color: 'bg-emerald-50 text-emerald-600' },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex flex-col items-center p-4 rounded-xl hover:bg-slate-50 transition-all"
              >
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center text-2xl mb-2 group-hover:scale-110 transition-transform shadow-sm`}>
                  {item.icon}
                </div>
                <span className="text-sm text-slate-600 font-medium group-hover:text-slate-800">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 主要内容区域 */}
      <section className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 新闻动态 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-center space-x-2">
                  <span className="w-1 h-6 bg-red-600 rounded-full"></span>
                  <h3 className="text-lg font-bold text-slate-800">学校新闻</h3>
                </div>
                <Link href="/" className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center">
                  更多 
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {[
                    { title: '我校在第十二届全国大学生数学竞赛中取得优异成绩', date: '2024-03-15', tag: '学术' },
                    { title: '加里敦大学与清华大学签署战略合作协议', date: '2024-03-12', tag: '合作' },
                    { title: '2024年春季学期本科教学工作布置会召开', date: '2024-03-10', tag: '教学' },
                    { title: '我校教授团队在国际顶级期刊发表重要研究成果', date: '2024-03-08', tag: '科研' },
                    { title: '学校召开2024年全面从严治党工作会议', date: '2024-03-05', tag: '党建' },
                  ].map((news, index) => (
                    <div key={index} className="group flex items-start py-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 -mx-2 px-2 rounded-lg transition-colors">
                      <span className="inline-block px-2 py-0.5 bg-red-50 text-red-600 text-xs rounded font-medium mr-3 mt-0.5">
                        {news.tag}
                      </span>
                      <Link href="/" className="text-slate-700 hover:text-red-600 flex-1 line-clamp-1 transition-colors font-medium">
                        {news.title}
                      </Link>
                      <span className="text-sm text-slate-400 ml-4 whitespace-nowrap">{news.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 图片展示 */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h4 className="text-white font-bold text-lg mb-1">校园风光</h4>
                  <p className="text-blue-100 text-sm">探索美丽的加里敦校园</p>
                </div>
              </div>
              <div className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-800"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h4 className="text-white font-bold text-lg mb-1">学术资源</h4>
                  <p className="text-red-100 text-sm">丰富的学习资源和设施</p>
                </div>
              </div>
            </div>
          </div>

          {/* 侧边栏 */}
          <div className="space-y-6">
            {/* 通知公告 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-center space-x-2">
                  <span className="w-1 h-6 bg-amber-500 rounded-full"></span>
                  <h3 className="text-lg font-bold text-slate-800">通知公告</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {[
                    { title: '关于2024年春季学期选课的通知', date: '03-18' },
                    { title: '图书馆清明节开馆时间安排', date: '03-16' },
                    { title: '2024年本科生奖学金评定工作启动', date: '03-14' },
                    { title: '校园网维护通知', date: '03-12' },
                    { title: '关于举办2024年校园招聘会的通知', date: '03-10' },
                  ].map((notice, index) => (
                    <div key={index} className="group">
                      <Link href="/messages" className="text-slate-700 hover:text-red-600 text-sm font-medium line-clamp-2 transition-colors">
                        {notice.title}
                      </Link>
                      <span className="text-xs text-slate-400 mt-1 block">{notice.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 学术活动 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-center space-x-2">
                  <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                  <h3 className="text-lg font-bold text-slate-800">学术活动</h3>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {[
                    { title: '院士讲堂：人工智能的未来发展', date: '03-20', time: '14:00' },
                    { title: '青年学者论坛：新材料研究进展', date: '03-22', time: '09:00' },
                    { title: '国际学术会议：气候变化与可持续发展', date: '03-25', time: '08:30' },
                  ].map((event, index) => (
                    <div key={index} className="group p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                      <Link href="/" className="text-slate-700 hover:text-red-600 text-sm font-medium line-clamp-2 transition-colors">
                        {event.title}
                      </Link>
                      <div className="flex items-center mt-2 text-xs text-slate-400">
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {event.date}
                        <span className="mx-2">·</span>
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {event.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 快速统计 */}
            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 text-white">
              <h4 className="font-bold text-lg mb-4">学校概况</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">28</div>
                  <div className="text-red-200 text-sm">个学院</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">35000+</div>
                  <div className="text-red-200 text-sm">在校学生</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">2800+</div>
                  <div className="text-red-200 text-sm">专任教师</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">120</div>
                  <div className="text-red-200 text-sm">本科专业</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 底部信息 */}
      <footer className="bg-slate-900 text-slate-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">加</span>
                </div>
                <div>
                  <h4 className="font-bold text-white">加里敦大学</h4>
                  <p className="text-xs text-slate-400">Jialidun University</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                国家"双一流"建设高校<br />
                教育部直属重点大学
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">联系方式</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <svg className="w-4 h-4 mr-2 mt-0.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  北京市海淀区加里敦路1号
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  010-12345678
                </li>
                <li className="flex items-center">
                  <svg className="w-4 h-4 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@jialidun.edu.cn
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white transition-colors">学校概况</Link></li>
                <li><Link href="/departments" className="hover:text-white transition-colors">院系设置</Link></li>
                <li><Link href="/faculty" className="hover:text-white transition-colors">师资队伍</Link></li>
                <li><Link href="/admissions" className="hover:text-white transition-colors">招生就业</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">关注我们</h4>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span className="text-lg">📱</span>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span className="text-lg">💬</span>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span className="text-lg">📺</span>
                </a>
              </div>
              <div className="mt-4 text-xs text-slate-500">
                <p>扫码关注官方公众号</p>
                <p>获取最新校园资讯</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-10 pt-6 text-center text-sm text-slate-500">
            <p>© 2024 加里敦大学 版权所有 | 京ICP备12345678号-1</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
