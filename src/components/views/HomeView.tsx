import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  History,
  RotateCcw,
  X,
} from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { HERO_SLIDES, MISSION_MAP, MISSIONS } from '../../data/missions';
import {
  BadgeEmblem,
  GoldMedalIcon,
  ZoneIcon,
} from '../icons/RailwayIcons';

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export const HomeView: React.FC = () => {
  const {
    completedCount,
    completedRecords,
    recommendedNextMissionId,
    isMissionCompleted,
    openMissionIntro,
    openGrandComplete,
    resetAllProgress,
  } = useQuest();

  const [slideIdx, setSlideIdx] = useState(0);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const recommendedMission = recommendedNextMissionId
    ? MISSION_MAP[recommendedNextMissionId]
    : null;

  const progressPct = Math.round((completedCount / 5) * 100);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 36) {
      if (diff < 0) {
        setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#E4DDD1] text-[#302D28]">
      {/* A. 頁首 Header */}
      <header className="sticky top-0 z-20 bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-[#D4CBB9] px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/assets/aistudio/___-1-13_9b6ab546.png"
            alt=""
            aria-hidden="true"
            className="w-7 h-7 object-contain shrink-0"
          />
          <h1 className="font-serif-heritage text-base font-bold text-[#302D28] tracking-wide truncate">
            鐵道時光探索任務
          </h1>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 bg-[#E4DDD1]/60 px-2.5 py-1 rounded-lg border border-[#D4CBB9]">
          <GoldMedalIcon className="w-4 h-4" />
          <span className="font-mono-num text-sm font-bold text-[#302D28]">
            {completedCount}/5
          </span>
        </div>
      </header>

      <main className="px-4 pt-3.5 pb-6 space-y-5">
        {/* B. 展區主視覺 Hero Banner */}
        <section
          aria-label="國家鐵道博物館主視覺輪播"
          className="relative rounded-2xl overflow-hidden border border-[#CBBFA8] bg-[#302D28] aspect-[16/10] select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.caption}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}
          {/* Measured gradient scrim for text legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1F1C18]/90 via-[#1F1C18]/45 to-[#1F1C18]/20"
            aria-hidden="true"
          />

          <div className="relative z-10 h-full flex flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.16em] text-[#F5F0E8]/90 font-medium">
                NATIONAL RAILWAY MUSEUM TAIPEI
              </span>
            </div>

            <div className="space-y-1 pb-3">
              <h2 className="font-serif-heritage text-2xl font-bold text-[#F5F0E8] leading-tight tracking-wide">
                國家鐵道博物館
              </h2>
              <p className="text-xs text-[#E4DDD1] font-medium tracking-wide">
                鐵道時光探索任務 · Railway Discovery Quest
              </p>
            </div>
          </div>

          {/* Carousel dots */}
          <div className="absolute bottom-2.5 left-0 right-0 z-20 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`切換至第 ${idx + 1} 張展區照片：${slide.caption}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === slideIdx
                    ? 'w-5 bg-[#D8A25B]'
                    : 'w-1.5 bg-[#F5F0E8]/55 hover:bg-[#F5F0E8]/85'
                }`}
              />
            ))}
          </div>
        </section>

        {/* C. 探索任務進度票券（郵票鋸齒外框＋立體內卡） */}
        <section aria-label="探索任務進度票券" className="stamp-frame-wrap">
          <div className="stamp-frame">
            <span className="stamp-corner top-0 left-0" aria-hidden="true" />
            <span className="stamp-corner top-0 right-0" aria-hidden="true" />
            <span className="stamp-corner bottom-0 left-0" aria-hidden="true" />
            <span className="stamp-corner bottom-0 right-0" aria-hidden="true" />
            <span className="stamp-edge-top" aria-hidden="true" />
            <span className="stamp-edge-bottom" aria-hidden="true" />
            <span className="stamp-edge-left" aria-hidden="true" />
            <span className="stamp-edge-right" aria-hidden="true" />

            <div className="stamp-frame-body">
              <div className="bg-[#F0ECE4] rounded-[6px] shadow-[0_2px_7px_rgba(48,45,40,0.12)] px-3 pt-2.5 pb-2.5">
                {/* 標題與推薦下一站 */}
                <div className="relative">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-[13.5px] font-bold text-[#76736E] tracking-wide shrink-0">
                      探索任務進度表
                    </h2>
                    {recommendedMission ? (
                      <button
                        type="button"
                        onClick={() => openMissionIntro(recommendedMission.id, 'home')}
                        className="inline-flex items-baseline gap-1.5 text-[12.5px] font-medium text-[#76736E] hover:opacity-80 transition-opacity cursor-pointer shrink-0"
                      >
                        <span>推薦下一站</span>
                        <span className="font-mono-num font-bold text-[#B92E20]">
                          {recommendedMission.id}・{recommendedMission.zoneName}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={openGrandComplete}
                        className="inline-flex items-baseline gap-1 text-[12.5px] font-bold text-[#B92E20] hover:underline cursor-pointer shrink-0"
                      >
                        <span>全區探索完成！查看紀念</span>
                      </button>
                    )}
                  </div>

                  {/* 復古折線箭頭裝飾 */}
                  <svg
                    viewBox="0 0 310 20"
                    className="w-full h-5 -mt-2 mb-1 pointer-events-none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M104 2 L119 14.5 L306 14.5 L295 19"
                      fill="none"
                      stroke="#533E2D"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* 黑色外框藥丸進度條 */}
                <div
                  className="w-full h-3.5 rounded-full border-[1.5px] border-[#2A2622] bg-white p-[1.5px] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={completedCount}
                  aria-valuemin={0}
                  aria-valuemax={5}
                >
                  <div
                    className="h-full rounded-full bg-[#627D60] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {/* 五枚圓形徽章列 */}
                <div className="grid grid-cols-5 gap-1 pt-3">
                  {MISSIONS.map((mission) => {
                    const unlocked = isMissionCompleted(mission.id);
                    const badgeShortLabel = mission.badgeName.replace('徽章', '');
                    return (
                      <button
                        key={mission.id}
                        type="button"
                        onClick={() => openMissionIntro(mission.id, 'home')}
                        className="flex flex-col items-center gap-1.5 py-0.5 rounded-lg hover:bg-[#E4DDD1]/55 transition-colors cursor-pointer group"
                      >
                        <BadgeEmblem missionId={mission.id} unlocked={unlocked} size="sm" />
                        <span
                          className={`text-[10.5px] leading-tight text-center font-medium whitespace-nowrap ${
                            unlocked ? 'text-[#302D28]' : 'text-[#76736E]'
                          } group-hover:text-[#354B43]`}
                        >
                          {badgeShortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* D. 五大展區探索任務 */}
        <section aria-label="五大展區探索任務" className="space-y-2.5">
          <div className="flex items-baseline justify-between px-0.5">
            <h2 className="font-serif-heritage text-base font-bold text-[#302D28]">
              五大展區探索任務
            </h2>
            <span className="text-xs text-[#807B73]">自由選擇展區順序探索</span>
          </div>

          <div className="space-y-2.5">
            {MISSIONS.map((mission) => {
              const done = isMissionCompleted(mission.id);
              return (
                <button
                  key={mission.id}
                  type="button"
                  onClick={() => openMissionIntro(mission.id, 'home')}
                  className="w-full text-left bg-[#EFEAE1] hover:bg-[#F5F0E8] active:scale-[0.99] border border-[#6E5C49] rounded-xl px-3.5 py-3 flex items-center gap-3.5 transition-all cursor-pointer"
                >
                  {/* 左側綠色圓角方形圖樣 */}
                  <div
                    className={`relative w-[52px] h-[52px] rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      done ? 'bg-[#4C654A] ring-2 ring-[#D8A25B]/80' : 'bg-[#627D60]'
                    }`}
                  >
                    <ZoneIcon missionId={mission.id} className="w-8 h-8" tone="onGreen" />
                    {done && (
                      <span
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D8A25B] text-[#302D28] flex items-center justify-center border border-[#EFEAE1]"
                        aria-label="已完成"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                    )}
                  </div>

                  {/* 中央與右側資訊 */}
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-3.5">
                        <span className="text-[14px] font-medium text-[#627D60] truncate">
                          {mission.zoneName}
                        </span>
                        <span className="font-mono-num text-[14px] font-medium text-[#EDA245] shrink-0">
                          {mission.id}
                        </span>
                      </div>
                      <h3 className="text-[14.5px] font-medium text-[#1E1B18] leading-snug truncate">
                        {mission.missionTitle}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="flex flex-col items-end">
                        <span className="text-[12.5px] text-[#7E7B76]">
                          {mission.estimatedTime}
                        </span>
                        {done && (
                          <span className="text-[10.5px] font-semibold text-[#627D60]">
                            已完成
                          </span>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#7E7B76] stroke-[1.7] shrink-0" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* E. 頁面底部功能：歷史探索紀錄 & 重置測試進度 */}
        <section aria-label="探索紀錄與原型測試控制" className="pt-1 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className="min-h-[44px] bg-[#F5F0E8] hover:bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl px-3 py-2.5 flex items-center justify-center gap-2 text-xs font-semibold text-[#302D28] transition-colors cursor-pointer"
            >
              <History className="w-4 h-4 text-[#66836A]" />
              <span>歷史探索紀錄</span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="min-h-[44px] bg-[#F5F0E8] hover:bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl px-3 py-2.5 flex items-center justify-center gap-2 text-xs font-semibold text-[#B92E20] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>重置測試進度</span>
            </button>
          </div>

          {showHistory && (
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#D4CBB9] pb-2">
                <h3 className="text-xs font-bold text-[#302D28]">
                  已完成任務紀錄（{completedRecords.length}/5）
                </h3>
                <button
                  type="button"
                  onClick={() => setShowHistory(false)}
                  aria-label="關閉歷史探索紀錄"
                  className="text-[#807B73] hover:text-[#302D28] p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {completedRecords.length === 0 ? (
                <p className="text-xs text-[#807B73] py-2 text-center">
                  尚未完成任何展區任務，請從上方任務列表或互動地圖展開探索。
                </p>
              ) : (
                <ul className="space-y-2">
                  {completedRecords.map((rec) => {
                    const m = MISSION_MAP[rec.missionId];
                    return (
                      <li
                        key={rec.missionId}
                        className="flex items-center justify-between text-xs gap-2 py-1 border-b border-[#E4DDD1] last:border-b-0"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono-num font-bold text-[#66836A]">
                            {m.id}
                          </span>
                          <span className="font-medium text-[#302D28] truncate">
                            {m.zoneName} · {m.missionTitle}
                          </span>
                        </div>
                        <span className="font-mono-num text-[11px] text-[#807B73] shrink-0">
                          {formatDateTime(rec.completedAt)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </section>
      </main>

      {/* 重置確認視窗 */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 bg-[#302D28]/60 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-[330px] bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="space-y-1.5">
              <h3
                id="reset-dialog-title"
                className="font-serif-heritage text-base font-bold text-[#302D28]"
              >
                重置測試進度確認
              </h3>
              <p className="text-xs text-[#807B73] leading-relaxed">
                確定要清除所有已完成的展區任務、關卡進行紀錄與紀念徽章嗎？此動作無法復原。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="min-h-[44px] rounded-xl border border-[#D4CBB9] bg-[#E4DDD1] text-xs font-semibold text-[#302D28] hover:bg-[#DDD4C5] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setShowResetConfirm(false);
                  setShowHistory(false);
                }}
                className="min-h-[44px] rounded-xl bg-[#B92E20] text-xs font-semibold text-[#F5F0E8] hover:bg-[#9D2519] cursor-pointer"
              >
                確認重置
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
