'use client';

import Link from 'next/link';

const departments = [
  { name: '计算机科学与技术学院', code: 'CS', majors: ['计算机科学与技术', '软件工程', '人工智能', '数据科学与大数据技术'] },
  { name: '电子信息工程学院', code: 'EE', majors: ['电子信息工程', '通信工程', '微电子科学与工程'] },
  { name: '机械工程学院', code: 'ME', majors: ['机械工程', '机械设计制造及其自动化', '车辆工程'] },
  { name: '经济管理学院', code: 'EM', majors: ['经济学', '金融学', '工商管理', '会计学'] },
  { name: '理学院', code: 'SC', majors: ['数学与应用数学', '物理学', '应用化学'] },
  { name: '人文与社会科学学院', code: 'HS', majors: ['汉语言文学', '历史学', '哲学', '社会学'] },
  { name: '外国语学院', code: 'FL', majors: ['英语', '日语', '法语', '德语'] },
  { name: '建筑与艺术学院', code: 'AA', majors: ['建筑学', '城乡规划', '工业设计', '视觉传达设计'] },
  { name: '土木工程学院', code: 'CE', majors: ['土木工程', '建筑环境与能源应用工程', '给排水科学与工程'] },
  { name: '材料科学与工程学院', code: 'MS', majors: ['材料科学与工程', '高分子材料与工程', '材料成型及控制工程'] },
  { name: '生命科学学院', code: 'LS', majors: ['生物科学', '生物技术', '生物工程'] },
  { name: '环境与能源学院', code: 'EE', majors: ['环境工程', '能源与动力工程', '新能源科学与工程'] },
];

export default function DepartmentsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 顶部导航 */}
      <div className="bg-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            <div className="flex space-x-6">
              <Link href="/" className="hover:text-red-200">学生</Link>
              <Link href="/" className="hover:text-red-200">教职工</Link>
              <Link href="/" className="hover:text-red-200">校友</Link>
              <Link href="/" className="hover:text-red-200">访客</Link>
            </div>
            <div className="flex space-x-4">
              <span>中文</span>
              <span>|</span>
              <span>English</span>
            </div>
          </div>
        </div>
      </div>

      {/* 校徽和校名 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center">
            <div className="w-16 h-16 bg-red-800 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-2xl font-bold">加</span>
            </div>
            <div className="ml-4">
              <h1 className="text-2xl font-bold text-red-800">加里敦大学</h1>
              <p className="text-sm text-gray-600">Jialidun University</p>
              <p className="text-xs text-gray-500">厚德博学 · 求实创新</p>
            </div>
          </Link>
        </div>
      </div>

      {/* 主导航 */}
      <nav className="bg-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <Link href="/" className="px-4 py-3 hover:bg-red-600">首页</Link>
            <Link href="/about" className="px-4 py-3 hover:bg-red-600">学校概况</Link>
            <Link href="/departments" className="px-4 py-3 bg-red-800 font-medium">院系设置</Link>
            <Link href="/faculty" className="px-4 py-3 hover:bg-red-600">师资队伍</Link>
            <Link href="/courses" className="px-4 py-3 hover:bg-red-600">本科教学</Link>
            <Link href="/research" className="px-4 py-3 hover:bg-red-600">科学研究</Link>
            <Link href="/admissions" className="px-4 py-3 hover:bg-red-600">招生就业</Link>
            <Link href="/cooperation" className="px-4 py-3 hover:bg-red-600">合作交流</Link>
            <Link href="/messages" className="px-4 py-3 hover:bg-red-600">信息门户</Link>
          </div>
        </div>
      </nav>

      {/* 页面标题 */}
      <div className="bg-red-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-red-800">院系设置</h2>
          <p className="text-gray-600 mt-2">Schools and Departments</p>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-red-800 font-bold">{dept.code}</span>
                </div>
                <h3 className="ml-3 text-lg font-bold text-gray-900">{dept.name}</h3>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium">开设专业：</p>
                <div className="flex flex-wrap gap-2">
                  {dept.majors.map((major, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {major}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link href="/departments" className="text-red-600 text-sm hover:underline">
                  了解更多 →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部 */}
      <footer className="bg-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">联系方式</h4>
              <p className="text-sm text-red-200">地址：北京市海淀区加里敦路1号</p>
              <p className="text-sm text-red-200">邮编：100000</p>
              <p className="text-sm text-red-200">电话：010-12345678</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm text-red-200">
                <li><Link href="/about" className="hover:text-white">学校概况</Link></li>
                <li><Link href="/departments" className="hover:text-white">院系设置</Link></li>
                <li><Link href="/faculty" className="hover:text-white">师资队伍</Link></li>
                <li><Link href="/admissions" className="hover:text-white">招生就业</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">公共服务</h4>
              <ul className="space-y-2 text-sm text-red-200">
                <li><Link href="/courses" className="hover:text-white">教务系统</Link></li>
                <li><Link href="/messages" className="hover:text-white">信息门户</Link></li>
                <li><Link href="/library" className="hover:text-white">图书馆</Link></li>
                <li><Link href="/campus-wifi" className="hover:text-white">校园网络</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">关注我们</h4>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-red-800 rounded flex items-center justify-center">
                  <span className="text-xl">📱</span>
                </div>
                <div className="w-10 h-10 bg-red-800 rounded flex items-center justify-center">
                  <span className="text-xl">💬</span>
                </div>
                <div className="w-10 h-10 bg-red-800 rounded flex items-center justify-center">
                  <span className="text-xl">📺</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-red-800 mt-8 pt-4 text-center text-sm text-red-300">
            <p>© 2024 加里敦大学 版权所有 | 京ICP备12345678号</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
