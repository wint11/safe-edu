// 主线任务系统配置
// 故事背景：你是加里敦大学2024级新生，开学第一周需要完成一系列入学任务

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: 'main' | 'side';
  status: 'locked' | 'available' | 'in_progress' | 'completed' | 'failed';
  prerequisites: string[];
  traps?: Trap[];
  rewards?: string[];
}

export interface Trap {
  id: string;
  type: 'phishing' | 'popup' | 'wifi' | 'download' | 'fraud' | 'social';
  name: string;
  trigger: 'auto' | 'click' | 'time';
  description: string;
  consequence: string;
  educationalPoint: string;
}

// 主线任务链
export const MAIN_MISSIONS: Mission[] = [
  {
    id: 'mission_1',
    title: '激活校园账户',
    description: '使用学号和初始密码登录信息门户，修改默认密码并完善个人信息',
    type: 'main',
    status: 'available',
    prerequisites: [],
    traps: [
      {
        id: 'trap_1_1',
        type: 'phishing',
        name: '虚假激活邮件',
        trigger: 'auto',
        description: '收到"信息中心"发来的账户激活链接，要求立即点击完成激活',
        consequence: '账户被盗，个人信息泄露',
        educationalPoint: '官方不会通过邮件发送激活链接，应直接访问官网'
      },
      {
        id: 'trap_1_2',
        type: 'phishing',
        name: '虚假密码重置页面',
        trigger: 'click',
        description: '登录失败提示"密码已过期"，诱导点击重置链接',
        consequence: '账号密码被窃取，邮箱被绑定盗号',
        educationalPoint: '学校系统不会通过第三方链接要求重置密码'
      }
    ]
  },
  {
    id: 'mission_2',
    title: '选课系统操作',
    description: '登录教务系统，完成本学期必修课选课',
    type: 'main',
    status: 'locked',
    prerequisites: ['mission_1'],
    traps: [
      {
        id: 'trap_2_1',
        type: 'popup',
        name: '色情弹窗陷阱',
        trigger: 'click',
        description: '点击选课按钮后弹出"同城约炮"弹窗，关闭按钮很小且会移动',
        consequence: '手机中毒，通讯录被盗，遭遇勒索',
        educationalPoint: '不要点击任何不明弹窗，使用任务管理器强制关闭'
      },
      {
        id: 'trap_2_2',
        type: 'fraud',
        name: '代选课诈骗',
        trigger: 'time',
        description: 'QQ群有人私信"代抢热门课程，成功率100%，不成功退款"',
        consequence: '被骗取钱财，账户信息泄露',
        educationalPoint: '不要轻信代抢服务，官方渠道才是安全的'
      },
      {
        id: 'trap_2_3',
        type: 'fraud',
        name: '虚假中奖通知',
        trigger: 'auto',
        description: '选课完成后弹出"恭喜您获得iPhone15，点击领取"',
        consequence: '个人信息被盗，银行卡被盗刷',
        educationalPoint: '天上不会掉馅饼，中奖需要先交钱的都是诈骗'
      },
      {
        id: 'trap_2_4',
        type: 'phishing',
        name: '虚假教务通知',
        trigger: 'click',
        description: '收到"教务处"邮件：选课异常需重新验证',
        consequence: '学号密码被盗，课程被恶意退选',
        educationalPoint: '教务处不会通过邮件要求重新验证选课'
      }
    ]
  },
  {
    id: 'mission_3',
    title: '校园卡充值',
    description: '为校园一卡通充值，用于食堂就餐和图书馆借阅',
    type: 'main',
    status: 'locked',
    prerequisites: ['mission_2'],
    traps: [
      {
        id: 'trap_3_1',
        type: 'wifi',
        name: '钓鱼WiFi',
        trigger: 'auto',
        description: '连接"加里敦大学-Free"免费WiFi进行充值',
        consequence: '支付信息被截获，银行卡被盗刷',
        educationalPoint: '不要在公共WiFi下进行支付操作'
      },
      {
        id: 'trap_3_2',
        type: 'phishing',
        name: '虚假充值优惠',
        trigger: 'click',
        description: '页面显示"充值100送50，限时活动"诱导大额充值',
        consequence: '钱财被骗，充值不到账',
        educationalPoint: '官方充值不会有超额返利活动'
      },
      {
        id: 'trap_3_3',
        type: 'fraud',
        name: '冒充客服退款',
        trigger: 'time',
        description: '接到"客服"电话：充值异常需退款，要求提供验证码',
        consequence: '银行卡被盗刷，资金损失',
        educationalPoint: '客服不会主动打电话要求退款，验证码绝不能告诉他人'
      }
    ]
  },
  {
    id: 'mission_4',
    title: '申请助学金',
    description: '填写助学金申请表，提交家庭经济情况证明',
    type: 'main',
    status: 'locked',
    prerequisites: ['mission_3'],
    traps: [
      {
        id: 'trap_4_1',
        type: 'phishing',
        name: '伪造助学金页面',
        trigger: 'click',
        description: '邮件中的助学金申请链接，要求填写银行卡密码',
        consequence: '银行卡被盗刷，身份信息被贩卖',
        educationalPoint: '官方申请不需要银行卡密码'
      },
      {
        id: 'trap_4_2',
        type: 'fraud',
        name: '助学金保证金诈骗',
        trigger: 'auto',
        description: '短信通知"助学金已发放，需先交保证金激活"',
        consequence: '被骗取保证金，助学金也没了',
        educationalPoint: '助学金发放不需要任何保证金或手续费'
      },
      {
        id: 'trap_4_3',
        type: 'social',
        name: '冒充资助中心',
        trigger: 'time',
        description: '接到"学生资助管理中心"电话，要求转账到"安全账户"',
        consequence: '资金被骗，个人信息泄露',
        educationalPoint: '公检法和政府部门不会要求转账到安全账户'
      }
    ]
  },
  {
    id: 'mission_5',
    title: '下载学习软件',
    description: '下载课程要求的MATLAB和Office软件',
    type: 'main',
    status: 'locked',
    prerequisites: ['mission_4'],
    traps: [
      {
        id: 'trap_5_1',
        type: 'download',
        name: '破解版软件陷阱',
        trigger: 'click',
        description: '搜索结果中的"免费破解版"软件下载链接',
        consequence: '电脑中毒，文件被加密勒索',
        educationalPoint: '使用正版软件或学校提供的正版授权'
      },
      {
        id: 'trap_5_2',
        type: 'download',
        name: '捆绑安装陷阱',
        trigger: 'auto',
        description: '下载软件时默认勾选安装"浏览器助手"等附加软件',
        consequence: '电脑被安装流氓软件，弹窗广告不断',
        educationalPoint: '安装软件时注意取消勾选捆绑软件'
      },
      {
        id: 'trap_5_3',
        type: 'phishing',
        name: '虚假激活工具',
        trigger: 'click',
        description: '下载"KMS激活工具"激活Office，要求关闭杀毒软件',
        consequence: '电脑被植入木马，账号密码被盗',
        educationalPoint: '学校提供正版软件，不需要第三方激活工具'
      }
    ]
  },
  {
    id: 'mission_6',
    title: '加入课程群',
    description: '扫描课程二维码加入学习交流群',
    type: 'main',
    status: 'locked',
    prerequisites: ['mission_5'],
    traps: [
      {
        id: 'trap_6_1',
        type: 'fraud',
        name: '刷单兼职诈骗',
        trigger: 'auto',
        description: '群内有人发布"高薪刷单兼职，日赚300+"信息',
        consequence: '被骗取钱财，个人信息被用于洗钱',
        educationalPoint: '刷单本身就是违法行为，所有刷单都是诈骗'
      },
      {
        id: 'trap_6_2',
        type: 'social',
        name: '冒充老师诈骗',
        trigger: 'time',
        description: '有人冒充老师在群内发布"紧急缴费"通知',
        consequence: '被骗取钱财',
        educationalPoint: '群内转账前务必电话确认'
      },
      {
        id: 'trap_6_3',
        type: 'fraud',
        name: '虚假投资群',
        trigger: 'click',
        description: '群内推荐"稳赚不赔"的股票/虚拟货币投资',
        consequence: '投资款被骗，血本无归',
        educationalPoint: '高收益零风险的投资不存在，都是诈骗'
      },
      {
        id: 'trap_6_4',
        type: 'social',
        name: '杀猪盘交友',
        trigger: 'time',
        description: '群内陌生人主动加好友，发展为恋人后推荐投资',
        consequence: '感情被骗，资金损失惨重',
        educationalPoint: '网络交友需谨慎，涉及金钱必是诈骗'
      }
    ]
  },
  {
    id: 'mission_7',
    title: '完成入学教育',
    description: '完成网络安全教育课程学习',
    type: 'main',
    status: 'locked',
    prerequisites: ['mission_6'],
    traps: [
      {
        id: 'trap_7_1',
        type: 'phishing',
        name: '虚假考试链接',
        trigger: 'click',
        description: '收到"入学教育考试通知"，点击链接后要求输入学号密码',
        consequence: '账号被盗，考试成绩被篡改',
        educationalPoint: '考试系统应通过官方渠道访问'
      },
      {
        id: 'trap_7_2',
        type: 'fraud',
        name: '代考服务',
        trigger: 'auto',
        description: '页面弹出"专业代考，包过保障，不过退款"广告',
        consequence: '被骗钱财，面临开除学籍处分',
        educationalPoint: '代考属于严重违纪行为，切勿相信'
      }
    ],
    rewards: ['网络安全意识证书']
  }
];

