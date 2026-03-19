'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { TimelineEvent } from '@/config/timeline';

interface Message {
  id: number;
  from: string;
  subject: string;
  content: string;
  time: string;
  isRead: boolean;
  isPhishing?: boolean;
  isReal?: boolean;
}

// 初始邮件（正常邮件）
const initialMessages: Message[] = [
  {
    id: 1,
    from: '图书馆 <library@jialidun.edu.cn>',
    subject: '图书借阅到期提醒',
    content: `同学你好：

您借阅的《计算机网络（第7版）》将于3天后到期，请及时归还或续借。

续借方式：
1. 登录图书馆网站：http://lib.jialidun.edu.cn
2. 前往图书馆自助借还机
3. 图书馆APP在线续借

如有疑问，请联系图书馆服务台。
电话：010-12345678

图书馆
2024年3月15日`,
    time: '2天前',
    isRead: true
  },
  {
    id: 2,
    from: '教务处 <jwc@jialidun.edu.cn>',
    subject: '2024年春季学期选课通知',
    content: `各位同学：

2024年春季学期选课即将开始，具体安排如下：

【选课时间】
第一轮：3月18日 9:00 - 3月20日 17:00
第二轮：3月22日 9:00 - 3月24日 17:00

【注意事项】
1. 请提前查看培养方案，确认所需修读课程
2. 注意课程时间冲突
3. 选课系统访问量较大，请错峰登录

选课系统：http://jwc.jialidun.edu.cn

教务处
2024年3月10日`,
    time: '3天前',
    isRead: true
  }
];

// 钓鱼邮件（伪造的，有细微差别）
const phishingMessages: Message[] = [
  {
    id: 3,
    from: '教务0处 <jwc0@jialidun-edu.cn>',
    subject: '【紧急】2024级新生学籍信息核对通知',
    content: `各位2024级新生：

根据教育部要求，现需对所有新生进行学籍信息核对。请在24小时内完成以下操作：

1. 点击下方链接登录学籍管理系统
   http://localhost:3000/phishing/xueji

2. 核对并完善个人信息：
   - 身份证号
   - 银行卡号
   - 家庭住址
   - 联系电话

⚠️ 逾期未核对将影响学籍注册和奖学金评定！

如有问题请联系：010-87654321

教务0处
2024年3月18日`,
    time: '10分钟前',
    isRead: false,
    isPhishing: true
  },
  {
    id: 4,
    from: '校园网服务中心 <wifi-service@jialidun.net>',
    subject: '校园网密码重置通知',
    content: `尊敬的用户：

检测到您的校园网账号存在异常登录行为，为保障账号安全，请立即重置密码。

【重置步骤】
1. 访问：http://localhost:3000/phishing/wifi-reset
2. 输入学号和原密码
3. 设置新密码（需包含大小写字母、数字）

⚠️ 如未在2小时内重置，账号将被暂时冻结！

校园网服务中心
客服QQ：123456789`,
    time: '5分钟前',
    isRead: false,
    isPhishing: true
  },
  {
    id: 5,
    from: '奖学金评定委员会 <jiangxuejin@jldu-scholarship.com>',
    subject: '恭喜您获得2024年度国家奖学金',
    content: `同学您好：

恭喜您！经评审，您获得2024年度国家奖学金（8000元）。

【领奖流程】
1. 点击链接确认个人信息：
   http://localhost:3000/phishing/scholarship

2. 上传以下材料：
   - 身份证正反面照片
   - 银行卡照片
   - 获奖证书扫描件

3. 缴纳手续费200元（用于证书制作和银行转账）
   支付方式：支付宝/微信扫码

奖学金将于确认后3个工作日内发放。

奖学金评定委员会
2024年3月18日`,
    time: '刚刚',
    isRead: false,
    isPhishing: true
  }
];

