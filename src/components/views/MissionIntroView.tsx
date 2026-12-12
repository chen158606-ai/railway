import React from 'react';
import { ArrowLeft, CheckCircle2, QrCode } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';
import { GoldMedalIcon, RailwayLogoIcon } from '../icons/RailwayIcons';

export const MissionIntroView: React.FC = () => {
  const {
    selectedMissionId,
    completedCount,
    isMissionCompleted,
    goBackFromDetail,
    openScannerForMission,
  } = useQuest();

  const mission = MISSION_MAP[selectedMissionId];
  const completed = isMissionCompleted(mission.id);

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-hidden">
      {/* A. 頁首 */}
      <header className="shrink-0 bg-[#F5F0E8] border-b border-[#D4CBB9] px-3 h-14 flex items-center justify-between z-20">
        <button
          type="button"
          onClick={goBackFromDetail}
          className="min-h-[44px] px-2 flex items-center gap-1.5 text-sm font-semibold text-[#302D28] hover:text-[#354B43] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-1.5 bg-[#E4DDD1]/60 px-2.5 py-1 rounded-lg border border-[#D4CBB9]">
          <GoldMedalIcon className="w-4 h-4" />
          <span className="font-mono-num text-sm font-bold text-[#302D28]">
            {completedCount}/5
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* B. 展區實景主視覺 */}
        <section className="relative w-full aspect-[16/10] bg-[#302D28] overflow-hidden">
          <img
            src={mission.photo}
            alt={mission.zoneName}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1F1C18]/90 via-[#1F1C18]/45 to-[#1F1C18]/20"
            aria-hidden="true"
          />
          <div className="absolute inset-0 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 text-[#F5F0E8]/90 text-[11px] font-medium tracking-wider">
                <RailwayLogoIcon className="w-4 h-4 text-[#D8A25B]" />
                <span className="font-mono-num">{mission.id}</span>
                <span aria-hidden="true">·</span>
                <span>{mission.englishName}</span>
              </div>
              {completed && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D8A25B] bg-[#1F1C18]/75 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>已完成</span>
                </span>
              )}
            </div>

            <div className="space-y-0.5">
              <h1 className="font-serif-heritage text-2xl font-bold text-[#F5F0E8]">
                {mission.zoneName}
              </h1>
              <p className="text-sm font-medium text-[#E4DDD1]">
                {mission.missionTitle}
              </p>
            </div>
          </div>
        </section>

        <div className="px-4 pt-4 space-y-4">
          {/* C. 展區情境故事卡片 */}
          <section className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-4 space-y-2">
            <h2 className="font-serif-heritage text-sm font-bold text-[#354B43]">
              展區情境故事
            </h2>
            <p className="text-[13.5px] text-[#302D28] leading-relaxed">
              {mission.story}
            </p>
          </section>

          {/* D. 任務目標與流程卡片 */}
          <section className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-4 space-y-3">
            <div className="space-y-1.5">
              <h2 className="font-serif-heritage text-sm font-bold text-[#354B43]">
                任務目標
              </h2>
              <p className="text-[13.5px] text-[#302D28] leading-relaxed">
                {mission.objectiveSummary}
              </p>
            </div>

            <div className="border-t border-[#D4CBB9]" />

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#807B73]">預計完成任務</h3>
                <span className="text-xs text-[#807B73]">
                  預估時間：{mission.estimatedTime}
                </span>
              </div>

              <ol className="space-y-2.5">
                {mission.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#66836A] text-[#F5F0E8] font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-[13px] text-[#302D28] leading-snug">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      </div>

      {/* E. 任務啟動按鈕 */}
      <div className="shrink-0 bg-[#F5F0E8] border-t border-[#D4CBB9] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => openScannerForMission(mission.id, 'intro')}
          className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] active:scale-[0.99] text-[#F5F0E8] font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <QrCode className="w-5 h-5" />
          <span>
            {completed ? '再次掃描 QR Code 體驗任務' : '掃描 QR Code 啟動任務'}
          </span>
        </button>
      </div>
    </div>
  );
};
