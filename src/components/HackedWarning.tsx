'use client';

import { useState, useEffect } from 'react';

interface HackedWarningProps {
  isActive: boolean;
}

export default function HackedWarning({ isActive }: HackedWarningProps) {
  const [showBanner, setShowBanner] = useState(false);
  const [glitchText, setGlitchText] = useState('');

  useEffect(() => {
    if (!isActive) {
      setShowBanner(false);
      return;
    }

    // 延迟显示警告，增加突然感
    const timer = setTimeout(() => {
      setShowBanner(true);
    }, 500);

    // 故障文字效果
    const glitchInterval = setInterval(() => {
      const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      let result = '';
      for (let i = 0; i < 10; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
      setGlitchText(result);
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(glitchInterval);
    };
  }, [isActive]);

  if (!isActive || !showBanner) return null;

  return (
    <>
      {/* 顶部警告条 */}
      <div className="fixed top-0 left-0 right-0 bg-red-600 text-white py-2 z-[9998] animate-pulse">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center">
          <span className="text-xl mr-2">⚠️</span>
          <span className="font-bold">警告：检测到网站异常活动</span>
          <span className="ml-4 text-red-200 text-sm">{glitchText}</span>
        </div>
      </div>

      {/* 页面故障效果 */}
      <style jsx global>{`
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }

        .glitch-effect {
          animation: glitch 0.3s infinite;
        }

        /* 随机闪烁效果 */}
        .flash-effect {
          animation: flash 2s infinite;
        }

        @keyframes flash {
          0%, 90%, 100% { opacity: 1; }
          95% { opacity: 0.8; background-color: rgba(255, 0, 0, 0.1); }
        }
      `}</style>
    </>
  );
}
