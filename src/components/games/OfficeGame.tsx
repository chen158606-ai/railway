import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  Calculator,
  CheckCircle2,
  ClipboardList,
  FileText,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';
import { OfficeRoleId } from '../../types/mission';
import { GameHeader } from './GameHeader';

const ROLE_CARDS: {
  id: OfficeRoleId;
  title: string;
  taskTitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'director',
    title: '廠長',
    taskTitle: '工作優先順序排列',
    badge: '決策中樞',
    icon: Briefcase,
  },
  {
    id: 'deputy',
    title: '副廠長',
    taskTitle: '各組職務分配配對',
    badge: '協調督導',
    icon: UserCheck,
  },
  {
    id: 'secretary',
    title: '會議承辦人',
    taskTitle: '會議重點紀錄整理',
    badge: '文書紀要',
    icon: ClipboardList,
  },
  {
    id: 'cashier',
    title: '出納人員',
    taskTitle: '帳目單據金額核對',
    badge: '財務核銷',
    icon: Calculator,
  },
];

// 1. 廠長任務資料
const DIRECTOR_CORRECT = [
  '1. 聽取晨間各工場行車安全簡報（優先保障列車安全）',
  '2. 核簽柴電機車大修料件緊急採購案',
  '3. 召開月度修車進度跨組協調會議',
  '4. 批閱下週員工安全衛生講習公文',
];

// 2. 副廠長任務資料
const DEPUTY_TASKS = [
  { id: 't1', label: '柴電機車轉向架檢修排程調整', answer: '維修調度組' },
  { id: 't2', label: '鐵道鋼材與潤滑油入廠抽驗申請', answer: '材料檢驗組' },
  { id: 't3', label: '職員出勤名冊與公文檔案歸檔', answer: '總務文書組' },
];
const DEPUTY_UNITS = ['維修調度組', '材料檢驗組', '總務文書組'];

// 3. 會議承辦人任務資料
const MEETING_POINTS = [
  { id: 'm1', text: '本季優先完成兩輛柴電機車例行檢修作業。', valid: true },
  { id: 'm2', text: '員工澡堂蒸氣管路每週五下班後定期巡檢。', valid: true },
  { id: 'm3', text: '下週三起全面停辦員工餐廳午餐供應。', valid: false },
  { id: 'm4', text: '材料試驗所新進檢驗表單自下月一日啟用。', valid: true },
  { id: 'm5', text: '將總辦公室改建為露天火車洗車場。', valid: false },
];

// 4. 出納人員任務資料
const LEDGER_SLIPS = [
  { id: 's1', item: '軸承潤滑油採購單', detail: '2 桶 × $1,200', listedTotal: 2400, hasError: false },
  { id: 's2', item: '鋼刷與拭布耗材單', detail: '5 組 × $350', listedTotal: 1950, hasError: true }, // 應為 1750
  { id: 's3', item: '公文印製與紙張費', detail: '3 箱 × $600', listedTotal: 1800, hasError: false },
  { id: 's4', item: '員工食堂鍋具修繕單', detail: '4 件 × $450', listedTotal: 1600, hasError: true }, // 應為 1800
];

