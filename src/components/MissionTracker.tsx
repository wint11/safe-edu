'use client';

import { useState, useEffect } from 'react';
import { Mission, getAllMissions, getCurrentMission, getProgress, startMission, completeMission } from '@/config/mission';

export default function MissionTracker() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [currentMission, setCurrentMission] = useState<Mission | null>(null);
  const [progress, setProgress] = useState({ completed: 0, total: 0, percentage: 0 });
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 检查是否应该显示任务追踪器
    const checkVisibility = () => {
      const hasStarted = localStorage.getItem('safeedu_course_started');
      setIsVisible(!!hasStarted);
    };

    checkVisibility();
    const interval = setInterval(checkVisibility, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const updateMissions = () => {
      setMissions(getAllMissions());
      setCurrentMission(getCurrentMission());
      setProgress(getProgress());
    };

    updateMissions();
    const interval = setInterval(updateMissions, 1000);
    return () => clearInterval(interval);
  }, [isVisible]);

  const handleStartMission = (missionId: string) => {
    if (startMission(missionId)) {
      setMissions(getAllMissions());
      setCurrentMission(getCurrentMission());
    }
  };

  const handleCompleteMission = (missionId: string) => {
    if (completeMission(missionId)) {
      setMissions(getAllMissions());
      setCurrentMission(getCurrentMission());
      setProgress(getProgress());
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in_progress':
        return '🎯';
      case 'available':
        return '🔓';
      case 'locked':
        return '🔒';
      case 'failed':
        return '❌';
      default:
        return '⚪';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 border-green-300';
      case 'in_progress':
        return 'bg-blue-100 border-blue-300 animate-pulse';
      case 'available':
        return 'bg-yellow-50 border-yellow-200';
      case 'locked':
        return 'bg-gray-100 border-gray-200 opacity-50';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* 折叠状态 - 只显示当前任务 */}
      {!isExpanded && currentMission && (
        <button
          onClick={() => setIsExpanded(true)}
          className="bg-blue-600 text-white px-4 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-all flex items-center space-x-2"
        >
          <span className="text-xl">🎯</span>
          <div className="text-left">
            <p className="text-xs text-blue-200">当前任务</p>
            <p className="font-bold text-sm">{currentMission.title}</p>
          </div>
          <span className="text-xs bg-blue-800 px-2 py-1 rounded ml-2">
            {progress.percentage}%
          </span>
        </button>
      )}

      {/* 展开状态 - 显示所有任务 */}
      {isExpanded && (
        <div className="bg-white rounded-lg shadow-2xl border border-gray-200 w-80 max-h-[70vh] overflow-hidden">
          {/* 头部 */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">入学任务清单</h3>
                <p className="text-xs text-blue-200">完成所有任务，顺利入学</p>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-white hover:text-blue-200 text-xl"
              >
                ×
              </button>
            </div>
            
            {/* 进度条 */}
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span>总进度</span>
                <span>{progress.completed}/{progress.total}</span>
              </div>
              <div className="w-full bg-blue-800 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress.percentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* 任务列表 */}
          <div className="p-4 overflow-y-auto max-h-[50vh] space-y-3">
            {missions.map((mission, index) => (
              <div
                key={mission.id}
                className={`p-3 rounded-lg border-2 transition-all ${getStatusColor(mission.status)}`}
              >
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{getStatusIcon(mission.status)}</span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">任务 {index + 1}</span>
                      {mission.status === 'in_progress' && (
                        <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">
                          进行中
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-gray-800">{mission.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{mission.description}</p>
                    
                    {mission.status === 'locked' && mission.prerequisites.length > 0 && (
                      <p className="text-xs text-gray-400 mt-2">
                        🔒 需要先完成: {mission.prerequisites.map(prereq => {
                          const prereqMission = missions.find(m => m.id === prereq);
                          return prereqMission?.title;
                        }).join(', ')}
                      </p>
                    )}

                    {mission.status === 'available' && (
                      <button
                        onClick={() => handleStartMission(mission.id)}
                        className="mt-2 text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      >
                        开始任务
                      </button>
                    )}

                    {mission.status === 'in_progress' && (
                      <button
                        onClick={() => handleCompleteMission(mission.id)}
                        className="mt-2 text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        完成任务
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 底部提示 */}
          <div className="bg-gray-50 p-3 border-t text-xs text-gray-600">
            <p className="flex items-center">
              <span className="mr-2">💡</span>
              提示：完成任务过程中请保持警惕，注意识别网络诈骗！
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
