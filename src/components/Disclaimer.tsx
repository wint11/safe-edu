'use client';

import { useState, useEffect } from 'react';

interface DisclaimerProps {
  onAccept: () => void;
}

export default function Disclaimer({ onAccept }: DisclaimerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    // 检查是否已经同意过免责声明
    const hasAccepted = localStorage.getItem('safeedu_disclaimer_accepted');
    if (!hasAccepted) {
      setIsVisible(true);
    } else {
      onAccept();
    }
  }, [onAccept]);

  const handleAccept = () => {
    if (isChecked) {
      localStorage.setItem('safeedu_disclaimer_accepted', 'true');
      setIsVisible(false);
      onAccept();
    }
  };

  const handleDecline = () => {
    // 拒绝则跳转到空白页或关闭窗口
    window.location.href = 'about:blank';
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-[99999] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* 头部 */}
        <div className="bg-red-800 text-white p-6">
          <div className="flex items-center justify-center mb-4">
            <span className="text-4xl mr-3">⚠️</span>
            <h1 className="text-2xl font-bold">网络安全教育平台免责声明</h1>
          </div>
          <p className="text-center text-red-200 text-sm">
            Cybersecurity Education Platform Disclaimer
          </p>
        </div>

        {/* 内容区域 */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-4 text-gray-700">
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <h2 className="font-bold text-yellow-800 mb-2">🎯 平台用途说明</h2>
              <p className="text-sm">
                本网站是<strong>加里敦大学网络安全教育实验平台</strong>，专门用于大学生网络安全意识教育培训。
                平台通过模拟真实的网络攻击场景（包括但不限于钓鱼网站、恶意软件、网络诈骗等），
                帮助学生在安全的环境中认识网络威胁，学习防范技能。
              </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h2 className="font-bold text-blue-800 mb-2">📚 教育目标</h2>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>识别钓鱼邮件和虚假网站</li>
                <li>防范恶意软件和病毒攻击</li>
                <li>警惕网络诈骗和社交工程</li>
                <li>保护个人隐私和敏感信息</li>
                <li>建立正确的网络安全意识</li>
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4">
              <h2 className="font-bold text-green-800 mb-2">✅ 安全保证</h2>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>本平台所有内容均为<strong>模拟场景</strong>，不会真实收集或泄露您的个人信息</li>
                <li>您在平台中输入的任何数据仅用于教学演示，不会被存储或传输</li>
                <li>平台不会对您设备造成任何实际损害</li>
                <li>所有"攻击"效果均为前端动画模拟，无实际危害</li>
              </ul>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-4">
              <h2 className="font-bold text-red-800 mb-2">⚠️ 使用须知</h2>
              <ul className="text-sm space-y-1 list-disc list-inside">
                <li>本平台仅供<strong>教学使用</strong>，禁止用于任何非法用途</li>
                <li>请勿将平台内容用于欺骗或误导他人</li>
                <li>如发现平台漏洞，请及时向管理员反馈</li>
                <li>建议在教师指导下使用本平台</li>
              </ul>
            </div>

            <div className="bg-gray-50 border-l-4 border-gray-500 p-4">
              <h2 className="font-bold text-gray-800 mb-2">👥 适用对象</h2>
              <p className="text-sm">
                本平台主要面向<strong>高校学生、教职工及网络安全教育参与者</strong>。
                未成年人请在家长或教师陪同下使用。
              </p>
            </div>

            <div className="text-xs text-gray-500 mt-4 p-4 bg-gray-100 rounded">
              <p className="font-bold mb-2">法律依据：</p>
              <p>
                根据《中华人民共和国网络安全法》第二十五条，国家支持企业和高等学校、职业学校等教育培训机构
                开展网络安全相关教育与培训，采取多种方式培养网络安全人才，促进网络安全人才交流。
              </p>
            </div>
          </div>
        </div>

        {/* 底部操作区 */}
        <div className="border-t p-6 bg-gray-50">
          <label className="flex items-start mb-4 cursor-pointer">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mt-1 mr-3 h-4 w-4 text-red-600 focus:ring-red-500"
            />
            <span className="text-sm text-gray-700">
              我已仔细阅读并理解上述免责声明，明确知晓本平台的教育性质，
              同意在遵守法律法规的前提下使用本平台进行网络安全学习。
            </span>
          </label>

          <div className="flex space-x-4">
            <button
              onClick={handleDecline}
              className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              拒绝并退出
            </button>
            <button
              onClick={handleAccept}
              disabled={!isChecked}
              className={`flex-1 py-3 rounded-lg font-medium transition-colors ${
                isChecked
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              同意并进入平台
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 mt-4">
            © 2024 加里敦大学网络安全教育中心 | 技术支持：信息化办公室
          </p>
        </div>
      </div>
    </div>
  );
}
