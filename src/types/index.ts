// 用户类型定义
export interface User {
  id: number;
  studentId: string;
  name: string;
  password: string;
  email: string;
  phone: string;
  department: string;
  grade: string;
  role: 'student' | 'admin';
  createdAt: string;
}

// 任务类型定义
export interface Task {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hints: string[];
  flag: string;
  isCompleted: boolean;
}

// 用户任务进度
export interface UserProgress {
  userId: number;
  taskId: number;
  completedAt: string;
  attempts: number;
}

// 敏感信息（故意暴露的数据）
export interface SensitiveInfo {
  id: number;
  type: 'api_key' | 'password' | 'config' | 'backup';
  content: string;
  location: string;
  description: string;
}

// 攻击日志（用于教学复盘）
export interface AttackLog {
  id: number;
  userId: number;
  attackType: string;
  target: string;
  payload: string;
  timestamp: string;
  isSuccessful: boolean;
}
