import React, { useState } from 'react';
import { Award, CheckCircle2, Sparkles, X } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP, MISSIONS } from '../../data/missions';
import { MissionId } from '../../types/mission';
import { BadgeEmblem, GoldMedalIcon } from '../icons/RailwayIcons';

function formatDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export const BadgesView: React.FC = () => {
  const {
    completedCount,
    isMissionCompleted,
    getCompletedAt,
    openMissionIntro,
    openGrandComplete,
  } = useQuest();

  const [detailId, setDetailId] = useState<MissionId | null>(null);
  const detailMission = detailId ? MISSION_MAP[detailId] : null;
  const detailUnlocked = detailId ? isMissionCompleted(detailId) : false;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#E4DDD1] text-[#302D28]">
      {/* 頁首 */}
      <header className="sticky top-0 z-20 bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-[#D4CBB9] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#66836A]" />
          <h1 className="font-serif-heritage text-base font-bold text-[#302D28]">
            全區紀念徽章（5枚）
          </h1>
        </div>
        <div className="flex items-center gap-1.5 bg-[#E4DDD1]/60 px-2.5 py-1 rounded-lg border border-[#D4CBB9]">
          <GoldMedalIcon className="w-4 h-4" />
          <span className="font-mono-num text-sm font-bold text-[#302D28]">
            {completedCount}/5
          </span>
        </div>
      </header>

      <main className="px-4 py-4 space-y-3">
        {/* 五個任務全數完成紀念入口 */}
        {completedCount === 5 && (
          <div className="bg-[#354B43] text-[#F5F0E8] rounded-xl p-4 border border-[#D8A25B] flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D8A25B]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>全區任務達成</span>
              </div>
              <p className="font-serif-heritage text-base font-bold">
                鐵道時光探索完成！
              </p>
            </div>
            <button
              type="button"
              onClick={openGrandComplete}
              className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#D8A25B] text-[#302D28] text-xs font-bold shrink-0 hover:bg-[#c9924b] cursor-pointer"
            >
              查看紀念證書
            </button>
          </div>
        )}

        {/* 徽章收集進度提示 */}
        <p className="text-xs text-[#807B73] px-0.5">
          完成各展區探索任務即可解鎖復古紀念徽章，點擊徽章卡片可檢視詳細介紹與取得紀錄。
        </p>

        {/* 五枚徽章垂直卡片 */}
        <div className="space-y-3">
          {MISSIONS.map((mission) => {
            const unlocked = isMissionCompleted(mission.id);
            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => setDetailId(mission.id)}
                className={`w-full text-left rounded-2xl px-4 py-3.5 flex items-center gap-4 transition-all cursor-pointer ${
                  unlocked
                    ? 'bg-[#F5F1EA] ring-1 ring-[#627D60]/40 hover:bg-[#FAF7F2]'
                    : 'bg-[#F0ECE4] hover:bg-[#F5F1EA]'
                }`}
              >
                <BadgeEmblem missionId={mission.id} unlocked={unlocked} size="md" />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2
                      className={`text-[17px] tracking-wide truncate ${
                        unlocked
                          ? 'text-[#302D28] font-bold'
                          : 'text-[#7A7A7A] font-medium'
                      }`}
                    >
                      {mission.badgeName}
                    </h2>
                    {unlocked && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#627D60] shrink-0"
                        aria-label="已解鎖"
                      />
                    )}
                  </div>
                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#EDA245] mt-1 truncate">
                    {mission.englishName}
                  </p>
                </div>

                {/* 右側大型任務編號 */}
                <span
                  className={`font-mono-num text-[32px] font-normal leading-none shrink-0 ${
                    unlocked ? 'text-[#627D60]' : 'text-[#7D7D7D]'
                  }`}
                >
                  {mission.id}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {/* 徽章介紹與取得紀錄彈窗 */}
      {detailMission && (
        <div
          className="fixed inset-0 z-50 bg-[#302D28]/60 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[340px] bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 space-y-4 shadow-xl relative">
            <button
              type="button"
              onClick={() => setDetailId(null)}
              aria-label="關閉徽章介紹"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center text-[#807B73] hover:text-[#302D28] hover:bg-[#E4DDD1] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center pt-1 space-y-2.5">
              <BadgeEmblem
                missionId={detailMission.id}
                unlocked={detailUnlocked}
                size="lg"
              />
              <div>
                <p className="font-mono-num text-xs font-bold text-[#66836A]">
                  徽章編號 {detailMission.id}
                </p>
                <h3 className="font-serif-heritage text-lg font-bold text-[#302D28]">
                  {detailMission.badgeName}
                </h3>
                <p className="text-[11px] font-semibold tracking-wider text-[#D8A25B]">
                  {detailMission.englishName}
                </p>
              </div>
            </div>

            {detailUnlocked ? (
              <div className="space-y-3">
                <div className="bg-[#E4DDD1]/70 border border-[#D4CBB9] rounded-xl p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[#807B73]">對應任務</span>
                    <span className="font-semibold text-[#302D28]">
                      {detailMission.zoneName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#807B73]">取得時間</span>
                    <span className="font-mono-num text-[#354B43] font-semibold">
                      {formatDate(getCompletedAt(detailMission.id))}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-[#302D28] leading-relaxed">
                  {detailMission.culturalNote}
                </p>
                <button
                  type="button"
                  onClick={() => setDetailId(null)}
                  className="w-full min-h-[44px] rounded-xl bg-[#354B43] text-[#F5F0E8] text-xs font-semibold hover:bg-[#2a3c35] cursor-pointer"
                >
                  關閉視窗
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-center">
                <p className="text-xs text-[#807B73] leading-relaxed">
                  完成「{detailMission.zoneName}」探索任務《{detailMission.missionTitle}
                  》即可解鎖這枚復古紀念徽章！
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const id = detailMission.id;
                    setDetailId(null);
                    openMissionIntro(id, 'badges');
                  }}
                  className="w-full min-h-[44px] rounded-xl bg-[#B92E20] text-[#F5F0E8] text-xs font-semibold hover:bg-[#9D2519] cursor-pointer"
                >
                  前往任務介紹
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
