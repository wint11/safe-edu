'use client';

import { useEffect, useState, useCallback } from 'react';
import { 
  EVENTS, 
  TimelineEvent, 
  getTriggerTimeInMs, 
  TIMELINE_CONFIG,
  getSortedEvents 
} from '@/config/timeline';

interface TimelineManagerProps {
  onEventTrigger: (event: TimelineEvent) => void;
  onTimeUpdate?: (elapsedMinutes: number, progress: number) => void;
}

export default function TimelineManager({ onEventTrigger, onTimeUpdate }: TimelineManagerProps) {
  const [startTime] = useState<number>(Date.now());
  const [triggeredEvents, setTriggeredEvents] = useState<Set<string>>(new Set());
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  const totalDuration = TIMELINE_CONFIG.totalDuration[TIMELINE_CONFIG.mode];
  const scale = TIMELINE_CONFIG.timeScale[TIMELINE_CONFIG.mode];

  // 检查并触发事件
  const checkEvents = useCallback(() => {
    const now = Date.now();
    const elapsedMs = now - startTime;
    const elapsedMinutes = (elapsedMs / 1000 / 60) * scale;
    const progress = Math.min((elapsedMinutes / totalDuration) * 100, 100);

    setCurrentTime(elapsedMinutes);
    onTimeUpdate?.(elapsedMinutes, progress);

    // 检查每个事件是否应该触发
    EVENTS.forEach(event => {
      if (!triggeredEvents.has(event.id) && elapsedMinutes >= event.triggerTime) {
        console.log(`[Timeline] 触发事件: ${event.name} (${event.triggerTime}分钟)`);
        onEventTrigger(event);
        setTriggeredEvents(prev => new Set([...prev, event.id]));
      }
    });

    // 检查是否结束
    if (elapsedMinutes >= totalDuration) {
      setIsRunning(false);
    }
  }, [startTime, triggeredEvents, onEventTrigger, onTimeUpdate, totalDuration, scale]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(checkEvents, 1000); // 每秒检查一次
    return () => clearInterval(interval);
  }, [isRunning, checkEvents]);

  // 格式化显示时间
  const formatTime = (minutes: number): string => {
    const mins = Math.floor(minutes);
    const secs = Math.floor((minutes - mins) * 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 z-50 border-2 border-red-800">
      <div className="text-sm font-bold text-red-800 mb-2">
        ⏱️ 课程进度
      </div>
      <div className="w-48 h-2 bg-gray-200 rounded-full mb-2">
        <div 
          className="h-full bg-red-600 rounded-full transition-all duration-1000"
          style={{ width: `${Math.min((currentTime / totalDuration) * 100, 100)}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-600">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(totalDuration)}</span>
      </div>
      <div className="mt-2 text-xs text-gray-500">
        已触发: {triggeredEvents.size}/{EVENTS.length} 个事件
      </div>
      {TIMELINE_CONFIG.mode === 'development' && (
        <div className="mt-1 text-xs text-orange-500">
          ⚡ 测试模式 (加速{scale}倍)
        </div>
      )}
    </div>
  );
}

// 事件通知组件
export function EventNotification({ event, onClose }: { event: TimelineEvent; onClose: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!isVisible) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'email': return '📧';
      case 'system': return '⚠️';
      case 'reveal': return '🔍';
      case 'notification': return '📢';
      default: return '📌';
    }
  };

  return (
    <div className="fixed top-20 right-4 bg-white rounded-lg shadow-xl p-4 z-50 border-l-4 border-red-600 animate-slide-in">
      <div className="flex items-start">
        <span className="text-2xl mr-3">{getIcon(event.type)}</span>
        <div>
          <h4 className="font-bold text-gray-900">{event.name}</h4>
          <p className="text-sm text-gray-600 mt-1">{event.description}</p>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="ml-4 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