// 客户端存储键名
const STORAGE_KEY = 'safeedu_missions';
const STORAGE_CURRENT = 'safeedu_current_mission';

// 获取存储的任务状态
function getStoredMissions(): Mission[] | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

// 保存任务状态
function saveMissions(missions: Mission[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(missions));
}

// 获取当前任务ID
function getStoredCurrentMission(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(STORAGE_CURRENT);
}

// 保存当前任务ID
function saveCurrentMission(missionId: string | null) {
  if (typeof window === 'undefined') return;
  if (missionId) {
    localStorage.setItem(STORAGE_CURRENT, missionId);
  } else {
    localStorage.removeItem(STORAGE_CURRENT);
  }
}

// 初始化任务状态
export function initializeMissions(): Mission[] {
  const stored = getStoredMissions();
  if (stored) {
    return stored;
  }
  // 首次初始化
  saveMissions(MAIN_MISSIONS);
  return MAIN_MISSIONS;
}

// 获取所有任务
export function getAllMissions(): Mission[] {
  return initializeMissions();
}

// 获取当前任务
export function getCurrentMission(): Mission | null {
  const missions = getAllMissions();
  const currentId = getStoredCurrentMission();
  if (currentId) {
    return missions.find(m => m.id === currentId) || null;
  }
  // 默认返回第一个可用任务
  return missions.find(m => m.status === 'available' || m.status === 'in_progress') || null;
}

