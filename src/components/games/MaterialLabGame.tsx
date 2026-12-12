import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  FileSearch,
  Search,
  Sparkles,
} from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';
import { GameHeader } from './GameHeader';

interface ClueItem {
  id: string;
  title: string;
  detail: string;
}

const CLUES: ClueItem[] = [
  {
    id: 'brick',
    title: '紅磚立面與水平帶狀窗',
    detail:
      '建築外牆保留紅磚砌築與水平連續窗帶，為內部實驗工作提供穩定柔和的自然採光。（原型示範線索）',
  },
  {
    id: 'physics',
    title: '材料拉力與硬度試驗痕跡',
    detail:
      '過往檢驗鐵道鋼軌與車軸金屬疲勞的試驗設備區域，為行車安全把關第一道防線。（原型示範線索）',
  },
  {
    id: 'chem',
    title: '油料與水質化驗工作臺',
    detail:
      '進行機車潤滑油黏度、鍋爐用水水質與漆料成分分析的實驗空間紀錄。（原型示範線索）',
  },
];

const TIMELINE_CORRECT = [
  {
    id: 'era1',
    label: '初期設置｜建立材料試驗所，展開軌道與車輛材料檢驗（原型示範順序 1）',
  },
  {
    id: 'era2',
    label: '功能擴充｜劃分物理試驗與化學試驗業務，支援機廠修繕品質（原型示範順序 2）',
  },
  {
    id: 'era3',
    label: '文化保存｜納入國家鐵道博物館群，修復展示鐵道科學檢驗記憶（原型示範順序 3）',
  },
];