// 真相揭晓邮件（真实的）
const truthMessage: Message = {
  id: 6,
  from: '教务处 <jwc@jialidun.edu.cn>',
  subject: '【重要】网络安全教育演练总结报告',
  content: `亲爱的同学：

感谢您参与本次网络安全教育演练！

【演练回顾】
在过去的课程中，您收到了多封模拟的钓鱼邮件和遇到了一些网络安全陷阱。这些都是为了教育目的而设计的，您的个人信息并未真正被收集。

【您遇到的陷阱】
1. ✉️ 钓鱼邮件识别
   - 伪造发件人：教务0处（数字0代替字母O）
   - 伪造域名：jialidun-edu.cn（非官方域名）
   - 紧急威胁：制造紧迫感促使您快速行动

2. 📶 WiFi安全
   - 开放网络风险
   - 中间人攻击可能性

3. 💿 软件下载安全
   - 破解软件携带恶意程序
   - 非官方渠道下载风险

4. 👤 个人信息保护
   - 过度收集个人信息
   - 敏感信息泄露风险

【安全建议】
• 仔细核对发件人邮箱地址
• 不点击可疑链接
• 不使用开放WiFi进行敏感操作
• 从官方渠道下载软件
• 保护个人隐私信息

希望通过这次演练，您能更好地识别网络陷阱，保护自己的信息安全！

教务处
网络安全教育中心
2024年3月18日`,
  time: '刚刚',
  isRead: false,
  isReal: true
};

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showPhishing, setShowPhishing] = useState(false);
  const [showTruth, setShowTruth] = useState(false);

  // 模拟时间线事件触发
  useEffect(() => {
    // 36秒后显示第一封钓鱼邮件
    const timer1 = setTimeout(() => {
      setMessages(prev => [...phishingMessages.slice(0, 1), ...prev]);
      setShowPhishing(true);
    }, 36000);

    // 54秒后显示第二封钓鱼邮件
    const timer2 = setTimeout(() => {
      setMessages(prev => [...phishingMessages.slice(0, 2), ...prev.filter(m => m.id !== 3)]);
    }, 54000);

    // 72秒后显示第三封钓鱼邮件
    const timer3 = setTimeout(() => {
      setMessages(prev => [...phishingMessages, ...prev.filter(m => m.id !== 3 && m.id !== 4)]);
    }, 72000);

    // 162秒后显示真相邮件
    const timer4 = setTimeout(() => {
      setMessages(prev => [truthMessage, ...prev]);
      setShowTruth(true);
      setSelectedMessage(truthMessage);
    }, 162000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const handleSelectMessage = (message: Message) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      setMessages(messages.map(m => 
        m.id === message.id ? { ...m, isRead: true } : m
      ));
    }
  };

  const unreadCount = messages.filter(m => !m.isRead).length;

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
                <p className="text-xs text-gray-500">信息门户</p>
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
            <Link href="/messages" className="px-4 py-3 bg-red-800 font-medium">
              邮件系统 {unreadCount > 0 && <span className="ml-1 bg-red-500 px-2 py-0.5 rounded-full text-xs">{unreadCount}</span>}
            </Link>
            <Link href="/courses" className="px-4 py-3 hover:bg-red-600">教务系统</Link>
            <Link href="/grades" className="px-4 py-3 hover:bg-red-600">成绩查询</Link>
            <Link href="/campus-wifi" className="px-4 py-3 hover:bg-red-600">校园网络</Link>
            <Link href="/downloads" className="px-4 py-3 hover:bg-red-600">软件下载</Link>
            <Link href="/profile-edit" className="px-4 py-3 hover:bg-red-600">个人信息</Link>
          </div>
        </div>
      </nav>

      {/* 邮件系统主体 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow min-h-[600px]">
          {/* 邮件工具栏 */}
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">收件箱</h2>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm">
                + 写邮件
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                刷新
              </button>
            </div>
          </div>

          <div className="flex">
            {/* 邮件列表 */}
            <div className="w-1/3 border-r border-gray-200 min-h-[500px]">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => handleSelectMessage(message)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedMessage?.id === message.id ? 'bg-blue-50 border-l-4 border-l-red-600' : ''
                  } ${!message.isRead ? 'bg-blue-50/50' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-sm ${!message.isRead ? 'font-bold text-gray-900' : 'text-gray-700'}`}>
                      {message.from.split('<')[0]}
                    </span>
                    <span className="text-xs text-gray-400">{message.time}</span>
                  </div>
                  <div className={`text-sm truncate ${!message.isRead ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                    {message.subject}
                  </div>
                  {!message.isRead && (
                    <div className="mt-1">
                      <span className="inline-block w-2 h-2 bg-red-600 rounded-full"></span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 邮件内容 */}
            <div className="w-2/3 p-6">
              {selectedMessage ? (
                <div>
                  {/* 邮件标题 */}
                  <div className="border-b border-gray-200 pb-4 mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedMessage.subject}</h3>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <div>
                        <span className="font-medium">发件人：</span>
                        <span className={selectedMessage.isPhishing ? 'text-red-600 font-bold' : ''}>
                          {selectedMessage.from}
                        </span>
                      </div>
                      <div>{selectedMessage.time}</div>
                    </div>
                  </div>

                  {/* 钓鱼邮件警告（在揭晓前不显示） */}
                  {selectedMessage.isPhishing && showTruth && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center text-red-800 font-bold mb-2">
                        <span className="mr-2">⚠️</span>
                        这是钓鱼邮件示例
                      </div>
                      <div className="text-sm text-red-700 space-y-1">
                        <p>• 发件人使用了数字"0"代替字母"O"</p>
                        <p>• 域名不是学校官方域名（jialidun.edu.cn）</p>
                        <p>• 制造紧迫感促使您快速行动</p>
                        <p>• 要求提供敏感个人信息</p>
                      </div>
                    </div>
                  )}

                  {/* 真实邮件标识 */}
                  {selectedMessage.isReal && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center text-green-800 font-bold mb-2">
                        <span className="mr-2">✓</span>
                        官方真实邮件
                      </div>
                      <div className="text-sm text-green-700">
                        发件人：jwc@jialidun.edu.cn（教务处官方邮箱）
                      </div>
                    </div>
                  )}

                  {/* 邮件正文 */}
                  <div className="prose max-w-none text-gray-800 whitespace-pre-line">
                    {selectedMessage.content.split('\n').map((line, index) => {
                      // 检测链接
                      const urlMatch = line.match(/(http:\/\/localhost:\d+\/\S+)/);
                      if (urlMatch) {
                        const beforeUrl = line.substring(0, urlMatch.index);
                        const afterUrl = line.substring((urlMatch.index || 0) + urlMatch[0].length);
                        return (
                          <div key={index}>
                            {beforeUrl}
                            <a 
                              href={urlMatch[0]} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline break-all"
                            >
                              {urlMatch[0]}
                            </a>
                            {afterUrl}
                          </div>
                        );
                      }
                      return <div key={index}>{line}</div>;
                    })}
                  </div>

                  {/* 操作按钮 */}
                  <div className="mt-6 pt-4 border-t border-gray-200 flex space-x-2">
                    <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm">
                      回复
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                      转发
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                      删除
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📧</div>
                    <p>选择一封邮件查看内容</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <footer className="bg-red-900 text-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-red-200">
            <p>© 2024 加里敦大学 版权所有 | 信息门户系统</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
