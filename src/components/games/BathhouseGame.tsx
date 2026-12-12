import React, { useState } from 'react';
import { Check, CheckCircle2, Droplets, QrCode, Sparkles } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';
import { GameHeader } from './GameHeader';

interface BathhouseSpot {
  id: string;
  name: string;
  hint: string;
  history: string;
  svg: React.ReactNode;
}

const SPOTS: BathhouseSpot[] = [
  {
    id: 'pool',
    name: '圓形大浴池',
    hint: '位於澡堂正中央，是工人下班泡澡洗去煤灰的核心空間。',
    history:
      '圓形下沉式磁磚浴池搭配階梯扶手，當年下班尖峰時段可同時容納數十位機廠師傅一起泡澡交流。',
    svg: (
      <svg viewBox="0 0 80 56" className="w-16 h-12" fill="none">
        <ellipse cx="40" cy="34" rx="28" ry="12" fill="#DCE4DD" stroke="#66836A" strokeWidth="2" />
        <ellipse cx="40" cy="34" rx="20" ry="8" fill="#B5C9BA" stroke="#354B43" strokeWidth="1.2" />
        <path d="M28 20C28 16 31 15 31 11M40 18C40 14 43 13 43 9M52 20C52 16 55 15 55 11" stroke="#66836A" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'steam',
    name: '機廠蒸汽加熱管線',
    hint: '抬頭看看牆面上的金屬管路，熱水可是靠鍋爐蒸氣加熱的！',
    history:
      '員工澡堂巧妙利用隔壁原動室鍋爐產生的餘熱蒸氣，透過管線直接導入浴池加熱，是節能實用的工業設計。',
    svg: (
      <svg viewBox="0 0 80 56" className="w-16 h-12" fill="none">
        <path d="M10 18H54V38H70" stroke="#354B43" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="18" r="5" fill="#D8A25B" stroke="#302D28" strokeWidth="1.5" />
        <path d="M54 24H64" stroke="#B92E20" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'window',
    name: '拱形採光窗',
    hint: '高挑牆面上整排半圓拱頂鋼窗，為澡堂引進自然光與通風。',
    history:
      '挑高屋架結合連續拱形高窗，不僅讓陽光灑落浴池，也能迅速排出沐浴時產生的大量水氣。',
    svg: (
      <svg viewBox="0 0 80 56" className="w-16 h-12" fill="none">
        <path d="M20 46V24C20 14 29 8 40 8C51 8 60 14 60 24V46H20Z" fill="#F5F0E8" stroke="#354B43" strokeWidth="2" />
        <line x1="40" y1="8" x2="40" y2="46" stroke="#66836A" strokeWidth="1.5" />
        <line x1="20" y1="28" x2="60" y2="28" stroke="#66836A" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'faucet',
    name: '水龍頭沖洗區',
    hint: '入池前必須先在池邊洗淨身上的油汙與灰塵。',
    history:
      '池畔設有一排低矮沖洗龍頭與木頭小凳，工人們遵守「先沖洗、再入池」的公共浴場禮儀，維持水質整潔。',
    svg: (
      <svg viewBox="0 0 80 56" className="w-16 h-12" fill="none">
        <path d="M22 18H46C51 18 54 21 54 26V30" stroke="#354B43" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M32 12V18M27 12H37" stroke="#D8A25B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M51 36L49 42M54 37L54 44M57 36L59 42" stroke="#66836A" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const LOCKER_NUMBERS = [12, 24, 38, 45];

export const BathhouseGame: React.FC = () => {
  const { gameState, updateBathhouse, openScannerForSubtask, completeMission } =
    useQuest();
  const state = gameState.bathhouse;
  const mission = MISSION_MAP['01'];
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null);

  const stage = state.stage;
  const checkedCount = state.checkedSpots.length;

  const setStage = (nextStage: 1 | 2 | 3 | 4) => {
    updateBathhouse((prev) => ({ ...prev, stage: nextStage }));
  };

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-hidden">
      <GameHeader
        missionId="01"
        stage={stage}
        hintText="依序完成入池前準備後，即可自由順序打卡四處澡堂特色空間。"
      />

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* 第一階段：情境推播 */}
        {stage === 1 && (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#CBBFA8] aspect-[16/10] bg-[#302D28]">
              <img
                src={mission.photo}
                alt="員工澡堂情境"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1C18]/85 via-[#1F1C18]/30 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 text-[#F5F0E8]">
                <p className="text-[11px] tracking-widest text-[#D8A25B] font-bold">
                  17:00 · 下班鐘聲響起
                </p>
                <h2 className="font-serif-heritage text-xl font-bold mt-0.5">
                  終於下班了！
                </h2>
              </div>
            </div>

            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-2.5">
              <p className="text-sm font-bold text-[#354B43]">
                辛苦了一天的修車師傅，準備洗去疲憊
              </p>
              <p className="text-xs text-[#302D28] leading-relaxed">
                在柴電工廠檢修完一整天火車後，工作服沾滿了機油與煤灰。走進充滿溫暖水氣的員工澡堂，先跟著規範做好入池準備，再好好探索這座歷史建築吧！
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStage(2)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              開始洗沐任務
            </button>
          </div>
        )}

        {/* 第二階段：實際體驗引導 */}
        {stage === 2 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
              <div>
                <h2 className="font-serif-heritage text-base font-bold text-[#302D28]">
                  入池前準備流程
                </h2>
                <p className="text-xs text-[#807B73] mt-0.5">
                  請依循當年鐵道職工的步驟完成準備（先領取復古號碼牌）。
                </p>
              </div>

              <ol className="space-y-2 text-xs">
                {[
                  '1. 在入口處脫鞋',
                  '2. 換上館內專用拖鞋',
                  '3. 取得復古木質號碼牌',
                  '4. 將衣物與隨身物品放入對應置物櫃',
                ].map((txt) => (
                  <li
                    key={txt}
                    className="bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl px-3 py-2.5 font-medium text-[#302D28] flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#66836A] shrink-0" />
                    <span>{txt}</span>
                  </li>
                ))}
              </ol>

              {/* 選擇復古號碼牌 */}
              <div className="pt-1 space-y-2">
                <p className="text-xs font-bold text-[#354B43]">
                  點選領取你的復古號碼牌：
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {LOCKER_NUMBERS.map((num) => {
                    const selected = state.lockerNumber === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() =>
                          updateBathhouse((prev) => ({
                            ...prev,
                            lockerNumber: num,
                          }))
                        }
                        className={`min-h-[48px] rounded-xl border font-mono-num text-sm font-bold flex flex-col items-center justify-center transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#354B43] text-[#D8A25B] border-[#D8A25B]'
                            : 'bg-[#F1EBE2] text-[#302D28] border-[#D4CBB9] hover:bg-[#E4DDD1]'
                        }`}
                      >
                        <span className="text-[9px] font-sans opacity-75">置物櫃</span>
                        <span>#{num}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-[11px] text-[#807B73] bg-[#E4DDD1]/60 rounded-lg p-2.5 leading-relaxed">
                ※ 溫馨提醒：本頁面為原型模擬體驗，實際參觀時脫鞋與置物規範請依博物館現場開放公告為準，切勿進入未開放區域。
              </p>
            </div>

            <button
              type="button"
              disabled={!state.lockerNumber}
              onClick={() =>
                updateBathhouse((prev) => ({
                  ...prev,
                  prepDone: true,
                  stage: 3,
                }))
              }
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              {state.lockerNumber
                ? `已完成準備（# ${state.lockerNumber} 號櫃），開始探索`
                : '請先點選一張復古號碼牌'}
            </button>
          </div>
        )}

        {/* 第三階段：展區探索打卡 (4項) */}
        {stage === 3 && (
          <div className="space-y-3.5">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  澡堂特色空間打卡
                </h2>
                <p className="text-[11px] text-[#807B73]">
                  可自由選擇探索順序，完成四處打卡即可解鎖下班印章
                </p>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#354B43] bg-[#E4DDD1] px-2.5 py-1 rounded-lg border border-[#D4CBB9]">
                {checkedCount}/4
              </span>
            </div>

            <div className="space-y-2.5">
              {SPOTS.map((spot) => {
                const done = state.checkedSpots.includes(spot.id);
                const showInfo = expandedHistoryId === spot.id || done;
                return (
                  <div
                    key={spot.id}
                    className={`rounded-2xl border p-3.5 space-y-2.5 transition-colors ${
                      done
                        ? 'bg-[#F5F0E8] border-[#66836A]'
                        : 'bg-[#F1EBE2] border-[#D4CBB9]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-14 rounded-xl bg-[#E4DDD1] border border-[#D4CBB9] flex items-center justify-center shrink-0">
                        {spot.svg}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#302D28]">
                            {spot.name}
                          </h3>
                          <span
                            className={`text-[11px] font-semibold shrink-0 ${
                              done ? 'text-[#66836A]' : 'text-[#807B73]'
                            }`}
                          >
                            {done ? '已打卡' : '待探索'}
                          </span>
                        </div>
                        <p className="text-xs text-[#807B73] mt-0.5 leading-snug">
                          {spot.hint}
                        </p>
                      </div>
                    </div>

                    {showInfo && done && (
                      <div className="bg-[#E4DDD1]/65 border border-[#D4CBB9] rounded-xl p-2.5 text-xs text-[#302D28] leading-relaxed">
                        <span className="font-bold text-[#354B43]">歷史使用情境：</span>
                        {spot.history}
                      </div>
                    )}

                    {!done ? (
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedHistoryId(spot.id);
                          openScannerForSubtask({
                            missionId: '01',
                            mode: 'subtask',
                            subtaskId: spot.id,
                            title: spot.name,
                            subtitle: '對準現場解說牌 QR Code 完成探索打卡',
                            returnScreen: 'game',
                          });
                        }}
                        className="w-full min-h-[42px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>模擬 AR / QR 現場打卡</span>
                      </button>
                    ) : (
                      <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#66836A] py-1">
                        <Check className="w-4 h-4" />
                        <span>已完成探索打卡</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              disabled={checkedCount < 4}
              onClick={() => setStage(4)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              {checkedCount < 4
                ? `尚餘 ${4 - checkedCount} 處空間待打卡`
                : '全部打卡完成！進入洗沐放鬆時刻'}
            </button>
          </div>
        )}

        {/* 第四階段：完工解鎖（蒸氣與水滴動畫） */}
        {stage === 4 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 text-center space-y-4 overflow-hidden relative">
              {/* 水滴與蒸氣動畫 */}
              <div className="relative h-28 flex items-center justify-center">
                <div className="absolute flex gap-5 -top-1">
                  <span className="w-2.5 h-8 rounded-full bg-[#66836A]/25 blur-[2px] animate-steam-1" />
                  <span className="w-3 h-10 rounded-full bg-[#66836A]/30 blur-[2px] animate-steam-2" />
                  <span className="w-2.5 h-8 rounded-full bg-[#66836A]/25 blur-[2px] animate-steam-3" />
                </div>
                <div className="w-20 h-20 rounded-full bg-[#66836A]/15 border-2 border-[#66836A] flex items-center justify-center text-[#354B43]">
                  <Droplets className="w-9 h-9 text-[#66836A]" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#D8A25B]">
                  <Sparkles className="w-4 h-4" />
                  <span>洗沐完成</span>
                </div>
                <h2 className="font-serif-heritage text-xl font-bold text-[#302D28]">
                  辛苦了！今天的工作順利完成。
                </h2>
                <p className="text-xs text-[#807B73] leading-relaxed">
                  溫熱的浴池洗去了一身的油漬與辛勞，請記得帶著您的「#{state.lockerNumber ?? 12} 號復古號碼牌」，返回入口處領取鞋子與私人用品喔！
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => completeMission('01')}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              領取員工澡堂限定紀念徽章
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
