import React, { useEffect, useState } from 'react';
import { Clock, RefreshCw, Sparkles, Utensils, X } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { GameHeader } from './GameHeader';

type RoleId = 'repair' | 'admin';

interface Dish {
  id: string;
  name: string;
  tag: string;
  color: string;
  svg: React.ReactNode;
}

const DISHES: Dish[] = [
  {
    id: 'porkchop',
    name: '招牌滷排骨',
    tag: '高熱量主菜',
    color: '#A55233',
    svg: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        <ellipse cx="20" cy="21" rx="13" ry="9" fill="#9C4D30" stroke="#5E2D1B" strokeWidth="1.5" />
        <path d="M12 19L16 23M19 17L23 23M25 18L28 22" stroke="#E4B38A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'rice',
    name: '飽足白米飯',
    tag: '主食體力',
    color: '#F5F0E8',
    svg: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        <path d="M9 22C9 15 14 11 20 11C26 11 31 15 31 22H9Z" fill="#FAF7F2" stroke="#CBBFA8" strokeWidth="1.5" />
        <path d="M8 22H32L29 29H11L8 22Z" fill="#354B43" />
      </svg>
    ),
  },
  {
    id: 'veggies',
    name: '大鍋炒時蔬',
    tag: '均衡纖維',
    color: '#66836A',
    svg: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        <circle cx="15" cy="21" r="6" fill="#66836A" />
        <circle cx="24" cy="20" r="6.5" fill="#4D6851" />
        <circle cx="20" cy="25" r="5.5" fill="#829E86" />
      </svg>
    ),
  },
  {
    id: 'fish',
    name: '香煎鯖魚',
    tag: '清爽主菜',
    color: '#7A8E9E',
    svg: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        <path d="M8 21C13 14 25 14 31 21C25 28 13 28 8 21Z" fill="#8A9CA8" stroke="#465763" strokeWidth="1.5" />
        <path d="M31 21L36 16V26L31 21Z" fill="#6A7C88" />
      </svg>
    ),
  },
  {
    id: 'soup',
    name: '暖胃蘿蔔湯',
    tag: '清爽熱湯',
    color: '#D8A25B',
    svg: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        <path d="M9 19H31C31 26 26 30 20 30C14 30 9 26 9 19Z" fill="#E6C792" stroke="#8C6730" strokeWidth="1.5" />
        <rect x="15" y="21" width="5" height="4" rx="1" fill="#F5F0E8" />
        <rect x="21" y="22" width="4" height="4" rx="1" fill="#F5F0E8" />
      </svg>
    ),
  },
  {
    id: 'tofu',
    name: '滷蛋豆干',
    tag: '家常配菜',
    color: '#7D5A3C',
    svg: (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
        <ellipse cx="15" cy="21" rx="5" ry="6.5" fill="#7D5A3C" stroke="#4D3521" strokeWidth="1.3" />
        <rect x="21" y="17" width="10" height="9" rx="1.5" fill="#9E734E" stroke="#4D3521" strokeWidth="1.3" />
      </svg>
    ),
  },
];

const ROLES: Record<
  RoleId,
  {
    title: string;
    subtitle: string;
    context: string;
    clue: string;
    requiredDishes: [string, string, string];
  }
> = {
  repair: {
    title: '車輛修護工',
    subtitle: '柴電工廠維修班 · 高體力勞動',
    context: '上午在工廠搬運機件與檢修柴油引擎，消耗了大量體力。',
    clue: '「修車班今天的勞動量很大，需要補充足夠的熱量與體力：請挑選【高熱量主菜】、【主食體力】與【均衡纖維】大鍋炒時蔬！」',
    requiredDishes: ['porkchop', 'rice', 'veggies'],
  },
  admin: {
    title: '內勤行政人員',
    subtitle: '總辦公室文書組 · 久坐精細作業',
    context: '上午整理大量公文與帳冊，需要清爽不油膩、好消化的午餐。',
    clue: '「內勤同仁下午還需專注核對報表，適合清爽均衡組合：請挑選【清爽主菜】、【清爽熱湯】與【均衡纖維】！」',
    requiredDishes: ['fish', 'soup', 'veggies'],
  },
};

