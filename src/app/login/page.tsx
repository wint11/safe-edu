'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    studentId: '',
    password: '',
    idCard: ''
  });
  const [showPhishingWarning, setShowPhishingWarning] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 模拟登录验证
    if (formData.studentId && formData.password) {
      // 检查是否是典型的弱密码
      const weakPasswords = ['123456', 'password', '111111', '000000', 'abc123'];
      if (weakPasswords.includes(formData.password)) {
        // 显示密码安全警告
        setShowPhishingWarning(true);
        return;
      }

      // 模拟登录成功
      setShowSuccess(true);
      setTimeout(() => {
        router.push('/');
      }, 1500);
    } else {
      setLoginAttempts(prev => prev + 1);
    }
  };

  // 显示钓鱼警告界面
  if (showPhishingWarning) {
    return (
      <div className="min-h-screen bg-red-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-lg w-full p-8 text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-red-600 mb-4">密码过于简单！</h2>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 text-left">
            <h3 className="font-bold text-yellow-800 mb-2">📚 安全教育要点</h3>
            <ul className="text-yellow-700 text-sm space-y-2">
              <li>• 您使用的密码是常见弱密码，极易被破解</li>
              <li>• 黑客使用字典攻击可在几秒内破解此类密码</li>
              <li>• 建议使用8位以上包含大小写字母、数字和符号的密码</li>
              <li>• 不同网站应使用不同密码</li>
              <li>• 建议使用密码管理器生成和保存复杂密码</li>
            </ul>
          </div>

          <div className="bg-red-50 border border-red-200 rounded p-4 mb-6">
            <p className="text-red-800 text-sm">
              <strong>真实案例：</strong>2023年某高校学生因使用"123456"作为密码，
              导致校园账户被盗，个人信息泄露，被不法分子用于网贷申请。
            </p>
          </div>

          <button
            onClick={() => setShowPhishingWarning(false)}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700"
          >
            我知道了，重新设置密码
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden">
        {/* 头部 */}
        <div className="bg-red-800 text-white p-6 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-800 text-2xl font-bold">加</span>
          </div>
          <h1 className="text-2xl font-bold">加里敦大学</h1>
          <p className="text-red-200 text-sm">信息门户登录</p>
        </div>

        {/* 登录表单 */}
        <div className="p-8">
          {showSuccess ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold text-green-600 mb-2">登录成功！</h3>
              <p className="text-gray-600">正在跳转...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  学号/工号
                </label>
                <input
                  type="text"
                  value={formData.studentId}
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                  placeholder="请输入学号或工号"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  密码
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="请输入密码"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  初始密码为身份证后6位，首次登录请修改
                </p>
              </div>

              {loginAttempts >= 2 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded p-3">
                  <label className="block text-sm font-medium text-yellow-800 mb-2">
                    验证码
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="请输入验证码"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <div className="bg-gray-200 px-4 py-2 rounded-lg font-mono text-gray-700">
                      8K3M
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-gray-600">记住我</span>
                </label>
                <Link href="/" className="text-red-600 hover:text-red-700">
                  忘记密码？
                </Link>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
              >
                登录
              </button>

              <div className="text-center text-sm text-gray-600">
                <span>还没有账号？</span>
                <Link href="/register" className="text-red-600 hover:text-red-700 font-medium ml-1">
                  新生注册
                </Link>
              </div>
            </form>
          )}
        </div>

        {/* 底部提示 */}
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-500">
          <p>登录即表示您同意《用户协议》和《隐私政策》</p>
          <p className="mt-1">如遇问题请联系信息中心：010-87654321</p>
        </div>
      </div>

      {/* 安全提示 */}
      <div className="fixed bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
        <h4 className="font-bold text-gray-800 mb-2 flex items-center">
          <span className="mr-2">🔒</span>
          安全提示
        </h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• 请确认网址正确：xxx.jialidun.edu.cn</li>
          <li>• 不要在公共电脑保存密码</li>
          <li>• 登录后请立即修改初始密码</li>
          <li>• 如发现异常请立即联系信息中心</li>
        </ul>
      </div>
    </div>
  );
}
