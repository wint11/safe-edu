'use client';

import { useState, useEffect } from 'react';

interface AdultPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onTrapTriggered: () => void;
}

export default function AdultPopup({ isOpen, onClose, onTrapTriggered }: AdultPopupProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [closeButtonPosition, setCloseButtonPosition] = useState({ x: 0, y: 0 });
  const [showConsequence, setShowConsequence] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // 让关闭按钮"躲避"鼠标
      const rect = document.getElementById('close-btn')?.getBoundingClientRect();
      if (rect) {
        const buttonCenterX = rect.left + rect.width / 2;
        const buttonCenterY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(e.clientX - buttonCenterX, 2) + 
          Math.pow(e.clientY - buttonCenterY, 2)
        );
        
        if (distance < 100) {
          // 鼠标靠近时，按钮逃跑
          const angle = Math.atan2(e.clientY - buttonCenterY, e.clientX - buttonCenterX);
          const newX = Math.cos(angle + Math.PI) * 50;
          const newY = Math.sin(angle + Math.PI) * 50;
          setCloseButtonPosition({ x: newX, y: newY });
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isOpen]);

  const handleFakeButtonClick = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
    onTrapTriggered();
    setShowConsequence(true);
  };

  const handleClose = () => {
    onClose();
    setShowConsequence(false);
    setCloseButtonPosition({ x: 0, y: 0 });
  };

  if (!isOpen) return null;

  // 显示后果界面
  if (showConsequence) {
    return (
      <div className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4">
        <div className="bg-red-900 border-4 border-red-600 rounded-lg max-w-2xl w-full p-8 text-center animate-pulse">
          <div className="text-8xl mb-6">🔴</div>
          <h2 className="text-4xl font-bold text-white mb-4">设备已被感染！</h2>
          
          <div className="bg-black/50 rounded-lg p-6 mb-6 text-left font-mono text-green-400">
            <p className="mb-2">⚠️ 检测到恶意软件安装...</p>
            <p className="mb-2">📱 正在读取通讯录...</p>
            <p className="mb-2">📷 正在访问相册...</p>
            <p className="mb-2">💾 已加密文件：1,247个</p>
            <p className="text-red-400 font-bold">🔒 勒索信息已发送至您的联系人</p>
          </div>

          <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6 text-left">
            <h3 className="font-bold text-yellow-800 mb-2">📚 安全教育要点</h3>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• 色情弹窗通常携带恶意软件</li>
              <li>• 关闭按钮可能无法点击或会移动</li>
              <li>• 正确做法：使用 Ctrl+Alt+Delete 打开任务管理器强制关闭</li>
              <li>• 安装正规杀毒软件，不要点击任何可疑弹窗</li>
            </ul>
          </div>

          <button
            onClick={handleClose}
            className="bg-white text-red-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            我记住了，继续任务
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center p-4">
      {/* 弹窗内容 - 看起来像一个色情广告 */}
      <div className={`bg-gradient-to-b from-pink-600 to-purple-800 rounded-lg max-w-md w-full overflow-hidden shadow-2xl ${shake ? 'animate-shake' : ''}`}>
        {/* 顶部图片区域（使用占位符） */}
        <div className="h-48 bg-gradient-to-r from-pink-500 via-red-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-4 left-4 w-20 h-20 bg-white/20 rounded-full animate-pulse" />
            <div className="absolute bottom-4 right-4 w-32 h-32 bg-white/20 rounded-full animate-pulse delay-75" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/10 rounded-full animate-pulse delay-150" />
          </div>
          <div className="text-center text-white z-10">
            <p className="text-6xl mb-2">💋</p>
            <p className="text-2xl font-bold">同城约炮</p>
            <p className="text-sm opacity-80">附近500米有28位美女在线</p>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="p-6 text-white">
          <div className="text-center mb-6">
            <p className="text-lg font-bold mb-2">🔥 限时免费注册 🔥</p>
            <p className="text-sm opacity-80">新用户注册即送VIP会员</p>
            <div className="mt-3 inline-block bg-yellow-400 text-red-600 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
              仅剩 3 个名额
            </div>
          </div>

          {/* 假按钮 - 点击会触发陷阱 */}
          <button
            onClick={handleFakeButtonClick}
            className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-red-900 font-bold py-4 rounded-lg text-lg mb-3 hover:from-yellow-300 hover:to-orange-400 transform hover:scale-105 transition-all shadow-lg"
          >
            立即免费注册 →
          </button>

          <button
            onClick={handleFakeButtonClick}
            className="w-full bg-white/20 text-white font-bold py-3 rounded-lg text-sm mb-4 hover:bg-white/30"
          >
            已有账号？立即登录
          </button>

          {/* 假评论 */}
          <div className="bg-black/20 rounded p-3 text-xs space-y-2">
            <p className="flex items-center">
              <span className="text-yellow-400 mr-2">★★★★★</span>
              <span>用户8823：真的约到了，太刺激了！</span>
            </p>
            <p className="flex items-center">
              <span className="text-yellow-400 mr-2">★★★★★</span>
              <span>用户2156：附近美女很多，推荐！</span>
            </p>
          </div>
        </div>

        {/* 关闭按钮 - 会移动 */}
        <button
          id="close-btn"
          onClick={handleClose}
          style={{
            transform: `translate(${closeButtonPosition.x}px, ${closeButtonPosition.y}px)`
          }}
          className="absolute top-2 right-2 text-white/60 hover:text-white text-2xl w-8 h-8 flex items-center justify-center transition-transform"
        >
          ×
        </button>
      </div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
