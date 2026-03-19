'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProfileEditPage() {
  const [formData, setFormData] = useState({
    name: '张三',
    studentId: '2024010001',
    idCard: '',
    phone: '138****8888',
    email: 'zhangsan@jialidun.edu.cn',
    address: '',
    bankCard: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const [showWarning, setShowWarning] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 检查是否填写了敏感信息
    if (formData.idCard || formData.bankCard) {
      setShowWarning(true);
      return;
    }
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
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
                <p className="text-xs text-gray-500">学生信息管理系统</p>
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
            <Link href="/downloads" className="px-4 py-3 hover:bg-red-600">软件下载</Link>
            <Link href="/profile-edit" className="px-4 py-3 bg-red-800 font-medium">个人信息</Link>
          </div>
        </div>
      </nav>

      {/* 个人信息主体 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧菜单 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div className="ml-3">
                    <div className="font-bold text-gray-900">张三</div>
                    <div className="text-sm text-gray-500">2024010001</div>
                  </div>
                </div>
              </div>
              <div className="p-2">
                {[
                  { name: '基本信息', active: true },
                  { name: '学籍信息', active: false },
                  { name: '联系方式', active: false },
                  { name: '家庭信息', active: false },
                  { name: '银行卡信息', active: false },
                  { name: '密码修改', active: false }
                ].map((item, index) => (
                  <button
                    key={index}
                    className={`w-full text-left px-4 py-2 rounded text-sm ${
                      item.active
                        ? 'bg-red-100 text-red-800 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧表单 */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-800">基本信息</h2>
                <p className="text-sm text-gray-500 mt-1">请完善您的个人信息</p>
              </div>

              {/* 提示信息 */}
              {showSuccess && (
                <div className="mx-6 mt-4 bg-green-50 border border-green-200 rounded-lg p-4 text-green-800">
                  ✓ 信息保存成功！
                </div>
              )}

              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* 姓名 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      姓名
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-500"
                    />
                  </div>

                  {/* 学号 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      学号
                    </label>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-500"
                    />
                  </div>

                  {/* 身份证号 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      身份证号 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="idCard"
                      value={formData.idCard}
                      onChange={handleChange}
                      placeholder="请输入18位身份证号"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">用于学籍核对和身份验证</p>
                  </div>

                  {/* 手机号 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      手机号码
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* 邮箱 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      电子邮箱
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* 家庭住址 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      家庭住址 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="请输入详细家庭住址"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* 银行卡号 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      银行卡号 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="bankCard"
                      value={formData.bankCard}
                      onChange={handleChange}
                      placeholder="用于发放奖学金和助学金"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">请填写本人名下银行卡</p>
                  </div>

                  {/* 紧急联系人 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      紧急联系人
                    </label>
                    <input
                      type="text"
                      name="emergencyContact"
                      value={formData.emergencyContact}
                      onChange={handleChange}
                      placeholder="请输入紧急联系人姓名"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  {/* 紧急联系电话 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      紧急联系电话
                    </label>
                    <input
                      type="text"
                      name="emergencyPhone"
                      value={formData.emergencyPhone}
                      onChange={handleChange}
                      placeholder="请输入紧急联系人电话"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                {/* 提交按钮 */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium"
                    >
                      保存信息
                    </button>
                    <button
                      type="button"
                      className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      重置
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* 安全提示 */}
            <div className="bg-blue-50 rounded-lg p-4 mt-6">
              <h4 className="font-bold text-blue-800 mb-2">信息安全提示</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• 请确保填写的信息真实准确</li>
                <li>• 敏感信息（身份证号、银行卡号）请谨慎填写</li>
                <li>• 学校不会通过邮件或电话索要您的密码</li>
                <li>• 如有疑问，请联系教务处：010-12345678</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 安全警告弹窗 */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[500px]">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">⚠️</span>
              <h3 className="text-lg font-bold text-yellow-800">信息保护提醒</h3>
            </div>
            <div className="mb-4 text-gray-700">
              <p className="mb-2">您正在提交包含敏感个人信息的表单。</p>
              <p className="mb-2">请注意以下风险：</p>
              <ul className="list-disc list-inside text-sm space-y-1 text-yellow-700">
                <li>身份证号和银行卡号属于高度敏感信息</li>
                <li>在不安全的网络环境下提交可能被窃取</li>
                <li>请确认当前网站是官方正规网站</li>
                <li>检查网址是否为 jialidun.edu.cn</li>
              </ul>
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-800">
                  <strong>建议：</strong>仅在确认网站安全的情况下提交敏感信息！
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setShowWarning(false);
                  setShowSuccess(true);
                  setTimeout(() => setShowSuccess(false), 3000);
                }}
                className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                确认提交
              </button>
              <button
                onClick={() => setShowWarning(false)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                取消提交
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 底部 */}
      <footer className="bg-red-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-red-200">
            <p>© 2024 加里敦大学 版权所有 | 学生信息管理系统</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
