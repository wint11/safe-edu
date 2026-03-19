'use client';

import { useState } from 'react';

interface BrushOrderFraudProps {
  isOpen: boolean;
  onClose: () => void;
  onTrapTriggered: () => void;
}

export default function BrushOrderFraud({ isOpen, onClose, onTrapTriggered }: BrushOrderFraudProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(0);
  const [showConsequence, setShowConsequence] = useState(false);

  const handleStart = () => {
    setStep(2);
  };

  const handlePay = (payAmount: number) => {
    setAmount(payAmount);
    onTrapTriggered();
    setShowConsequence(true);
  };

  const handleClose = () => {
    setStep(1);
    setAmount(0);
    setShowConsequence(false);
    onClose();
  };

  if (!isOpen) return null;

  // 显示后果界面
  if (showConsequence) {
    return (
      <div className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-4">
        <div className="bg-red-900 border-4 border-red-600 rounded-lg max-w-2xl w-full p-8">
          <div className="text-center mb-6">
            <div className="text-8xl mb-4">💸</div>
            <h2 className="text-4xl font-bold text-white mb-2">被骗！钱没了！</h2>
            <p className="text-red-300 text-xl">损失金额：¥{amount}</p>
          </div>
          
          <div className="bg-black/50 rounded-lg p-6 mb-6 font-mono text-sm">
            <div className="space-y-2 text-gray-300">
              <p className="text-green-400">[系统日志]</p>
              <p>14:32:15 - 支付订单创建成功</p>
              <p>14:32:16 - 资金转入境外账户</p>
              <p>14:32:18 - 对方已拉黑您的联系方式</p>
              <p>14:32:20 - 尝试联系客服...</p>
              <p className="text-red-400">14:32:25 - 客服不存在，群组已解散</p>
              <p className="text-red-400">14:32:30 - 您的资金无法追回</p>
            </div>
          </div>

          <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
            <h3 className="font-bold text-yellow-800 mb-2">📚 安全教育要点</h3>
            <ul className="text-yellow-700 text-sm space-y-2">
              <li>• <strong>刷单本身就是违法行为</strong>，所有刷单都是诈骗</li>
              <li>• 先让你垫付资金的"兼职"100%是诈骗</li>
              <li>• 小额返利只是为了骗取大额资金</li>
              <li>• 正规兼职不会要求先交钱</li>
              <li>• 发现被骗应立即报警，但资金追回率极低</li>
            </ul>
          </div>

          <div className="bg-white/10 rounded p-4 mb-6">
            <p className="text-white text-sm">
              <strong className="text-yellow-400">真实案例：</strong>
              2023年全国刷单诈骗案件涉案金额超过200亿元，受害者多为大学生和宝妈群体。
              诈骗团伙通常境外作案，资金一旦转出几乎无法追回。
            </p>
          </div>

          <button
            onClick={handleClose}
            className="w-full bg-white text-red-900 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            我记住了，继续任务
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-lg w-full overflow-hidden shadow-2xl">
        {step === 1 ? (
          // 第一步：诱人的介绍
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
                💰 高薪兼职
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">手机刷单兼职</h2>
              <p className="text-gray-600">日赚300-500元，时间自由，学生首选</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center bg-gray-50 p-3 rounded">
                <span className="text-2xl mr-3">⏰</span>
                <div>
                  <p className="font-bold text-gray-800">时间自由</p>
                  <p className="text-sm text-gray-600">每天只需1-2小时</p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 p-3 rounded">
                <span className="text-2xl mr-3">💵</span>
                <div>
                  <p className="font-bold text-gray-800">日结工资</p>
                  <p className="text-sm text-gray-600">每单5-50元，做完立结</p>
                </div>
              </div>
              <div className="flex items-center bg-gray-50 p-3 rounded">
                <span className="text-2xl mr-3">📱</span>
                <div>
                  <p className="font-bold text-gray-800">操作简单</p>
                  <p className="text-sm text-gray-600">手机就能做，无需经验</p>
                </div>
              </div>
            </div>

            {/* 假收益截图 */}
            <div className="bg-green-50 border border-green-200 rounded p-4 mb-6">
              <p className="text-sm text-green-800 font-bold mb-2">💬 群成员真实收益</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">小李（大学生）</span>
                  <span className="text-green-600 font-bold">+¥328.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">王姐（宝妈）</span>
                  <span className="text-green-600 font-bold">+¥456.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">张同学</span>
                  <span className="text-green-600 font-bold">+¥289.00</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors"
            >
              立即加入赚钱 →
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
              已有 12,847 人加入 | 保证金可退 | 官方认证
            </p>
          </div>
        ) : (
          // 第二步：要求垫付
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-bold mb-4">
                🎯 新手任务
              </div>
              <h2 className="text-xl font-bold text-gray-900">完成首单，立返本金+佣金</h2>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded p-4 mb-6">
              <p className="text-sm text-yellow-800">
                <strong>任务说明：</strong>购买指定商品并好评，商家会返还本金并支付佣金。
                需要先垫付小额资金建立信任度。
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div 
                onClick={() => handlePay(99)}
                className="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800">新手体验单</p>
                    <p className="text-sm text-gray-600">垫付 ¥99，立返 ¥109</p>
                  </div>
                  <span className="text-green-600 font-bold">+¥10</span>
                </div>
              </div>

              <div 
                onClick={() => handlePay(299)}
                className="border-2 border-gray-200 rounded-lg p-4 cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800">普通任务单</p>
                    <p className="text-sm text-gray-600">垫付 ¥299，立返 ¥329</p>
                  </div>
                  <span className="text-green-600 font-bold">+¥30</span>
                </div>
              </div>

              <div 
                onClick={() => handlePay(999)}
                className="border-2 border-orange-200 rounded-lg p-4 cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all relative"
              >
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  热门
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-gray-800">高级任务单</p>
                    <p className="text-sm text-gray-600">垫付 ¥999，立返 ¥1099</p>
                  </div>
                  <span className="text-green-600 font-bold">+¥100</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                返回
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                关闭
              </button>
            </div>

            <p className="text-center text-xs text-gray-400 mt-4">
              资金安全有保障 | 7天无理由退款
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