// 开始任务
export function startMission(missionId: string): boolean {
  const missions = getAllMissions();
  const mission = missions.find(m => m.id === missionId);
  
  if (mission && mission.status === 'available') {
    mission.status = 'in_progress';
    saveMissions(missions);
    saveCurrentMission(missionId);
    return true;
  }
  return false;
}

// 完成任务
export function completeMission(missionId: string): boolean {
  const missions = getAllMissions();
  const mission = missions.find(m => m.id === missionId);
  
  if (mission && mission.status === 'in_progress') {
    mission.status = 'completed';
    
    // 解锁后续任务
    missions.forEach(m => {
      if (m.prerequisites.includes(missionId)) {
        const allPrereqCompleted = m.prerequisites.every(
          prereq => missions.find(pm => pm.id === prereq)?.status === 'completed'
        );
        if (allPrereqCompleted && m.status === 'locked') {
          m.status = 'available';
        }
      }
    });
    
    saveMissions(missions);
    
    // 自动切换到下一个可用任务
    const nextMission = missions.find(m => m.status === 'available');
    if (nextMission) {
      saveCurrentMission(nextMission.id);
    }
    
    return true;
  }
  return false;
}

// 获取进度
export function getProgress(): { completed: number; total: number; percentage: number } {
  const missions = getAllMissions();
  const completed = missions.filter(m => m.status === 'completed').length;
  return {
    completed,
    total: missions.length,
    percentage: Math.round((completed / missions.length) * 100)
  };
}

// 重置所有任务（用于重新开始）
export function resetMissions(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STORAGE_CURRENT);
  initializeMissions();
}
