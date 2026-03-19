// 事件时间线配置
// 开发测试模式：3分钟内触发所有事件
// 生产模式：30分钟（课堂教学时长）

export const TIMELINE_CONFIG = {
  // 模式切换：'development' | 'production'
  mode: 'development' as const,
  
  // 时间缩放比例
  // development: 1分钟 = 10分钟课堂时间
  // production: 1分钟 = 1分钟实际时间
  timeScale: {
    development: 10,
    production: 1
  },
  
  // 总时长（分钟）
  totalDuration: {
    development: 3,
    production: 30
  }
};

// 事件定义
export interface TimelineEvent {
  id: string;
  name: string;
  // 触发时间（相对于开始的时间，分钟）
  triggerTime: number;
  description: string;
  type: 'email' | 'system' | 'notification' | 'reveal';
}

// 事件时间线
export const EVENTS: TimelineEvent[] = [
  // Phase 1: 正常校园体验 (0-20%)
  {
    id: 'start',
    name: '课程开始',
    triggerTime: 0,
    description: '学生进入加里敦大学信息门户，体验正常校园网站功能',
    type: 'system'
  },
  
  // Phase 2: 钓鱼邮件开始出现 (20-40%)
  {
    id: 'phishing_email_1',
    name: '钓鱼邮件：学籍核对',
    triggerTime: 0.6, // 开发模式：第36秒
    description: '收到"教务0处"发来的学籍信息核对通知',
    type: 'email'
  },
  {
    id: 'phishing_email_2',
    name: '钓鱼邮件：WiFi重置',
    triggerTime: 0.9, // 开发模式：第54秒
    description: '收到"校园网服务中心"发来的密码重置通知',
    type: 'email'
  },
  {
    id: 'phishing_email_3',
    name: '钓鱼邮件：奖学金',
    triggerTime: 1.2, // 开发模式：第72秒
    description: '收到"奖学金评定委员会"发来的获奖通知',
    type: 'email'
  },
  
  // Phase 3: 系统异常加剧 (40-70%)
  {
    id: 'wifi_anomaly',
    name: 'WiFi异常',
    triggerTime: 1.5, // 开发模式：第90秒
    description: '校园WiFi页面出现可疑开放网络',
    type: 'system'
  },
  {
    id: 'download_anomaly',
    name: '软件下载异常',
    triggerTime: 1.8, // 开发模式：第108秒
    description: '软件下载中心出现破解版软件',
    type: 'system'
  },
  {
    id: 'info_collection',
    name: '信息收集陷阱',
    triggerTime: 2.1, // 开发模式：第126秒
    description: '个人信息页面要求填写敏感信息',
    type: 'system'
  },
  
  // Phase 4: 真相揭晓 (70-100%)
  {
    id: 'truth_reveal',
    name: '真相揭晓',
    triggerTime: 2.7, // 开发模式：第162秒
    description: '收到教务处真实邮件，揭示网络安全演练',
    type: 'reveal'
  },
  {
    id: 'lesson_summary',
    name: '课程总结',
    triggerTime: 2.9, // 开发模式：第174秒
    description: '总结网络安全知识和防范技巧',
    type: 'notification'
  }
];

// 获取当前模式下的实际触发时间（毫秒）
export function getTriggerTimeInMs(event: TimelineEvent): number {
  const scale = TIMELINE_CONFIG.timeScale[TIMELINE_CONFIG.mode];
  return event.triggerTime * 60 * 1000 / scale;
}

// 获取所有事件（按时间排序）
export function getSortedEvents(): TimelineEvent[] {
  return [...EVENTS].sort((a, b) => a.triggerTime - b.triggerTime);
}

// 获取下一个待触发的事件
export function getNextEvent(currentTimeMinutes: number): TimelineEvent | null {
  const sortedEvents = getSortedEvents();
  return sortedEvents.find(event => event.triggerTime > currentTimeMinutes) || null;
}

// 获取已触发的事件
export function getTriggeredEvents(currentTimeMinutes: number): TimelineEvent[] {
  return EVENTS.filter(event => event.triggerTime <= currentTimeMinutes);
}
