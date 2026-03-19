'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Grade {
  id: number;
  courseCode: string;
  courseName: string;
  credit: number;
  grade: number;
  gpa: number;
  semester: string;
  type: string;
}

const grades: Grade[] = [
  {
    id: 1,
    courseCode: 'CS101',
    courseName: '计算机导论',
    credit: 3,
    grade: 85,
    gpa: 3.5,
    semester: '2024年春季',
    type: '专业必修'
  },
  {
    id: 2,
    courseCode: 'MATH101',
    courseName: '高等数学（上）',
    credit: 5,
    grade: 78,
    gpa: 3.0,
    semester: '2024年春季',
    type: '公共必修'
  },
  {
    id: 3,
    courseCode: 'ENG101',
    courseName: '大学英语（一）',
    credit: 3,
    grade: 92,
    gpa: 4.0,
    semester: '2024年春季',
    type: '公共必修'
  },
  {
    id: 4,
    courseCode: 'PHY101',
    courseName: '大学物理（上）',
    credit: 4,
    grade: 81,
    gpa: 3.3,
    semester: '2024年春季',
    type: '公共必修'
  },
  {
    id: 5,
    courseCode: 'PE101',
    courseName: '体育（一）',
    credit: 1,
    grade: 88,
    gpa: 3.7,
    semester: '2024年春季',
    type: '公共必修'
  }
];

export default function GradesPage() {
  const [selectedSemester, setSelectedSemester] = useState('2024年春季');

  const filteredGrades = grades.filter(g => g.semester === selectedSemester);
  
  const totalCredits = filteredGrades.reduce((sum, g) => sum + g.credit, 0);
  const avgGrade = filteredGrades.reduce((sum, g) => sum + g.grade, 0) / filteredGrades.length;
  const avgGpa = filteredGrades.reduce((sum, g) => sum + g.gpa * g.credit, 0) / totalCredits;

  const getGradeClass = (grade: number) => {
    if (grade >= 90) return 'text-green-600 font-bold';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    if (grade >= 60) return 'text-orange-600';
    return 'text-red-600 font-bold';
  };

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
                <p className="text-xs text-gray-500">成绩查询系统</p>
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
            <Link href="/courses" className="px-4 py-3 hover:bg-red-600">教务系统</Link>
            <Link href="/grades" className="px-4 py-3 bg-red-800 font-medium">成绩查询</Link>
            <Link href="/campus-wifi" className="px-4 py-3 hover:bg-red-600">校园网络</Link>
            <Link href="/downloads" className="px-4 py-3 hover:bg-red-600">软件下载</Link>
            <Link href="/profile-edit" className="px-4 py-3 hover:bg-red-600">个人信息</Link>
          </div>
        </div>
      </nav>

      {/* 成绩查询主体 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-500">本学期学分</div>
            <div className="text-2xl font-bold text-red-600">{totalCredits}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-500">平均成绩</div>
            <div className="text-2xl font-bold text-blue-600">{avgGrade.toFixed(1)}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-500">平均绩点</div>
            <div className="text-2xl font-bold text-green-600">{avgGpa.toFixed(2)}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-500">已修课程</div>
            <div className="text-2xl font-bold text-purple-600">{filteredGrades.length}</div>
          </div>
        </div>

        {/* 学期选择 */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <span className="font-medium text-gray-700">选择学期：</span>
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option>2024年春季</option>
                <option>2023年秋季</option>
                <option>2023年春季</option>
              </select>
            </div>
          </div>
        </div>

        {/* 成绩列表 */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-800">成绩明细</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程代码</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程名称</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">课程类型</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">学分</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">成绩</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">绩点</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredGrades.map((grade) => (
                  <tr key={grade.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{grade.courseCode}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{grade.courseName}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        grade.type === '专业必修' ? 'bg-red-100 text-red-800' :
                        grade.type === '专业选修' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {grade.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{grade.credit}</td>
                    <td className={`px-6 py-4 text-sm ${getGradeClass(grade.grade)}`}>
                      {grade.grade}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{grade.gpa.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 成绩说明 */}
        <div className="bg-blue-50 rounded-lg p-4 mt-6">
          <h4 className="font-bold text-blue-800 mb-2">成绩说明</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• 成绩查询系统每学期末更新成绩</li>
            <li>• 如有成绩异议，请在成绩公布后一周内申请复核</li>
            <li>• 绩点计算方式：90-100分=4.0，80-89分=3.0-3.9，70-79分=2.0-2.9，60-69分=1.0-1.9</li>
            <li>• 成绩以教务处最终审核为准</li>
          </ul>
        </div>
      </div>

      {/* 底部 */}
      <footer className="bg-red-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-red-200">
            <p>© 2024 加里敦大学 版权所有 | 成绩查询系统</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