export const OfficeGame: React.FC = () => {
  const { gameState, updateOffice, markOfficeRoleDone, completeMission } =
    useQuest();
  const state = gameState.office;
  const mission = MISSION_MAP['04'];

  const [directorOrder, setDirectorOrder] = useState<string[]>([
    DIRECTOR_CORRECT[2],
    DIRECTOR_CORRECT[0],
    DIRECTOR_CORRECT[3],
    DIRECTOR_CORRECT[1],
  ]);
  const [deputyAssign, setDeputyAssign] = useState<Record<string, string>>({});
  const [selectedMinutes, setSelectedMinutes] = useState<string[]>([]);
  const [flaggedSlips, setFlaggedSlips] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const stage = state.stage;
  const role = state.selectedRole;

  const setStage = (nextStage: 1 | 2 | 3 | 4) => {
    setFeedback(null);
    updateOffice((prev) => ({ ...prev, stage: nextStage }));
  };

  const selectRole = (r: OfficeRoleId) => {
    setFeedback(null);
    updateOffice((prev) => ({ ...prev, selectedRole: r, stage: 3 }));
  };

  const finishRoleChallenge = (r: OfficeRoleId) => {
    markOfficeRoleDone(r);
    setStage(4);
  };

  const moveDirector = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= directorOrder.length) return;
    const next = [...directorOrder];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setDirectorOrder(next);
    setFeedback(null);
  };

  const handleSubmitRole = () => {
    if (!role) return;

    if (role === 'director') {
      const ok = directorOrder.every((txt, i) => txt === DIRECTOR_CORRECT[i]);
      if (!ok) {
        setFeedback('工作順序尚需調整：建議依「安全簡報 → 緊急料件 → 跨組協調 → 一般講習」排列！');
        return;
      }
      finishRoleChallenge('director');
      return;
    }

    if (role === 'deputy') {
      if (DEPUTY_TASKS.some((t) => !deputyAssign[t.id])) {
        setFeedback('請先為三項工作都指定負責組別。');
        return;
      }
      const ok = DEPUTY_TASKS.every((t) => deputyAssign[t.id] === t.answer);
      if (!ok) {
        setFeedback('部分職務分配不正確，請對照工作性質（修車排程 / 材料抽驗 / 文書歸檔）調整。');
        return;
      }
      finishRoleChallenge('deputy');
      return;
    }

    if (role === 'secretary') {
      if (selectedMinutes.length !== 3) {
        setFeedback('請正好勾選 3 項正確的會議決議重點！');
        return;
      }
      const ok = selectedMinutes.every(
        (id) => MEETING_POINTS.find((m) => m.id === id)?.valid
      );
      if (!ok) {
        setFeedback('包含不符合機廠運作常理的干擾選項，請重新檢視會議紀要！');
        return;
      }
      finishRoleChallenge('secretary');
      return;
    }

    if (role === 'cashier') {
      if (flaggedSlips.length === 0) {
        setFeedback('請先核對四張單據的單價 × 數量，勾選出金額計算有誤的單據！');
        return;
      }
      const expected = LEDGER_SLIPS.filter((s) => s.hasError).map((s) => s.id);
      const ok =
        flaggedSlips.length === expected.length &&
        expected.every((id) => flaggedSlips.includes(id));
      if (!ok) {
        setFeedback('核對結果有誤差！請逐筆重新驗算單價 × 數量是否等於帳面金額。');
        return;
      }
      finishRoleChallenge('cashier');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-hidden">
      <GameHeader
        missionId="04"
        stage={stage}
        hintText="選擇任一職員角色並完成該職位的專屬行政挑戰即可通關；過關後也可再體驗其他角色！"
      />

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* 第一階段：情境推播 */}
        {stage === 1 && (
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#CBBFA8] aspect-[16/10] bg-[#302D28]">
              <img
                src={mission.photo}
                alt="總辦公室辦公空間"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1C18]/85 via-[#1F1C18]/30 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 text-[#F5F0E8]">
                <p className="text-[11px] tracking-widest text-[#D8A25B] font-bold">
                  08:30 · 今日工作任務通知
                </p>
                <h2 className="font-serif-heritage text-xl font-bold mt-0.5">
                  歡迎來到總辦公室
                </h2>
              </div>
            </div>

            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#354B43]">
                <FileText className="w-4 h-4 text-[#66836A]" />
                <span>機廠行政指揮中樞</span>
              </div>
              <p className="text-xs text-[#302D28] leading-relaxed">
                從打字機敲擊聲、厚實的收支帳簿到會議紀錄與公文印章，總辦公室維繫著整座機廠的正常運轉。請挑選一位你想扮演的職員，完成今日的行政挑戰吧！
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStage(2)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              開始今日工作
            </button>
          </div>
        )}

        {/* 第二階段：角色選擇 */}
        {stage === 2 && (
          <div className="space-y-3.5">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-3.5">
              <h2 className="font-serif-heritage text-base font-bold text-[#302D28]">
                選擇今日職員證角色
              </h2>
              <p className="text-xs text-[#807B73] mt-0.5">
                四個職位皆有不同挑戰內容，任選一項完成即可解鎖總辦公室徽章。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {ROLE_CARDS.map((card) => {
                const Icon = card.icon;
                const roleDone = state.completedRoles.includes(card.id);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => selectRole(card.id)}
                    className={`rounded-2xl border p-3.5 text-left space-y-2.5 transition-all cursor-pointer relative ${
                      roleDone
                        ? 'bg-[#F5F0E8] border-[#66836A]'
                        : 'bg-[#F1EBE2] border-[#D4CBB9] hover:bg-[#F5F0E8]'
                    }`}
                  >
                    {roleDone && (
                      <span className="absolute top-2.5 right-2.5 text-[#66836A]">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                    <div className="w-10 h-10 rounded-xl bg-[#354B43] text-[#D8A25B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-[#66836A]">
                        {card.badge}
                      </p>
                      <h3 className="font-serif-heritage text-base font-bold text-[#302D28]">
                        {card.title}
                      </h3>
                      <p className="text-[11px] text-[#807B73] mt-0.5 leading-snug">
                        {card.taskTitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 第三階段：依角色專屬互動任務 */}
        {stage === 3 && role && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-[#66836A]">
                  目前執勤職務：{ROLE_CARDS.find((c) => c.id === role)?.title}
                </p>
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  {ROLE_CARDS.find((c) => c.id === role)?.taskTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStage(2)}
                className="text-xs font-semibold text-[#354B43] hover:underline cursor-pointer"
              >
                更換角色
              </button>
            </div>

            {/* 角色 1：廠長－工作排序 */}
            {role === 'director' && (
              <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
                <p className="text-xs text-[#302D28] leading-relaxed">
                  請依照「行車安全優先 → 緊急修繕料件 → 跨組協調 → 例行講習」的行政輕重緩急，排列廠長今日行程：
                </p>
                <div className="space-y-2">
                  {directorOrder.map((text, idx) => (
                    <div
                      key={text}
                      className="bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl p-2.5 flex items-center gap-2"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#354B43] text-[#F5F0E8] font-mono-num text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="flex-1 text-xs text-[#302D28] leading-snug">
                        {text.replace(/^\d+\.\s*/, '')}
                      </p>
                      <div className="flex flex-col gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveDirector(idx, -1)}
                          aria-label="上移"
                          className="w-7 h-7 rounded bg-[#E4DDD1] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === directorOrder.length - 1}
                          onClick={() => moveDirector(idx, 1)}
                          aria-label="下移"
                          className="w-7 h-7 rounded bg-[#E4DDD1] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 角色 2：副廠長－職務配對 */}
            {role === 'deputy' && (
              <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
                <p className="text-xs text-[#302D28]">
                  請為以下三項公文業務指派正確的負責組別：
                </p>
                <div className="space-y-3">
                  {DEPUTY_TASKS.map((task) => (
                    <div
                      key={task.id}
                      className="bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl p-3 space-y-2"
                    >
                      <p className="text-xs font-bold text-[#302D28]">
                        {task.label}
                      </p>
                      <div className="grid grid-cols-3 gap-1.5">
                        {DEPUTY_UNITS.map((unit) => {
                          const selected = deputyAssign[task.id] === unit;
                          return (
                            <button
                              key={unit}
                              type="button"
                              onClick={() => {
                                setDeputyAssign((prev) => ({
                                  ...prev,
                                  [task.id]: unit,
                                }));
                                setFeedback(null);
                              }}
                              className={`min-h-[36px] rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#354B43] text-[#F5F0E8] border-[#354B43]'
                                  : 'bg-[#F5F0E8] text-[#302D28] border-[#D4CBB9] hover:bg-[#E4DDD1]'
                              }`}
                            >
                              {unit}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 角色 3：會議承辦人－會議紀錄 */}
            {role === 'secretary' && (
              <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
                <div className="bg-[#E4DDD1]/70 rounded-xl p-3 text-xs text-[#302D28] leading-relaxed">
                  <span className="font-bold text-[#354B43]">會議發言摘要：</span>
                  「本季務必優先完成兩輛柴電機車例行檢修；員工澡堂蒸氣管路請安排每週五下班後巡檢；材料試驗所新版檢驗表單自下月一日啟用。」
                </div>
                <p className="text-xs font-bold text-[#302D28]">
                  請勾選 3 項正確決議整理至正式會議紀錄（已選 {selectedMinutes.length}/3）：
                </p>
                <div className="space-y-2">
                  {MEETING_POINTS.map((pt) => {
                    const checked = selectedMinutes.includes(pt.id);
                    return (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => {
                          setSelectedMinutes((prev) =>
                            prev.includes(pt.id)
                              ? prev.filter((id) => id !== pt.id)
                              : [...prev, pt.id]
                          );
                          setFeedback(null);
                        }}
                        className={`w-full text-left rounded-xl border p-3 text-xs flex items-start gap-2.5 cursor-pointer ${
                          checked
                            ? 'bg-[#66836A]/15 border-[#66836A] font-semibold'
                            : 'bg-[#F1EBE2] border-[#D4CBB9]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 text-[10px] ${
                            checked
                              ? 'bg-[#66836A] border-[#66836A] text-white'
                              : 'border-[#807B73] bg-white'
                          }`}
                        >
                          {checked ? '✓' : ''}
                        </span>
                        <span className="leading-snug">{pt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 角色 4：出納人員－帳目核對 */}
            {role === 'cashier' && (
              <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
                <p className="text-xs text-[#302D28]">
                  請逐筆核對以下支出單據（單價 × 數量），點選標記出「金額計算有誤」的 2 張單據：
                </p>
                <div className="space-y-2">
                  {LEDGER_SLIPS.map((slip) => {
                    const flagged = flaggedSlips.includes(slip.id);
                    return (
                      <button
                        key={slip.id}
                        type="button"
                        onClick={() => {
                          setFlaggedSlips((prev) =>
                            prev.includes(slip.id)
                              ? prev.filter((id) => id !== slip.id)
                              : [...prev, slip.id]
                          );
                          setFeedback(null);
                        }}
                        className={`w-full text-left rounded-xl border p-3 flex items-center justify-between gap-2 cursor-pointer ${
                          flagged
                            ? 'bg-[#B92E20]/10 border-[#B92E20]'
                            : 'bg-[#F1EBE2] border-[#D4CBB9]'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-[#302D28]">
                            {slip.item}
                          </p>
                          <p className="font-mono-num text-[11px] text-[#807B73]">
                            明細：{slip.detail}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono-num text-xs font-bold text-[#302D28]">
                            帳面 ${slip.listedTotal.toLocaleString()}
                          </p>
                          <p
                            className={`text-[10.5px] font-semibold ${
                              flagged ? 'text-[#B92E20]' : 'text-[#807B73]'
                            }`}
                          >
                            {flagged ? '已標記異常' : '點擊標記錯誤'}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {feedback && (
              <div className="bg-[#B92E20]/10 border border-[#B92E20] text-[#B92E20] rounded-xl p-2.5 text-xs font-semibold">
                {feedback}
              </div>
            )}

            <button
              type="button"
              onClick={handleSubmitRole}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              送出核章確認
            </button>
          </div>
        )}

        {/* 第四階段：公文蓋章動畫與完工 */}
        {stage === 4 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 text-center space-y-4">
              <div className="py-2 flex justify-center">
                <div className="w-28 h-28 rounded-xl border-2 border-[#D4CBB9] bg-[#F1EBE2] flex items-center justify-center relative">
                  <FileText className="w-12 h-12 text-[#807B73]/40" />
                  <div className="animate-stamp-slap border-[3px] border-[#B92E20] text-[#B92E20] px-2.5 py-1 rounded-md font-serif-heritage text-sm font-bold tracking-widest bg-[#F5F0E8]/90">
                    核可完成
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#66836A]">
                  <Sparkles className="w-4 h-4 text-[#D8A25B]" />
                  <span>公文蓋章歸檔</span>
                </div>
                <h2 className="font-serif-heritage text-xl font-bold text-[#302D28]">
                  今日行政工作完成！
                </h2>
                <p className="text-xs text-[#807B73]">
                  已體驗職務（{state.completedRoles.length}/4）：
                  {state.completedRoles
                    .map((r) => ROLE_CARDS.find((c) => c.id === r)?.title)
                    .join('、')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStage(2)}
                className="w-full min-h-[42px] rounded-xl border border-[#354B43] text-[#354B43] text-xs font-semibold hover:bg-[#E4DDD1] cursor-pointer"
              >
                體驗其他辦公人員角色（不重複計算徽章）
              </button>
            </div>

            <button
              type="button"
              onClick={() => completeMission('04')}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              領取總辦公室限定紀念徽章
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
