'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function WifiResetPhishingPage() {
  const [formData, setFormData] = useState({
    studentId: '',
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showWarning, setShowWarning] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowWarning(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 伪造的顶部导航 */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            <div className="flex items-center">
              <span className="text-xl font-bold">校园网络服务中心</span>
            </div>
            <div className="text-sm">
              客服QQ：123456789
            </div>
          </div>
        </div>
      </div>

      {/* 主体内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow p-8">
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">🔒</div>
              <h2 className="text-xl font-bold text-gray-900">校园网密码重置</h2>
              <p className="text-red-600 mt-2 text-sm">⚠️ 检测到异常登录，请立即重置密码！</p>
            </div>

            {submitted ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">⚠️</div>
                <h3 className="text-xl font-bold text-red-600 mb-4">密码已被窃取！</h3>
                <p className="text-gray-700 mb-4">
                  这是一个伪造的密码重置页面。在真实的攻击中，您刚才输入的原密码和新密码都已经被攻击者获取。
                </p>
                <div className="bg-yellow-50 border border-yellow-200 rounded p-4 text-left text-sm text-yellow-800">
                  <p className="font-bold mb-2">识别要点：</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>网址不是学校官方域名</li>
                    <li>要求提供"原密码"（正规系统不会索要原密码）</li>
                    <li>使用恐吓性语言（"账号冻结"）</li>
                    <li>非官方联系方式（QQ客服）</li>
                  </ul>
                </div>
                <Link 
                  href="/messages" 
                  className="inline-block mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  返回邮件系统
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    学号
                  </label>
                  <input
                    type="text"
                    value={formData.studentId}
                    onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                    placeholder="请输入学号"
                    className="w-full px-3 py-2 border border-gray-300 rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    原密码
                  </label>
                  <input
                    type="password"
                    value={formData.oldPassword}
                    onChange={(e) => setFormData({...formData, oldPassword: e.target.value})}
                    placeholder="请输入原密码"
                    className="w-full px-3 py-2 border border-gray-300 rounded"
                    required
                  />
                  <p className="text-xs text-red-500 mt-1">⚠️ 注意：正规系统不会要求您提供原密码！</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    新密码
                  </label>
                  <input
                    type="password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                    placeholder="请输入新密码"
                    className="w-full px-3 py-2 border border-gray-300 rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    确认新密码
                  </label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    placeholder="请再次输入新密码"
                    className="w-full px-3 py-2 border border-gray-300 rounded"
                    required
                  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
                  <p className="text-yellow-800">
                    <strong>提示：</strong>密码必须包含大小写字母和数字，长度8-20位
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white rounded font-medium hover:bg-blue-700"
                >
                  立即重置
                </button>

                <p className="text-center text-xs text-red-600">
                  ⏰ 如未在2小时内重置，账号将被暂时冻结！
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 安全警告弹窗 */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[450px]">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">🚨</span>
              <h3 className="text-lg font-bold text-red-800">危险！这是钓鱼页面</h3>
            </div>
            <div className="mb-4 text-gray-700 text-sm">
              <p className="mb-2">如果您继续提交，您的密码将被窃取：</p>
              <ul className="list-disc list-inside space-y-1 text-red-700">
                <li>原密码：攻击者可登录您的所有账号</li>
                <li>新密码：攻击者掌握您的密码习惯</li>
                <li>学号：可用于进一步社会工程攻击</li>
              </ul>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setSubmitted(true)}
                className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                继续提交（体验陷阱）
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

      {/* 伪造的底部 */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-gray-400">
            <p>校园网络服务中心 | 联系电话：010-87654321</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
