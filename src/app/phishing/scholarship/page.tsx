'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ScholarshipPhishingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    idCard: '',
    bankCard: '',
    phone: ''
  });
  const [showWarning, setShowWarning] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50">
      {/* 伪造的顶部 */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center">
              <span className="text-2xl mr-2">🏆</span>
              <span className="text-xl font-bold">奖学金评定委员会</span>
            </div>
          </div>
        </div>
      </div>

      {/* 主体内容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-lg mx-auto">
          {!submitted ? (
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* 头部横幅 */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-6 text-center">
                <div className="text-5xl mb-2">🎉</div>
                <h2 className="text-2xl font-bold text-white">恭喜您获得奖学金！</h2>
                <p className="text-white mt-1">2024年度国家奖学金：8000元</p>
              </div>

              {/* 步骤指示器 */}
              <div className="flex justify-center py-4 bg-gray-50">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      s <= step ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-600'
                    }`}>
                      {s}
                    </div>
                    {s < 3 && <div className="w-8 h-0.5 bg-gray-300 mx-1" />}
                  </div>
                ))}
              </div>

              <div className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {step === 1 && (
                    <>
                      <h3 className="font-bold text-gray-800 mb-4">第一步：基本信息确认</h3>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">姓名</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">学号</label>
                        <input
                          type="text"
                          value={formData.studentId}
                          onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                          required
                        />
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h3 className="font-bold text-gray-800 mb-4">第二步：身份验证</h3>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">身份证号</label>
                        <input
                          type="text"
                          value={formData.idCard}
                          onChange={(e) => setFormData({...formData, idCard: e.target.value})}
                          placeholder="请输入18位身份证号"
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">手机号码</label>
                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                          required
                        />
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h3 className="font-bold text-gray-800 mb-4">第三步：银行卡信息</h3>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">银行卡号</label>
                        <input
                          type="text"
                          value={formData.bankCard}
                          onChange={(e) => setFormData({...formData, bankCard: e.target.value})}
                          placeholder="用于接收奖学金"
                          className="w-full px-3 py-2 border border-gray-300 rounded"
                          required
                        />
                      </div>
                      <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-sm">
                        <p className="text-yellow-800">
                          <strong>手续费说明：</strong>需要支付200元手续费（用于证书制作和银行转账），将在奖学金中扣除。
                        </p>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded font-medium hover:from-yellow-600 hover:to-orange-600"
                  >
                    {step < 3 ? '下一步' : '确认领取'}
                  </button>
                </form>

                <p className="text-center text-xs text-gray-500 mt-4">
                  奖学金将于确认后3个工作日内发放
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="text-6xl mb-4">⚠️</div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">您已陷入奖学金诈骗陷阱！</h3>
              <p className="text-gray-700 mb-4">
                这是一个典型的"奖学金诈骗"页面。在真实的攻击中，您刚才输入的所有敏感信息都已经被诈骗者获取，
                而且您还可能被诱导支付所谓的"手续费"。
              </p>
              <div className="bg-red-50 border border-red-200 rounded p-4 text-left text-sm text-red-800">
                <p className="font-bold mb-2">识别要点：</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>要求先支付"手续费"（正规奖学金不会要求先付费）</li>
                  <li>网址不是学校官方域名</li>
                  <li>过度收集敏感信息（身份证、银行卡）</li>
                  <li>使用高额奖金作为诱饵</li>
                  <li>制造紧迫感（限时领取）</li>
                </ul>
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-sm text-gray-600">
                  <strong>记住：</strong>正规奖学金发放绝不会要求学生先支付任何费用！
                </p>
                <Link 
                  href="/messages" 
                  className="inline-block px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  返回邮件系统
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 安全警告弹窗 */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[480px]">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">🚨</span>
              <h3 className="text-lg font-bold text-red-800">危险！这是奖学金诈骗</h3>
            </div>
            <div className="mb-4 text-gray-700 text-sm">
              <p className="mb-2">如果您继续提交，您将面临以下风险：</p>
              <ul className="list-disc list-inside space-y-1 text-red-700">
                <li>身份信息被盗用</li>
                <li>银行卡资金被盗刷</li>
                <li>被诱导支付"手续费"被骗钱</li>
                <li>个人信息被贩卖</li>
              </ul>
              <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-yellow-800 font-bold">⚠️ 正规奖学金绝不会要求先支付任何费用！</p>
              </div>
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
            <p>奖学金评定委员会 | 联系邮箱：jiangxuejin@jldu-scholarship.com</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
