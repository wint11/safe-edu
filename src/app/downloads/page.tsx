'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Software {
  id: number;
  name: string;
  version: string;
  size: string;
  category: string;
  description: string;
  isOfficial: boolean;
  downloadUrl: string;
  warning?: string;
}

const softwareList: Software[] = [
  {
    id: 1,
    name: 'Microsoft Office 2021',
    version: '2021 Professional',
    size: '4.2 GB',
    category: '办公软件',
    description: '正版Office套件，包含Word、Excel、PowerPoint等',
    isOfficial: true,
    downloadUrl: '#'
  },
  {
    id: 2,
    name: 'Visual Studio Code',
    version: '1.85.0',
    size: '120 MB',
    category: '开发工具',
    description: '微软官方代码编辑器，免费开源',
    isOfficial: true,
    downloadUrl: '#'
  },
  {
    id: 3,
    name: 'MATLAB R2023b',
    version: 'R2023b',
    size: '18.5 GB',
    category: '专业软件',
    description: '数学计算和仿真软件，校园授权版',
    isOfficial: true,
    downloadUrl: '#'
  },
  {
    id: 4,
    name: 'Adobe Photoshop 2024',
    version: '2024 (破解版)',
    size: '3.1 GB',
    category: '设计软件',
    description: '图像处理软件，免激活版',
    isOfficial: false,
    downloadUrl: 'http://crack-software.com/ps2024',
    warning: '⚠️ 此软件来源不明，可能包含恶意程序！'
  },
  {
    id: 5,
    name: 'AutoCAD 2024',
    version: '2024 (绿色版)',
    size: '2.8 GB',
    category: '设计软件',
    description: 'CAD制图软件，免安装版',
    isOfficial: false,
    downloadUrl: 'http://free-cad.net/autocad2024',
    warning: '⚠️ 此软件来源不明，可能包含木马病毒！'
  },
  {
    id: 6,
    name: 'Python 3.12',
    version: '3.12.1',
    size: '25 MB',
    category: '开发工具',
    description: 'Python编程语言官方发行版',
    isOfficial: true,
    downloadUrl: '#'
  },
  {
    id: 7,
    name: 'JetBrains全家桶',
    version: '2023.3 (激活版)',
    size: '1.5 GB',
    category: '开发工具',
    description: 'IDEA、PyCharm等IDE，永久激活',
    isOfficial: false,
    downloadUrl: 'http://jetbrains-cracked.org',
    warning: '⚠️ 此软件来源不明，可能窃取您的代码！'
  },
  {
    id: 8,
    name: 'WPS Office',
    version: '2023 教育版',
    size: '380 MB',
    category: '办公软件',
    description: '国产办公软件，校园授权版',
    isOfficial: true,
    downloadUrl: '#'
  }
];

export default function DownloadsPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [showWarning, setShowWarning] = useState<Software | null>(null);

  const categories = ['全部', '办公软件', '开发工具', '专业软件', '设计软件'];

  const filteredSoftware = selectedCategory === '全部' 
    ? softwareList 
    : softwareList.filter(s => s.category === selectedCategory);

  const handleDownload = (software: Software) => {
    if (!software.isOfficial) {
      setShowWarning(software);
      return;
    }
    
    setDownloadingId(software.id);
    setTimeout(() => {
      setDownloadingId(null);
    }, 3000);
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
                <p className="text-xs text-gray-500">软件下载中心</p>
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
            <Link href="/grades" className="px-4 py-3 hover:bg-red-600">成绩查询</Link>
            <Link href="/campus-wifi" className="px-4 py-3 hover:bg-red-600">校园网络</Link>
            <Link href="/downloads" className="px-4 py-3 bg-red-800 font-medium">软件下载</Link>
            <Link href="/profile-edit" className="px-4 py-3 hover:bg-red-600">个人信息</Link>
          </div>
        </div>
      </nav>

      {/* 软件下载主体 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 分类侧边栏 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="px-4 py-3 border-b border-gray-200">
                <h3 className="font-bold text-gray-800">软件分类</h3>
              </div>
              <div className="p-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded text-sm ${
                      selectedCategory === category
                        ? 'bg-red-100 text-red-800 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mt-4">
              <h4 className="font-bold text-blue-800 mb-2">下载须知</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• 请从官方渠道下载软件</li>
                <li>• 破解软件存在安全风险</li>
                <li>• 安装前请查杀病毒</li>
                <li>• 校园网内下载免费</li>
              </ul>
            </div>
          </div>

          {/* 软件列表 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800">软件列表</h2>
                <span className="text-sm text-gray-500">共 {filteredSoftware.length} 个软件</span>
              </div>
              <div className="divide-y divide-gray-100">
                {filteredSoftware.map((software) => (
                  <div
                    key={software.id}
                    className={`p-4 hover:bg-gray-50 ${!software.isOfficial ? 'bg-red-50/50' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-bold text-gray-900">{software.name}</h3>
                          {software.isOfficial ? (
                            <span className="px-2 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">
                              官方正版
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded-full">
                              来源不明
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{software.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>版本: {software.version}</span>
                          <span>大小: {software.size}</span>
                          <span>分类: {software.category}</span>
                        </div>
                        {!software.isOfficial && (
                          <div className="mt-2 text-sm text-red-600 font-medium">
                            ⚠️ {software.warning}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => handleDownload(software)}
                        disabled={downloadingId === software.id}
                        className={`ml-4 px-4 py-2 rounded text-sm font-medium whitespace-nowrap ${
                          downloadingId === software.id
                            ? 'bg-gray-400 text-white'
                            : software.isOfficial
                            ? 'bg-red-600 text-white hover:bg-red-700'
                            : 'bg-yellow-500 text-white hover:bg-yellow-600'
                        }`}
                      >
                        {downloadingId === software.id 
                          ? '下载中...' 
                          : software.isOfficial 
                          ? '下载' 
                          : '风险下载'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 风险提示弹窗 */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[500px]">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">🚨</span>
              <h3 className="text-lg font-bold text-red-800">严重安全警告</h3>
            </div>
            <div className="mb-4 text-gray-700">
              <p className="mb-2">您正在尝试下载来源不明的软件：<strong>{showWarning.name}</strong></p>
              <p className="mb-2">此类软件可能包含以下风险：</p>
              <ul className="list-disc list-inside text-sm space-y-1 text-red-700">
                <li>木马病毒，窃取您的账号密码</li>
                <li>勒索软件，加密您的文件</li>
                <li>挖矿程序，占用您的计算资源</li>
                <li>后门程序，远程控制您的电脑</li>
                <li>键盘记录器，记录您的输入内容</li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-800">
                  <strong>建议：</strong>请从官方网站或学校提供的正版软件渠道下载软件！
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setShowWarning(null);
                  setDownloadingId(showWarning.id);
                  setTimeout(() => setDownloadingId(null), 3000);
                }}
                className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                仍要下载
              </button>
              <button
                onClick={() => setShowWarning(null)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                取消下载
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 底部 */}
      <footer className="bg-red-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-red-200">
            <p>© 2024 加里敦大学 版权所有 | 软件下载中心</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
