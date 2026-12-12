import React from 'react';
import { Award, Compass, Map, Sparkles } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';
import { BadgeEmblem } from '../icons/RailwayIcons';

export const MissionCompleteView: React.FC = () => {
  const {
    justUnlockedMissionId,
    selectedMissionId,
    isNewUnlock,
    completedCount,
    recommendedNextMissionId,
    navigateTab,
    openMissionIntro,
    openGrandComplete,
  } = useQuest();

  const missionId = justUnlockedMissionId ?? selectedMissionId;
  const mission = MISSION_MAP[missionId];
  const nextMission = recommendedNextMissionId
    ? MISSION_MAP[recommendedNextMissionId]
    : null;

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-y-auto no-scrollbar">
      <main className="flex-1 px-4 py-6 flex flex-col justify-between gap-5">
        {/* 印章解鎖與標題 */}
        <section className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#66836A]">
            <Sparkles className="w-4 h-4 text-[#D8A25B]" />
            <span>
              {isNewUnlock ? '恭喜解鎖全新紀念徽章' : '任務完成重溫紀錄'}
            </span>
          </div>

          <div className="flex justify-center py-2 relative">
            <div className="animate-stamp-slap">
              <BadgeEmblem missionId={mission.id} unlocked={true} size="lg" />
            </div>
            <div className="absolute -bottom-1 right-10 border-2 border-[#B92E20] text-[#B92E20] px-2 py-0.5 rounded font-serif-heritage text-[11px] font-bold tracking-widest rotate-[-10deg] bg-[#F5F0E8]/90">
              探索完成
            </div>
          </div>

          <div className="space-y-1">
            <p className="font-mono-num text-xs font-bold text-[#66836A]">
              {mission.id} · {mission.zoneName}
            </p>
            <h1 className="font-serif-heritage text-xl font-bold text-[#302D28]">
              {mission.badgeName} 已收錄！
            </h1>
            <p className="text-xs text-[#807B73]">{mission.missionTitle}</p>
          </div>

          {/* 進度條 */}
          <div className="bg-[#E4DDD1]/75 border border-[#D4CBB9] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#302D28]">全區探索總進度</span>
              <span className="font-mono-num font-bold text-[#354B43]">
                {completedCount}/5
              </span>
            </div>
            <div className="h-2 bg-[#D4CBB9] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#66836A] rounded-full transition-all duration-500"
                style={{ width: `${(completedCount / 5) * 100}%` }}
              />
            </div>
          </div>
        </section>

        {/* 簡短歷史文化資訊 */}
        <section className="bg-[#F1EBE2] border border-[#D4CBB9] rounded-2xl p-4 space-y-1.5">
          <h2 className="font-serif-heritage text-sm font-bold text-[#354B43]">
            鐵道文化小知識
          </h2>
          <p className="text-xs text-[#302D28] leading-relaxed">
            {mission.culturalNote}
          </p>
        </section>

        {/* 操作按鈕 */}
        <section className="space-y-2.5 pb-2">
          {completedCount === 5 ? (
            <button
              type="button"
              onClick={openGrandComplete}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#D8A25B]" />
              <span>鐵道時光探索完成！查看全區紀念</span>
            </button>
          ) : (
            nextMission && (
              <button
                type="button"
                onClick={() => openMissionIntro(nextMission.id, 'home')}
                className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>前往下一推薦展區：{nextMission.zoneName}</span>
              </button>
            )
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigateTab('map')}
              className="min-h-[44px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Map className="w-4 h-4" />
              <span>返回互動地圖</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTab('badges')}
              className="min-h-[44px] rounded-xl bg-[#F5F0E8] hover:bg-[#F1EBE2] border border-[#D4CBB9] text-[#302D28] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#66836A]" />
              <span>查看徽章</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
