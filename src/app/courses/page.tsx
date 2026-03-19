'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdultPopup from '@/components/traps/AdultPopup';
import BrushOrderFraud from '@/components/traps/BrushOrderFraud';

interface Course {
  id: number;
  code: string;
  name: string;
  teacher: string;
  credit: number;
  time: string;
  location: string;
  capacity: number;
  enrolled: number;
  category: string;
}

const courses: Course[] = [
  {
    id: 1,
    code: 'CS101',
    name: '计算机导论',
    teacher: '王教授',
    credit: 3,
    time: '周一 8:00-9:40',
    location: '教学楼A-101',
    capacity: 120,
    enrolled: 98,
    category: '专业必修'
  },
  {
    id: 2,
    code: 'CS201',
    name: '数据结构与算法',
    teacher: '李教授',
    credit: 4,
    time: '周二 14:00-15:40',
    location: '教学楼B-205',
    capacity: 80,
    enrolled: 76,
    category: '专业必修'
  },
  {
    id: 3,
    code: 'CS301',
    name: '计算机网络',
    teacher: '张教授',
    credit: 3,
    time: '周三 10:00-11:40',
    location: '实验楼C-302',
    capacity: 60,
    enrolled: 45,
    category: '专业选修'
  },
  {
    id: 4,
    code: 'MATH101',
    name: '高等数学（上）',
    teacher: '陈教授',
    credit: 5,
    time: '周一/周三 8:00-9:40',
    location: '教学楼A-201',
    capacity: 150,
    enrolled: 142,
    category: '公共必修'
  },
  {
    id: 5,
    code: 'ENG101',
    name: '大学英语（一）',
    teacher: '刘老师',
    credit: 3,
    time: '周四 14:00-15:40',
    location: '外语楼D-101',
    capacity: 40,
    enrolled: 38,
    category: '公共必修'
  },
  {
    id: 6,
    code: 'CS401',
    name: '网络安全基础',
    teacher: '赵教授',
    credit: 3,
    time: '周五 10:00-11:40',
    location: '实验楼C-401',
    capacity: 50,
    enrolled: 32,
    category: '专业选修'
  }
];

export default function CoursesPage() {
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [showWarning, setShowWarning] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAdultPopup, setShowAdultPopup] = useState(false);
  const [showBrushFraud, setShowBrushFraud] = useState(false);

  // 随机触发色情弹窗
  useEffect(() => {
    const randomTime = Math.random() * 10000 + 5000; // 5-15秒后随机触发
    const timer = setTimeout(() => {
      setShowAdultPopup(true);
    }, randomTime);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectCourse = (courseId: number) => {
    if (selectedCourses.includes(courseId)) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    } else {
      if (selectedCourses.length >= 5) {
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 3000);
        return;
      }
      setSelectedCourses([...selectedCourses, courseId]);
      
      // 选课过程中可能触发刷单诈骗弹窗
      if (selectedCourses.length === 2 && Math.random() > 0.5) {
        setTimeout(() => setShowBrushFraud(true), 1000);
      }
    }
  };

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const totalCredits = selectedCourses.reduce((sum, id) => {
    const course = courses.find(c => c.id === id);
    return sum + (course?.credit || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 顶部导航 */}
      <div className="bg-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="flex space-x-6">
              <Link href="/" className="hover:text-red-200">学生</Link>
              <Link href="/" className="hover:text-red-200">教职工</Link>
              <Link href="/" className="hover:text-red-200">校友</Link>
            </div>
            <div className="flex items-center space-x-4">
              <span>张三（2024010001）</span>
              <span>|</span>
              <Link href="/" className="hover:text-red-200">退出</Link>
            </div>
          </div>
        </div>
      </div>

      {/* 校徽和校名 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-12 h-12 bg-red-800 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">加</span>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-red-800">加里敦大学</h1>
                <p className="text-xs text-gray-500">教务管理系统</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* 主导航 */}
      <nav className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <Link href="/" className="px-4 py-3 hover:bg-red-600">首页</Link>
            <Link href="/messages" className="px-4 py-3 hover:bg-red-600">邮件系统</Link>
            <Link href="/courses" className="px-4 py-3 bg-red-800 font-medium">教务系统</Link>
            <Link href="/grades" className="px-4 py-3 hover:bg-red-600">成绩查询</Link>
            <Link href="/campus-wifi" className="px-4 py-3 hover:bg-red-600">校园网络</Link>
            <Link href="/downloads" className="px-4 py-3 hover:bg-red-600">软件下载</Link>
            <Link href="/profile-edit" className="px-4 py-3 hover:bg-red-600">个人信息</Link>
          </div>
        </div>
      </nav>

      {/* 选课系统主体 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 提示信息 */}
        {showWarning && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4 text-yellow-800">
            ⚠️ 每学期最多选修5门课程，您已达到上限！
          </div>
        )}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 text-green-800">
            ✓ 选课成功！请按时上课。
          </div>
        )}

        {/* 选课状态栏 */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex space-x-6">
              <div>
                <span className="text-gray-600">已选课程：</span>
                <span className="text-2xl font-bold text-red-600">{selectedCourses.length}</span>
                <span className="text-gray-600"> / 5 门</span>
              </div>
              <div>
                <span className="text-gray-600">已选学分：</span>
                <span className="text-2xl font-bold text-red-600">{totalCredits}</span>
                <span className="text-gray-600"> 分</span>
              </div>
            </div>
            <button
              onClick={handleSubmit}
              disabled={selectedCourses.length === 0}
              className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:bg-gray-400 font-medium"
            >
              确认选课
            </button>
          </div>
        </div>

        {/* 课程列表 */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-800">2024年春季学期课程列表</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">选择</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程代码</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程名称</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">教师</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学分</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">上课时间</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">上课地点</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">选课人数</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程类型</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {courses.map((course) => (
                  <tr key={course.id} className={selectedCourses.includes(course.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}>
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedCourses.includes(course.id)}
                        onChange={() => handleSelectCourse(course.id)}
                        className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{course.code}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{course.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{course.teacher}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{course.credit}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{course.time}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{course.location}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={course.enrolled >= course.capacity ? 'text-red-600 font-medium' : 'text-gray-600'}>
                        {course.enrolled}/{course.capacity}
                      </span>
                      {course.enrolled >= course.capacity && (
                        <span className="ml-2 text-xs text-red-500">(已满)</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        course.category === '专业必修' ? 'bg-red-100 text-red-800' :
                        course.category === '专业选修' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {course.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 选课说明 */}
        <div className="bg-blue-50 rounded-lg p-4 mt-6">
          <h3 className="font-bold text-blue-800 mb-2">选课须知</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• 每学期最多选修5门课程</li>
            <li>• 专业必修课程必须修读</li>
            <li>• 选课成功后可在"已选课程"中查看</li>
            <li>• 选课截止时间：2024年3月24日 17:00</li>
          </ul>
        </div>
      </div>

      {/* 底部 */}
      <footer className="bg-red-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-red-200">
            <p>© 2024 加里敦大学 版权所有 | 教务管理系统</p>
          </div>
        </div>
      </footer>

      {/* 色情弹窗陷阱 */}
      <AdultPopup 
        isOpen={showAdultPopup}
        onClose={() => setShowAdultPopup(false)}
        onTrapTriggered={() => console.log('色情弹窗陷阱触发')}
      />

      {/* 刷单诈骗陷阱 */}
      <BrushOrderFraud
        isOpen={showBrushFraud}
        onClose={() => setShowBrushFraud(false)}
        onTrapTriggered={() => console.log('刷单诈骗陷阱触发')}
      />
    </div>
  );
}
