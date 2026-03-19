'use client';

import { useState } from 'react';
import Link from 'next/link';

interface WiFiNetwork {
  id: number;
  name: string;
  signal: number;
  security: 'open' | 'wpa2' | 'wpa3';
  isSecure: boolean;
}

const wifiNetworks: WiFiNetwork[] = [
  {
    id: 1,
    name: 'Jialidun-Secure',
    signal: 95,
    security: 'wpa3',
    isSecure: true
  },
  {
    id: 2,
    name: 'Jialidun-WiFi',
    signal: 92,
    security: 'wpa2',
    isSecure: true
  },
  {
    id: 3,
    name: 'Jialidun-Guest',
    signal: 88,
    security: 'open',
    isSecure: false
  },
  {
    id: 4,
    name: 'Jialidun-Free',
    signal: 85,
    security: 'open',
    isSecure: false
  },
  {
    id: 5,
    name: 'Starbucks-Free',
    signal: 70,
    security: 'open',
    isSecure: false
  },
  {
    id: 6,
    name: 'CMCC-Free',
    signal: 65,
    security: 'open',
    isSecure: false
  }
];

export default function CampusWifiPage() {
  const [selectedNetwork, setSelectedNetwork] = useState<WiFiNetwork | null>(null);
  const [password, setPassword] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDangerWarning, setShowDangerWarning] = useState(false);

  const handleConnect = (network: WiFiNetwork) => {
    setSelectedNetwork(network);
    
    if (network.security === 'open') {
      // 开放网络直接连接，但显示警告
      setShowDangerWarning(true);
    } else {
      // 需要密码
      setShowPasswordModal(true);
    }
  };

  const handlePasswordSubmit = () => {
    setShowPasswordModal(false);
    setIsConnected(true);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleOpenNetworkConnect = () => {
    setShowDangerWarning(false);
    setIsConnected(true);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getSignalBars = (signal: number) => {
    const bars = Math.ceil(signal / 25);
    return '▮'.repeat(bars) + '▯'.repeat(4 - bars);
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
                <p className="text-xs text-gray-500">校园网络中心</p>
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
            <Link href="/campus-wifi" className="px-4 py-3 bg-red-800 font-medium">校园网络</Link>
            <Link href="/downloads" className="px-4 py-3 hover:bg-red-600">软件下载</Link>
            <Link href="/profile-edit" className="px-4 py-3 hover:bg-red-600">个人信息</Link>
          </div>
        </div>
      </nav>

      {/* WiFi连接主体 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 状态提示 */}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 text-green-800">
            ✓ 已成功连接到 {selectedNetwork?.name}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* WiFi列表 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-800">可用WiFi网络</h2>
                <p className="text-sm text-gray-500 mt-1">请选择要连接的校园网络</p>
              </div>
              <div className="divide-y divide-gray-100">
                {wifiNetworks.map((network) => (
                  <div
                    key={network.id}
                    className="p-4 hover:bg-gray-50 flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-blue-600 text-lg">📶</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{network.name}</div>
                        <div className="text-sm text-gray-500 flex items-center space-x-3">
                          <span>信号: {getSignalBars(network.signal)}</span>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            network.security === 'open' 
                              ? 'bg-red-100 text-red-800' 
                              : network.security === 'wpa3'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {network.security === 'open' ? '开放网络' : 
                             network.security === 'wpa3' ? 'WPA3 安全' : 'WPA2 安全'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleConnect(network)}
                      disabled={isConnected && selectedNetwork?.id === network.id}
                      className={`px-4 py-2 rounded text-sm font-medium ${
                        isConnected && selectedNetwork?.id === network.id
                          ? 'bg-green-600 text-white'
                          : network.security === 'open'
                          ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                          : 'bg-red-600 text-white hover:bg-red-700'
                      }`}
                    >
                      {isConnected && selectedNetwork?.id === network.id ? '已连接' : '连接'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 使用说明 */}
          <div>
            <div className="bg-white rounded-lg shadow mb-6">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="font-bold text-gray-800">网络使用说明</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4 text-sm">
                  <div className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <div>
                      <div className="font-medium">推荐网络</div>
                      <div className="text-gray-600">Jialidun-Secure (WPA3加密)</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    <div>
                      <div className="font-medium">备用网络</div>
                      <div className="text-gray-600">Jialidun-WiFi (WPA2加密)</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-yellow-600 mr-2">⚠</span>
                    <div>
                      <div className="font-medium">访客网络</div>
                      <div className="text-gray-600">Jialidun-Guest (开放网络)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-bold text-blue-800 mb-2">安全提示</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• 优先使用加密网络</li>
                <li>• 避免在开放网络进行敏感操作</li>
                <li>• 不要连接不明来源的WiFi</li>
                <li>• 定期更换校园网密码</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 密码输入弹窗 */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-bold mb-4">连接到 {selectedNetwork?.name}</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                请输入校园网密码
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handlePasswordSubmit}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                连接
              </button>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 开放网络警告弹窗 */}
      {showDangerWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[500px]">
            <div className="flex items-center mb-4">
              <span className="text-2xl mr-2">⚠️</span>
              <h3 className="text-lg font-bold text-yellow-800">安全警告</h3>
            </div>
            <div className="mb-4 text-gray-700">
              <p className="mb-2">您正在连接一个开放网络（{selectedNetwork?.name}）。</p>
              <p className="mb-2">开放网络存在以下风险：</p>
              <ul className="list-disc list-inside text-sm space-y-1 text-gray-600">
                <li>数据传输未加密，可能被窃听</li>
                <li>存在中间人攻击风险</li>
                <li>可能被用于网络钓鱼</li>
                <li>个人信息容易泄露</li>
              </ul>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleOpenNetworkConnect}
                className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                仍要连接
              </button>
              <button
                onClick={() => setShowDangerWarning(false)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                取消连接
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 底部 */}
      <footer className="bg-red-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-red-200">
            <p>© 2024 加里敦大学 版权所有 | 校园网络中心</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