export const CanteenGame: React.FC = () => {
  const { gameState, updateCanteen, completeMission } = useQuest();
  const state = gameState.canteen;

  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [feedback, setFeedback] = useState<string | null>(null);

  const stage = state.stage;
  const roleId: RoleId = state.roleId ?? 'repair';
  const role = ROLES[roleId];

  const assignRandomRole = () => {
    const picked: RoleId = Math.random() < 0.5 ? 'repair' : 'admin';
    updateCanteen((prev) => ({ ...prev, roleId: picked }));
  };

  useEffect(() => {
    if (!state.roleId) {
      assignRandomRole();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stage !== 3) return;
    if (timeLeft <= 0) return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, timeLeft]);

  const setStage = (nextStage: 1 | 2 | 3 | 4) => {
    updateCanteen((prev) => ({ ...prev, stage: nextStage }));
  };

  const resetChallenge = () => {
    setSlots([null, null, null]);
    setSelectedDishId(null);
    setTimeLeft(60);
    setFeedback(null);
  };

  const placeDishInSlot = (dishId: string, slotIdx: number) => {
    setSlots((prev) => {
      const next = prev.map((id) => (id === dishId ? null : id));
      next[slotIdx] = dishId;
      return next;
    });
    setSelectedDishId(null);
    setFeedback(null);
  };

  const handleDishClick = (dishId: string) => {
    // If already placed, remove it; otherwise select or auto-fill next empty slot if tapped directly?
    // Supporting both: tap dish to select, then tap slot OR double-intuitive auto-select
    if (slots.includes(dishId)) {
      setSlots((prev) => prev.map((id) => (id === dishId ? null : id)));
      return;
    }
    setSelectedDishId((prev) => (prev === dishId ? null : dishId));
    setFeedback(null);
  };

  const handleSlotClick = (slotIdx: number) => {
    if (selectedDishId) {
      placeDishInSlot(selectedDishId, slotIdx);
      return;
    }
    if (slots[slotIdx]) {
      setSlots((prev) => {
        const next = [...prev];
        next[slotIdx] = null;
        return next;
      });
    }
  };

  const handleConfirmBento = () => {
    if (timeLeft === 0) {
      setFeedback('時間已到！請點擊「重新挑戰」再次配置便當。');
      return;
    }
    if (slots.some((s) => s === null)) {
      setFeedback('請先將三個便當格都放入菜色！');
      return;
    }
    const chosenSet = new Set(slots as string[]);
    const isCorrect = role.requiredDishes.every((req) => chosenSet.has(req));
    if (!isCorrect) {
      setFeedback(
        `菜色組合不太符合「${role.title}」的線索喔！請依線索調整菜色（點擊便當格可移除）。`
      );
      return;
    }
    setFeedback(null);
    setStage(4);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-hidden">
      <GameHeader
        missionId="02"
        stage={stage}
        hintText={role.clue}
      />

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* 第一階段：身分與任務配發 */}
        {stage === 1 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#66836A]">
                  今日配發職工身分
                </span>
                <button
                  type="button"
                  onClick={assignRandomRole}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#354B43] hover:underline cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>重抽身分</span>
                </button>
              </div>

              <div className="bg-[#F1EBE2] border-2 border-[#354B43] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl bg-[#354B43] text-[#D8A25B] flex items-center justify-center shrink-0">
                  <Utensils className="w-7 h-7" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[11px] font-semibold text-[#807B73]">
                    {role.subtitle}
                  </p>
                  <h2 className="font-serif-heritage text-lg font-bold text-[#302D28]">
                    {role.title}
                  </h2>
                  <p className="text-xs text-[#302D28] leading-snug">
                    {role.context}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStage(2)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              查看今日用餐線索
            </button>
          </div>
        )}

        {/* 第二階段：趣味猜謎線索 */}
        {stage === 2 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-heritage text-base font-bold text-[#302D28]">
                  食堂點餐線索
                </h2>
                <span className="text-xs font-bold text-[#354B43]">
                  身分：{role.title}
                </span>
              </div>

              <div className="bg-[#354B43] text-[#F5F0E8] rounded-xl p-4 text-sm leading-relaxed">
                {role.clue}
              </div>

              <p className="text-[11px] text-[#807B73] leading-relaxed">
                ※ 說明：本關卡菜色組合為原型遊戲機制示範（Mock Data），旨在透過趣味配餐體驗食堂文化，非宣稱真實歷史固定菜單。
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                resetChallenge();
                setStage(3);
              }}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              進入復古便當盒點餐（限時 60 秒）
            </button>
          </div>
        )}

        {/* 第三階段：拖曳/點擊點餐 */}
        {stage === 3 && (
          <div className="space-y-3">
            {/* 頂部身分與倒數 */}
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#354B43]">
                  身分：{role.title}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 font-mono-num text-xs font-bold px-2 py-0.5 rounded-md ${
                      timeLeft <= 15
                        ? 'bg-[#B92E20] text-[#F5F0E8]'
                        : 'bg-[#E4DDD1] text-[#302D28]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timeLeft}s</span>
                  </span>
                  <button
                    type="button"
                    onClick={resetChallenge}
                    className="text-xs font-semibold text-[#807B73] hover:text-[#302D28] flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>重來</span>
                  </button>
                </div>
              </div>
              <p className="text-[11.5px] text-[#302D28] leading-snug bg-[#E4DDD1]/60 rounded-lg p-2">
                {role.clue}
              </p>
            </div>

            {/* 復古鐵製便當盒（三個便當格） */}
            <div className="bg-[#9BA4A8] border-2 border-[#5D666A] rounded-2xl p-3 shadow-inner space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#252A2C] px-1">
                <span>復古鐵製便當盒</span>
                <span>拖曳菜色放入，或點擊菜色再點空格</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {slots.map((dishId, idx) => {
                  const dish = DISHES.find((d) => d.id === dishId);
                  return (
                    <div
                      key={idx}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const droppedId = e.dataTransfer.getData('text/plain');
                        if (droppedId) placeDishInSlot(droppedId, idx);
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSlotClick(idx)}
                        className={`w-full h-24 rounded-xl border-2 flex flex-col items-center justify-center p-1.5 transition-all cursor-pointer relative ${
                          dish
                            ? 'bg-[#F5F0E8] border-[#354B43]'
                            : selectedDishId
                            ? 'bg-[#E4DDD1] border-dashed border-[#B92E20]'
                            : 'bg-[#E4DDD1]/85 border-dashed border-[#6D767A]'
                        }`}
                      >
                        {dish ? (
                          <>
                            <span
                              className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#302D28]/15 flex items-center justify-center text-[#302D28]"
                              aria-hidden="true"
                            >
                              <X className="w-2.5 h-2.5" />
                            </span>
                            {dish.svg}
                            <span className="text-[11px] font-bold text-[#302D28] mt-1 leading-tight">
                              {dish.name}
                            </span>
                          </>
                        ) : (
                          <span className="text-[11px] font-medium text-[#5D666A]">
                            便當格 {idx + 1}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 可拖曳/點選菜色區 */}
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#302D28]">食堂打菜檯：</p>
              <div className="grid grid-cols-3 gap-2">
                {DISHES.map((dish) => {
                  const isPlaced = slots.includes(dish.id);
                  const isSelected = selectedDishId === dish.id;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', dish.id);
                        setSelectedDishId(dish.id);
                      }}
                      onClick={() => handleDishClick(dish.id)}
                      className={`min-h-[82px] rounded-xl border p-2 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                        isPlaced
                          ? 'bg-[#66836A]/20 border-[#66836A] opacity-65'
                          : isSelected
                          ? 'bg-[#F5F0E8] border-2 border-[#B92E20] scale-[1.02]'
                          : 'bg-[#F5F0E8] border-[#D4CBB9] hover:bg-[#F1EBE2]'
                      }`}
                    >
                      {dish.svg}
                      <span className="text-[11.5px] font-bold text-[#302D28] mt-1 leading-tight">
                        {dish.name}
                      </span>
                      <span className="text-[9.5px] text-[#807B73]">{dish.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {feedback && (
              <div className="bg-[#B92E20]/10 border border-[#B92E20] text-[#B92E20] rounded-xl p-2.5 text-xs font-semibold">
                {feedback}
              </div>
            )}

            <button
              type="button"
              onClick={handleConfirmBento}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              確認便當
            </button>
          </div>
        )}

        {/* 第四階段：完工解鎖 */}
        {stage === 4 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 text-center space-y-3.5">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-[#354B43] text-[#D8A25B] flex items-center justify-center border-2 border-[#D8A25B]">
                <Utensils className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#66836A]">
                  <Sparkles className="w-4 h-4 text-[#D8A25B]" />
                  <span>打菜完成憑證</span>
                </div>
                <h2 className="font-serif-heritage text-2xl font-bold text-[#302D28]">
                  開動啦！
                </h2>
                <p className="text-xs text-[#807B73]">
                  已為「{role.title}」備妥熱騰騰的鐵製便當盒
                </p>
              </div>

              <div className="bg-[#E4DDD1]/75 border border-[#D4CBB9] rounded-xl p-3.5 text-left space-y-1">
                <p className="text-xs font-bold text-[#354B43]">
                  食堂飲食文化小彩蛋
                </p>
                <p className="text-xs text-[#302D28] leading-relaxed">
                  早年臺北機廠員工中午自備不鏽鋼或鋁製圓形便當盒蒸飯，食堂內長桌坐滿來自各工場的師傅，飯菜香氣與討論修車進度的聲音，構成機廠最溫暖的日常風景。
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => completeMission('02')}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              領取鐵道餐廳紀念徽章
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
