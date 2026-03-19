'use client';

import { useEffect, useState } from 'react';

interface AntiDebugProps {
  isActive: boolean;
}

export default function AntiDebug({ isActive }: AntiDebugProps) {
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    // 禁用右键菜单
    const disableContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2000);
      return false;
    };

    // 禁用F12、Ctrl+Shift+I、Ctrl+Shift+J、Ctrl+U
    const disableDevToolsKeys = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault();
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 2000);
        return false;
      }

      // Ctrl+Shift+I 或 Ctrl+Shift+J
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault();
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 2000);
        return false;
      }

      // Ctrl+U (查看源代码)
      if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
        e.preventDefault();
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 2000);
        return false;
      }
    };

    // 检测开发者工具是否打开
    let devToolsOpen = false;
    const threshold = 160;
    
    const detectDevTools = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      
      if (widthThreshold || heightThreshold) {
        if (!devToolsOpen) {
          devToolsOpen = true;
          // 开发者工具被打开时的处理
          console.clear();
          console.log('%c⚠️ 警告', 'color: red; font-size: 24px; font-weight: bold;');
          console.log('%c检测到非法调试行为', 'color: orange; font-size: 16px;');
          
          // 可以在这里添加更多反制措施
          // 例如：跳转到空白页、显示警告等
        }
      } else {
        devToolsOpen = false;
      }
    };

    // 使用 debugger 语句干扰调试
    const antiDebugLoop = () => {
      if (isActive) {
        // 在开发者工具打开时，这会造成断点
        // 正常使用不会触发
        const start = performance.now();
        debugger;
        const end = performance.now();
        
        // 如果debugger执行时间过长，说明开发者工具可能被打开
        if (end - start > 100) {
          console.clear();
        }
      }
      requestAnimationFrame(antiDebugLoop);
    };

    // 禁用控制台输出（覆盖console方法）
    const disableConsole = () => {
      const noop = () => {};
      const methods = ['log', 'info', 'warn', 'error', 'debug', 'table', 'group', 'groupEnd'];
      methods.forEach(method => {
        (console as any)[method] = noop;
      });
    };

    // 添加事件监听
    document.addEventListener('contextmenu', disableContextMenu);
    document.addEventListener('keydown', disableDevToolsKeys);
    window.addEventListener('resize', detectDevTools);
    
    // 启动反调试循环
    const animationId = requestAnimationFrame(antiDebugLoop);

    // 定时检测开发者工具
    const intervalId = setInterval(detectDevTools, 1000);

    // 禁用控制台（延迟执行，确保页面加载完成）
    setTimeout(disableConsole, 1000);

    // 清理函数
    return () => {
      document.removeEventListener('contextmenu', disableContextMenu);
      document.removeEventListener('keydown', disableDevToolsKeys);
      window.removeEventListener('resize', detectDevTools);
      cancelAnimationFrame(animationId);
      clearInterval(intervalId);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <>
      {/* 调试警告弹窗 */}
      {showWarning && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-red-800 text-white px-6 py-3 rounded-lg shadow-xl z-[9999] animate-pulse">
          <div className="flex items-center space-x-2">
            <span className="text-xl">⚠️</span>
            <span className="font-medium">此功能已被禁用</span>
          </div>
        </div>
      )}

      {/* 页面上的微妙变化 - 暗示网站被入侵 */}
      <style jsx global>{`
        /* 禁用文本选择 */
        * {
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
          user-select: none !important;
        }
        
        /* 输入框允许选择 */
        input, textarea {
          -webkit-user-select: text !important;
          -moz-user-select: text !important;
          -ms-user-select: text !important;
          user-select: text !important;
        }
      `}</style>
    </>
  );
}

// 检测开发者工具的Hook
export function useDevToolsDetection() {
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);

  useEffect(() => {
    const threshold = 160;
    
    const detect = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      setIsDevToolsOpen(widthThreshold || heightThreshold);
    };

    window.addEventListener('resize', detect);
    const interval = setInterval(detect, 500);

    return () => {
      window.removeEventListener('resize', detect);
      clearInterval(interval);
    };
  }, []);

  return isDevToolsOpen;
}
