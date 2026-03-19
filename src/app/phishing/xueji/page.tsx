'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function XuejiPhishingPage() {
  const [formData, setFormData] = useState({
    studentId: '',
    idCard: '',
    bankCard: '',
    address: '',
    phone: ''
  });
  const [showHackedScreen, setShowHackedScreen] = useState(false);
  const [hackedStep, setHackedStep] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [glitchText, setGlitchText] = useState('');
  const [mouseLocked, setMouseLocked] = useState(false);

  // 模拟黑客文字效果
  useEffect(() => {
    if (!showHackedScreen) return;

    const messages = [
      '正在连接远程服务器...',
      '数据库访问权限获取成功',
      '正在下载用户数据...',
      '检测到敏感信息：身份证号、银行卡号',
      '数据包加密完成',
      '正在上传至暗网服务器...',
      '您的身份信息已被记录',
      '警告：您的账户存在异常登录'
    ];

    let msgIndex = 0;
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (msgIndex >= messages.length) {
        clearInterval(typeInterval);
        return;
      }

      const currentMsg = messages[msgIndex];
      if (charIndex <= currentMsg.length) {
        setTypedText(prev => prev + currentMsg[charIndex]);
        charIndex++;
      } else {
        setTypedText(prev => prev + '\n');
        msgIndex++;
        charIndex = 0;
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [showHackedScreen]);

  // 故障文字效果
  useEffect(() => {
    if (!showHackedScreen) return;

    const glitchInterval = setInterval(() => {
      const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
      let result = '';
      for (let i = 0; i < 20; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
      setGlitchText(result);
    }, 100);

    return () => clearInterval(glitchInterval);
  }, [showHackedScreen]);

  // 模拟鼠标失控
  useEffect(() => {
    if (!mouseLocked) return;

    const handleMouseMove = (e: MouseEvent) => {
      // 随机偏移鼠标位置
      const offsetX = (Math.random() - 0.5) * 50;
      const offsetY = (Math.random() - 0.5) * 50;
      
      // 尝试移动鼠标（实际上无法真正控制，但可以改变光标样式）
      document.body.style.cursor = 'none';
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.style.cursor = 'default';
    };
  }, [mouseLocked]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowHackedScreen(true);
    setMouseLocked(true);
    
    // 逐步展示被黑效果
    setTimeout(() => setHackedStep(1), 500);
    setTimeout(() => setHackedStep(2), 2000);
    setTimeout(() => setHackedStep(3), 4000);
    setTimeout(() => setHackedStep(4), 6000);
  };

  // 被黑后的全屏效果
  if (showHackedScreen) {
    return (
      <div className="fixed inset-0 bg-black z-[9999] overflow-hidden">
        {/* 扫描线效果 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="h-full w-full animate-scan-line" 
               style={{
                 background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.03) 2px, rgba(0,255,0,0.03) 4px)'
               }} 
          />
        </div>

        {/* 主要内容 */}
        <div className="relative h-full flex flex-col items-center justify-center p-8">
          {/* 警告图标 */}
          <div className="text-8xl mb-8 animate-pulse text-red-600">
            ☠️
          </div>

          {/* 大标题 */}
          <h1 className="text-5xl md:text-7xl font-bold text-red-600 mb-4 text-center animate-pulse">
            系统已被入侵
          </h1>
          
          <p className="text-2xl text-red-400 mb-8 font-mono">
            {glitchText}
          </p>

          {/* 终端风格的信息展示 */}
          <div className="bg-gray-900 border-2 border-red-600 rounded-lg p-6 max-w-3xl w-full font-mono text-sm md:text-base">
            <div className="flex items-center mb-4 border-b border-gray-700 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500 mr-2" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2" />
              <div className="w-3 h-3 rounded-full bg-green-500 mr-2" />
              <span className="text-gray-400 ml-2">root@hacked-system:~#</span>
            </div>
            
            <div className="text-green-400 whitespace-pre-line">
              {typedText}
              <span className="animate-pulse">_</span>
            </div>

            {hackedStep >= 2 && (
              <div className="mt-4 p-4 bg-red-900/30 border border-red-600 rounded">
                <p className="text-red-400 font-bold mb-2">⚠️ 已获取的敏感信息：</p>
                <ul className="text-red-300 space-y-1 text-sm">
                  <li>• 姓名：{formData.studentId ? '张*' : '[等待输入...]'}</li>
                  <li>• 身份证号：{formData.idCard || '[等待输入...]'}</li>
                  <li>• 银行卡号：{formData.bankCard || '[等待输入...]'}</li>
                  <li>• 手机号：{formData.phone || '[等待输入...]'}</li>
                  <li>• 家庭住址：{formData.address ? '已记录' : '[等待输入...]'}</li>
                </ul>
              </div>
            )}

            {hackedStep >= 3 && (
              <div className="mt-4">
                <div className="w-full bg-gray-800 rounded-full h-4 mb-2">
                  <div className="bg-red-600 h-4 rounded-full animate-progress" style={{width: '87%'}} />
                </div>
                <p className="text-red-400 text-center">数据上传进度: 87%</p>
              </div>
            )}

            {hackedStep >= 4 && (
              <div className="mt-6 text-center">
                <p className="text-red-500 text-xl font-bold mb-4 animate-pulse">
                  🔴 您的身份信息已被打包出售
                </p>
                <p className="text-yellow-500 text-lg">
                  预计损失：¥50,000 - ¥200,000
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  买家IP：192.168.***.*** | 地点：境外服务器
                </p>
              </div>
            )}
          </div>

          {/* 倒计时 */}
          <div className="mt-8 text-center">
            <p className="text-red-500 text-lg mb-2">系统将在以下时间后锁定：</p>
            <div className="text-4xl font-mono text-red-600 font-bold">
              00:{String(59 - Math.floor(hackedStep * 10)).padStart(2, '0')}:{String(59 - Math.floor(hackedStep * 5)).padStart(2, '0')}
            </div>
          </div>

          {/* 返回按钮 */}
          {hackedStep >= 4 && (
            <Link 
              href="/messages"
              className="mt-8 px-8 py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors animate-pulse"
            >
              ⚠️ 查看安全教育提示
            </Link>
          )}
        </div>

        {/* 全屏闪烁效果 */}
        <div className="absolute inset-0 pointer-events-none animate-flash-overlay" />

        <style jsx global>{`
          @keyframes scan-line {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }
          
          .animate-scan-line {
            animation: scan-line 3s linear infinite;
          }

          @keyframes flash-overlay {
            0%, 90%, 100% { opacity: 0; }
            95% { opacity: 0.3; background-color: rgba(255, 0, 0, 0.2); }
          }

          .animate-flash-overlay {
            animation: flash-overlay 2s infinite;
          }

          @keyframes progress {
            0% { width: 0%; }
            100% { width: 87%; }
          }

          .animate-progress {
            animation: progress 3s ease-out forwards;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 伪造的顶部导航 - 几乎和真的一样 */}
      <div className="bg-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="flex space-x-6">
              <Link href="/" className="hover:text-red-200">学生</Link>
              <Link href="/" className="hover:text-red-200">教职工</Link>
              <Link href="/" className="hover:text-red-200">校友</Link>
              <Link href="/" className="hover:text-red-200">访客</Link>
            </div>
            <div className="flex items-center space-x-4">
              <span>张三（2024010001）</span>
              <span>|</span>
              <Link href="/" className="hover:text-red-200">退出</Link>
            </div>
          </div>
        </div>
      </div>

      {/* 伪造的校徽区域 - 细节略有不同 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-2xl font-bold">加</span>
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-red-800">加里敦大学</h1>
                <p className="text-sm text-gray-600">Jialidun University</p>
                <p className="text-xs text-gray-500">学籍信息管理系统</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">系统时间：2024-03-18</p>
              <p className="text-xs text-red-600 font-bold">⚠️ 紧急通知待处理</p>
            </div>
          </div>
        </div>
      </div>

      {/* 伪造的导航 */}
      <nav className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <Link href="/" className="px-4 py-3 hover:bg-red-600">首页</Link>
            <Link href="/" className="px-4 py-3 hover:bg-red-600">信息查询</Link>
            <Link href="/" className="px-4 py-3 bg-red-800 font-medium">学籍核对</Link>
            <Link href="/" className="px-4 py-3 hover:bg-red-600">成绩管理</Link>
            <Link href="/" className="px-4 py-3 hover:bg-red-600">课程选修</Link>
          </div>
        </div>
      </nav>

      {/* 主体内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto">
          {/* 紧急通知横幅 */}
          <div className="bg-red-50 border-l-4 border-red-600 p-4 mb-6">
            <div className="flex items-start">
              <span className="text-2xl mr-3">🚨</span>
              <div>
                <h3 className="font-bold text-red-800">学籍信息紧急核对通知</h3>
                <p className="text-red-600 text-sm mt-1">
                  根据教育部2024年3月15日下发的《关于加强高校学籍信息管理的紧急通知》，
                  所有在籍学生必须在<span className="font-bold underline">24小时内</span>完成学籍信息核对。
                  逾期未核对将影响毕业资格审核和学位证书发放！
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">学籍信息核对</h2>
              <p className="text-red-600 mt-2 text-sm">
                ⏰ 剩余时间：23小时42分钟 | 状态：<span className="font-bold text-red-700">待处理</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>提示：</strong>请仔细核对以下信息，确保与身份证信息完全一致。
                  信息将用于毕业证书制作、学位认证等重要用途，一旦提交无法修改！
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  学号 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                  placeholder="请输入学号"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  身份证号 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.idCard}
                  onChange={(e) => setFormData({...formData, idCard: e.target.value})}
                  placeholder="请输入18位身份证号"
                  maxLength={18}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">用于学籍验证和毕业证书制作</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  银行卡号 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.bankCard}
                  onChange={(e) => setFormData({...formData, bankCard: e.target.value})}
                  placeholder="请输入银行卡号"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">用于发放奖学金、助学金和退费</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  家庭住址 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="请输入详细家庭住址（省市区街道门牌号）"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">用于档案管理和紧急联系</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  手机号码 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="请输入手机号码"
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
              </div>

              <div className="bg-red-50 border border-red-200 rounded p-4">
                <label className="flex items-start">
                  <input type="checkbox" className="mt-1 mr-2" required />
                  <span className="text-sm text-red-800">
                    本人确认以上信息真实准确，如有错误愿意承担相应责任。
                    同意学校将以上信息用于学籍管理、证书制作、奖助学金发放等用途。
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-red-600 text-white rounded-lg font-bold text-lg hover:bg-red-700 transition-colors shadow-lg"
              >
                提交核对
              </button>

              <p className="text-center text-xs text-gray-500">
                如遇问题请联系教务处：010-87654321（工作日 8:30-17:30）
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* 伪造的底部 */}
      <footer className="bg-red-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm">
            <p>© 2024 加里敦大学 版权所有 | 教务处学籍管理科</p>
            <p className="text-red-300 mt-1">技术支持：校园信息化办公室</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
