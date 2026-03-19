'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Lesson {
  id: number;
  title: string;
  category: string;
  description: string;
  content: string[];
  tips: string[];
  isCompleted: boolean;
}

export default function SecurityCenter() {
  const [activeLesson, setActiveLesson] = useState<number | null>(null);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  const lessons: Lesson[] = [
    {
      id: 1,
      title: '识别钓鱼邮件',
      category: '邮件安全',
      description: '学会识别和防范钓鱼邮件攻击',
      content: [
        '钓鱼邮件是网络诈骗的常见手段，攻击者伪装成可信的机构发送虚假邮件',
        '常见特征：紧急语气、可疑链接、索要敏感信息、发件人地址异常',
        '防范方法：不点击可疑链接、不下载附件、核实发件人身份'
      ],
      tips: [
        '仔细检查发件人邮箱地址的拼写',
        '将鼠标悬停在链接上查看真实网址',
        '官方机构不会通过邮件索要密码',
        '遇到可疑邮件直接联系相关部门核实'
      ],
      isCompleted: completedLessons.includes(1)
    },
    {
      id: 2,
      title: 'WiFi安全连接',
      category: '网络安全',
      description: '了解如何安全使用公共WiFi',
      content: [
        '公共WiFi存在中间人攻击风险，黑客可以截获您的网络流量',
        '危险信号：开放网络、名称可疑、无需认证',
        '安全措施：使用VPN、避免敏感操作、确认网络真实性'
      ],
      tips: [
        '只连接官方提供的加密WiFi',
        '避免在公共WiFi下进行网银操作',
        '关闭设备的自动连接功能',
        '使用移动数据处理敏感事务'
      ],
      isCompleted: completedLessons.includes(2)
    },
    {
      id: 3,
      title: '密码安全管理',
      category: '账号安全',
      description: '创建和管理强密码的最佳实践',
      content: [
        '弱密码是账号被盗的主要原因，黑客使用自动化工具破解简单密码',
        '强密码特征：长度12位以上、包含大小写字母和数字、不使用常见词汇',
        '密码管理：不同网站使用不同密码、定期更换、使用密码管理器'
      ],
      tips: [
        '使用密码短语而非简单单词',
        '启用双因素认证（2FA）',
        '不在多个网站使用相同密码',
        '定期检查账号登录记录'
      ],
      isCompleted: completedLessons.includes(3)
    },
    {
      id: 4,
      title: '防范社交工程',
      category: '社会工程',
      description: '识别和应对社交工程攻击',
      content: [
        '社交工程利用人性弱点获取信息，而非技术手段',
        '常见手法：冒充熟人、制造紧急情况、利用好奇心',
        '防御核心：验证身份、保持警惕、不轻信陌生人'
      ],
      tips: [
        '对"紧急"请求保持怀疑',
        '通过独立渠道验证对方身份',
        '不轻易透露个人信息',
        '遇到可疑情况及时报告'
      ],
      isCompleted: completedLessons.includes(4)
    },
    {
      id: 5,
      title: '软件下载安全',
      category: '软件安全',
      description: '安全下载和安装软件',
      content: [
        '恶意软件常伪装成正常程序，通过非官方渠道传播',
        '风险来源：破解软件、来路不明的安装包、捆绑安装',
        '安全做法：只从官网下载、检查数字签名、使用杀毒软件'
      ],
      tips: [
        '避免下载破解版软件',
        '安装时注意取消捆绑软件',
        '定期更新操作系统和软件',
        '使用正版杀毒软件'
      ],
      isCompleted: completedLessons.includes(5)
    },
    {
      id: 6,
      title: '个人信息保护',
      category: '隐私安全',
      description: '保护个人隐私信息不被泄露',
      content: [
        '个人信息是网络犯罪的重要目标，泄露后可能被用于精准诈骗',
        '敏感信息：身份证号、银行卡号、家庭住址、行踪轨迹',
        '保护策略：最小化披露、定期检查隐私设置、谨慎分享'
      ],
      tips: [
        '不在社交媒体暴露过多个人信息',
        '谨慎填写网络问卷调查',
        '定期检查账号隐私设置',
        '使用虚拟身份注册非重要账号'
      ],
      isCompleted: completedLessons.includes(6)
    }
  ];

  const handleCompleteLesson = (lessonId: number) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
    setActiveLesson(null);
  };

  const progress = Math.round((completedLessons.length / lessons.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">智</span>
                </div>
                <span className="ml-2 text-xl font-bold text-gray-900">智慧校园</span>
              </Link>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link href="/" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                  首页
                </Link>
                <Link href="/security-center" className="border-green-500 text-green-600 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                  安全中心
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 头部区域 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">网络安全学习中心</h1>
          <p className="mt-2 text-gray-600">
            掌握网络安全知识，保护自己免受网络威胁
          </p>
        </div>

        {/* 进度条 */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">学习进度</span>
            <span className="text-sm font-medium text-gray-900">{completedLessons.length} / {lessons.length} 课程</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-green-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            已完成 {progress}% 的课程
          </p>
        </div>

        {/* 课程网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map((lesson) => (
            <div
              key={lesson.id}
              className={`bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow cursor-pointer ${
                lesson.isCompleted ? 'border-2 border-green-400' : ''
              }`}
              onClick={() => setActiveLesson(lesson.id)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {lesson.category}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-gray-900">{lesson.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{lesson.description}</p>
                  </div>
                  {lesson.isCompleted && (
                    <div className="flex-shrink-0 ml-2">
                      <svg className="h-6 w-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <span className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                    {lesson.isCompleted ? '复习课程 →' : '开始学习 →'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 课程详情弹窗 */}
        {activeLesson && (
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {(() => {
                const lesson = lessons.find(l => l.id === activeLesson);
                if (!lesson) return null;
                return (
                  <>
                    <div className="px-6 py-4 border-b flex items-center justify-between">
                      <div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {lesson.category}
                        </span>
                        <h2 className="mt-1 text-xl font-bold text-gray-900">{lesson.title}</h2>
                      </div>
                      <button
                        onClick={() => setActiveLesson(null)}
                        className="text-gray-400 hover:text-gray-500"
                      >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="px-6 py-4">
                      <div className="mb-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-3">📖 课程内容</h3>
                        <div className="space-y-3">
                          {lesson.content.map((item, index) => (
                            <div key={index} className="flex items-start">
                              <span className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold mr-3">
                                {index + 1}
                              </span>
                              <p className="text-gray-700">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h3 className="text-lg font-medium text-yellow-900 mb-3">💡 安全小贴士</h3>
                        <ul className="space-y-2">
                          {lesson.tips.map((tip, index) => (
                            <li key={index} className="flex items-start text-sm text-yellow-800">
                              <span className="text-yellow-600 mr-2">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="px-6 py-4 border-t bg-gray-50 flex justify-end space-x-3">
                      <button
                        onClick={() => setActiveLesson(null)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        关闭
                      </button>
                      {!lesson.isCompleted && (
                        <button
                          onClick={() => handleCompleteLesson(lesson.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700"
                        >
                          标记为已完成
                        </button>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* 完成所有课程提示 */}
        {completedLessons.length === lessons.length && (
          <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-8 text-center text-white">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-full mb-4">
              <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">🎉 恭喜！你已完成所有安全课程</h2>
            <p className="text-green-100 mb-4">
              你已经掌握了基本的网络安全知识。记住，安全意识需要持续保持！
            </p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-green-600 bg-white hover:bg-green-50"
            >
              返回首页实践所学
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