export const MaterialLabGame: React.FC = () => {
  const { gameState, updateMaterialLab, completeMission } = useQuest();
  const state = gameState.materialLab;
  const mission = MISSION_MAP['03'];

  const [comparePos, setComparePos] = useState(50);
  const [selectedUse, setSelectedUse] = useState<'physics' | 'chem' | null>(null);
  const [floor1, setFloor1] = useState<'physics' | 'chem' | null>(
    state.floorSolved ? 'physics' : null
  );
  const [floor2, setFloor2] = useState<'physics' | 'chem' | null>(
    state.floorSolved ? 'chem' : null
  );
  const [floorFeedback, setFloorFeedback] = useState<string | null>(null);

  const [timelineOrder, setTimelineOrder] = useState<typeof TIMELINE_CORRECT>(() =>
    state.timelineSolved
      ? TIMELINE_CORRECT
      : [TIMELINE_CORRECT[1], TIMELINE_CORRECT[2], TIMELINE_CORRECT[0]]
  );
  const [timelineFeedback, setTimelineFeedback] = useState<string | null>(null);

  const stage = state.stage;
  const clueCount = state.collectedClues.length;

  const setStage = (nextStage: 1 | 2 | 3 | 4) => {
    updateMaterialLab((prev) => ({ ...prev, stage: nextStage }));
  };

  const collectClue = (id: string) => {
    updateMaterialLab((prev) => {
      if (prev.collectedClues.includes(id)) return prev;
      return { ...prev, collectedClues: [...prev.collectedClues, id] };
    });
  };

  const assignFloor = (floorNum: 1 | 2, use: 'physics' | 'chem') => {
    if (floorNum === 1) {
      setFloor1(use);
      if (floor2 === use) setFloor2(null);
    } else {
      setFloor2(use);
      if (floor1 === use) setFloor1(null);
    }
    setSelectedUse(null);
    setFloorFeedback(null);
  };

  const checkFloorMatch = () => {
    if (!floor1 || !floor2) {
      setFloorFeedback('請先將物理試驗所與化學試驗所都配對至樓層！');
      return;
    }
    if (floor1 === 'physics' && floor2 === 'chem') {
      setFloorFeedback(null);
      updateMaterialLab((prev) => ({ ...prev, floorSolved: true }));
    } else {
      setFloorFeedback(
        '樓層用途尚未完全吻合：大型抗拉試驗機具較重常設於 1F，化學化驗室則設於通風良好的 2F。（原型示範提示）'
      );
    }
  };

  const moveTimelineItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= timelineOrder.length) return;
    const next = [...timelineOrder];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    setTimelineOrder(next);
    setTimelineFeedback(null);
  };

  const checkTimeline = () => {
    const ok = timelineOrder.every(
      (item, idx) => item.id === TIMELINE_CORRECT[idx].id
    );
    if (ok) {
      setTimelineFeedback(null);
      updateMaterialLab((prev) => ({ ...prev, timelineSolved: true }));
    } else {
      setTimelineFeedback('歷史變遷順序尚不正確，請從「初期設置 → 功能擴充 → 文化保存」調整順序。');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-hidden">
      <GameHeader
        missionId="03"
        stage={stage}
        hintText="先左右滑動比對今昔照片並收集 3 個線索，接著完成樓層配對（1F 物理 / 2F 化學）與時間軸排序。"
      />

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* 第一階段：身分與任務配發 */}
        {stage === 1 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3.5">
              <div className="flex items-center justify-between border-b border-[#D4CBB9] pb-2.5">
                <span className="text-xs font-bold text-[#66836A]">
                  時光調查局 · 調查員任命狀
                </span>
                <span className="font-mono-num text-[11px] font-bold text-[#807B73]">
                  NO. NRM-03
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-16 h-20 rounded-xl bg-[#354B43] text-[#F5F0E8] flex flex-col items-center justify-center shrink-0 border-2 border-[#D8A25B]">
                  <FileSearch className="w-7 h-7 text-[#D8A25B]" />
                  <span className="text-[9px] font-bold mt-1">調查員證</span>
                </div>
                <div className="space-y-1">
                  <h2 className="font-serif-heritage text-lg font-bold text-[#302D28]">
                    歷史調查員
                  </h2>
                  <p className="text-xs text-[#807B73]">
                    任務案件：消失的檢驗日誌
                  </p>
                  <p className="text-xs text-[#302D28] leading-snug">
                    一份記載機廠材料試驗所空間與歷程的日誌散落於展區，請透過照片比對與現場線索重新拼湊。
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStage(2)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              接受調查任務
            </button>
          </div>
        )}

        {/* 第二階段：歷史照片比對與現場線索 */}
        {stage === 2 && (
          <div className="space-y-4">
            {/* 滑桿照片比對 */}
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  歷史與現場照片滑桿比對
                </h2>
                <span className="text-[10.5px] text-[#807B73]">左右拖動滑桿</span>
              </div>

              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#CBBFA8] select-none">
                {/* 現代實景照（底層） */}
                <img
                  src={mission.photo}
                  alt="材料試驗所現況照片"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* 模擬歷史影像層（上層裁切） */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${comparePos}%` }}
                >
                  <img
                    src={mission.photo}
                    alt="材料試驗所歷史檔案視覺模擬"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover max-w-none grayscale sepia contrast-125 brightness-90"
                    style={{ width: '340px', maxWidth: 'none' }}
                  />
                  <div className="absolute top-2 left-2 bg-[#302D28]/80 text-[#F5F0E8] text-[10px] px-2 py-0.5 rounded font-medium">
                    歷史檔案視覺（模擬）
                  </div>
                </div>

                <div className="absolute top-2 right-2 bg-[#354B43]/85 text-[#F5F0E8] text-[10px] px-2 py-0.5 rounded font-medium">
                  現況修復
                </div>

                {/* 中線 */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#D8A25B] pointer-events-none"
                  style={{ left: `${comparePos}%` }}
                />
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={comparePos}
                onChange={(e) => setComparePos(Number(e.target.value))}
                aria-label="左右滑動比對歷史與現場照片"
                className="w-full accent-[#66836A] cursor-pointer"
              />
            </div>

            {/* 現場線索收集 */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5">
                <h3 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  收集現場檢驗線索
                </h3>
                <span className="font-mono-num text-xs font-bold text-[#354B43]">
                  已收集 {clueCount}/3
                </span>
              </div>

              {CLUES.map((clue) => {
                const found = state.collectedClues.includes(clue.id);
                return (
                  <div
                    key={clue.id}
                    className={`rounded-xl border p-3.5 space-y-2 ${
                      found
                        ? 'bg-[#F5F0E8] border-[#66836A]'
                        : 'bg-[#F1EBE2] border-[#D4CBB9]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-[#302D28] flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5 text-[#66836A]" />
                        <span>{clue.title}</span>
                      </h4>
                      {found && (
                        <span className="text-[11px] font-bold text-[#66836A]">
                          已收錄
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#807B73] leading-relaxed">
                      {clue.detail}
                    </p>
                    {!found && (
                      <button
                        type="button"
                        onClick={() => collectClue(clue.id)}
                        className="w-full min-h-[40px] rounded-lg bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold cursor-pointer"
                      >
                        找到線索
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              disabled={clueCount < 3}
              onClick={() => setStage(3)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              {clueCount < 3
                ? `尚餘 ${3 - clueCount} 項線索待收集`
                : '進入日誌互動解謎'}
            </button>
          </div>
        )}

        {/* 第三階段：樓層配對與歷史排序 */}
        {stage === 3 && (
          <div className="space-y-4">
            <p className="text-[11px] text-[#807B73] bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-2.5">
              ※ 原型測試示範資料：以下樓層用途與歷史變遷為互動機制示範，正式策展時可依館方最新史料替換。
            </p>

            {/* 任務 A：樓層與歷史用途配對 */}
            <section className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  任務 A｜樓層與歷史用途配對
                </h2>
                {state.floorSolved && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#66836A]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>已完成</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'physics', label: '物理試驗所', desc: '鋼材抗拉與硬度檢驗' },
                    { id: 'chem', label: '化學試驗所', desc: '油料、水質與藥品化驗' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    disabled={state.floorSolved}
                    draggable={!state.floorSolved}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedUse(item.id);
                    }}
                    onClick={() =>
                      setSelectedUse((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                      selectedUse === item.id
                        ? 'border-2 border-[#B92E20] bg-[#F1EBE2]'
                        : 'border-[#D4CBB9] bg-[#F1EBE2]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#354B43]">{item.label}</p>
                    <p className="text-[10.5px] text-[#807B73] mt-0.5">{item.desc}</p>
                  </button>
                ))}
              </div>

              {/* 建築 2F / 1F 剖面配對區 */}
              <div className="space-y-2">
                {[
                  { num: 2 as const, title: '2F 二樓空間', val: floor2 },
                  { num: 1 as const, title: '1F 一樓空間', val: floor1 },
                ].map((fl) => (
                  <div
                    key={fl.num}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (state.floorSolved) return;
                      const id = e.dataTransfer.getData('text/plain') as
                        | 'physics'
                        | 'chem';
                      if (id === 'physics' || id === 'chem') {
                        assignFloor(fl.num, id);
                      }
                    }}
                  >
                    <button
                      type="button"
                      disabled={state.floorSolved}
                      onClick={() => {
                        if (selectedUse) assignFloor(fl.num, selectedUse);
                      }}
                      className={`w-full min-h-[48px] rounded-xl border-2 px-3 py-2 flex items-center justify-between text-xs cursor-pointer ${
                        fl.val
                          ? 'bg-[#66836A]/15 border-[#66836A] text-[#302D28]'
                          : selectedUse
                          ? 'bg-[#E4DDD1] border-dashed border-[#B92E20] text-[#302D28]'
                          : 'bg-[#E4DDD1]/60 border-dashed border-[#A6A096] text-[#807B73]'
                      }`}
                    >
                      <span className="font-mono-num font-bold">{fl.title}</span>
                      <span className="font-semibold">
                        {fl.val === 'physics'
                          ? '物理試驗所'
                          : fl.val === 'chem'
                          ? '化學試驗所'
                          : '拖曳或點選放入用途'}
                      </span>
                    </button>
                  </div>
                ))}
              </div>

              {floorFeedback && (
                <p className="text-xs font-semibold text-[#B92E20]">
                  {floorFeedback}
                </p>
              )}

              {!state.floorSolved && (
                <button
                  type="button"
                  onClick={checkFloorMatch}
                  className="w-full min-h-[42px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold cursor-pointer"
                >
                  確認樓層配對
                </button>
              )}
            </section>

            {/* 任務 B：歷史用途排序 */}
            <section className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  任務 B｜歷史用途變遷排序
                </h2>
                {state.timelineSolved && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#66836A]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>已完成</span>
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {timelineOrder.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl p-2.5 flex items-center gap-2"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#66836A] text-[#F5F0E8] font-mono-num text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <p className="flex-1 text-xs text-[#302D28] leading-snug">
                      {item.label}
                    </p>
                    {!state.timelineSolved && (
                      <div className="flex flex-col gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveTimelineItem(idx, -1)}
                          aria-label="上移"
                          className="w-7 h-7 rounded bg-[#E4DDD1] disabled:opacity-35 flex items-center justify-center text-[#302D28] cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === timelineOrder.length - 1}
                          onClick={() => moveTimelineItem(idx, 1)}
                          aria-label="下移"
                          className="w-7 h-7 rounded bg-[#E4DDD1] disabled:opacity-35 flex items-center justify-center text-[#302D28] cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {timelineFeedback && (
                <p className="text-xs font-semibold text-[#B92E20]">
                  {timelineFeedback}
                </p>
              )}

              {!state.timelineSolved && (
                <button
                  type="button"
                  onClick={checkTimeline}
                  className="w-full min-h-[42px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold cursor-pointer"
                >
                  確認歷史排序
                </button>
              )}
            </section>

            <button
              type="button"
              disabled={!state.floorSolved || !state.timelineSolved}
              onClick={() => setStage(4)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              {state.floorSolved && state.timelineSolved
                ? '拼湊完整檢驗日誌！'
                : '請先完成任務 A 與任務 B'}
            </button>
          </div>
        )}

        {/* 第四階段：完工解鎖 */}
        {stage === 4 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 space-y-4 text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-[#354B43] text-[#D8A25B] flex items-center justify-center border-2 border-[#D8A25B]">
                <BookOpen className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#66836A]">
                  <Sparkles className="w-4 h-4 text-[#D8A25B]" />
                  <span>檢驗日誌復原完成</span>
                </div>
                <h2 className="font-serif-heritage text-xl font-bold text-[#302D28]">
                  材料試驗所歷史時間軸已解鎖
                </h2>
              </div>

              <div className="bg-[#F1EBE2] border border-[#D4CBB9] rounded-xl p-3 text-left space-y-2">
                <p className="text-xs font-bold text-[#354B43]">已復原之調查筆記：</p>
                <ul className="space-y-1.5 text-[11.5px] text-[#302D28]">
                  {CLUES.map((c) => (
                    <li key={c.id} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#66836A] shrink-0 mt-0.5" />
                      <span>{c.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => completeMission('03')}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              領取材料試驗所紀念徽章
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
