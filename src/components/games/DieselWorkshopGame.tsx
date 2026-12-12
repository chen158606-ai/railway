import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Play,
  QrCode,
  RotateCcw,
  Sparkles,
  Train,
  X,
  Zap,
} from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { GameHeader } from './GameHeader';

interface PowerPart {
  id: 'engine' | 'generator' | 'motor';
  name: string;
  en: string;
  floorHint: string;
  functionDesc: string;
  svg: React.ReactNode;
}

const PARTS: PowerPart[] = [
  {
    id: 'engine',
    name: '柴油引擎',
    en: 'Diesel Engine',
    floorHint: '前往柴電機車引擎室展示區，尋找大型多汽缸引擎本體立牌。',
    functionDesc: '燃燒柴油產生機械旋轉動能，是整輛柴電機車的動力起點。',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-10" fill="none">
        <rect x="10" y="14" width="44" height="24" rx="4" fill="#5D666A" stroke="#302D28" strokeWidth="1.8" />
        <rect x="15" y="9" width="8" height="6" rx="1" fill="#354B43" />
        <rect x="28" y="9" width="8" height="6" rx="1" fill="#354B43" />
        <rect x="41" y="9" width="8" height="6" rx="1" fill="#354B43" />
        <circle cx="22" cy="26" r="5" fill="#D8A25B" stroke="#302D28" strokeWidth="1.3" />
        <circle cx="42" cy="26" r="5" fill="#D8A25B" stroke="#302D28" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: 'generator',
    name: '發電機',
    en: 'Generator',
    floorHint: '沿著引擎輸出軸方向，尋找負責將動能轉化為電能的主發電機。',
    functionDesc: '由柴油引擎帶動轉子旋轉，將機械能轉換成高功率電能輸出。',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-10" fill="none">
        <circle cx="32" cy="24" r="14" fill="#66836A" stroke="#302D28" strokeWidth="1.8" />
        <circle cx="32" cy="24" r="8" fill="#F5F0E8" stroke="#354B43" strokeWidth="1.4" />
        <path d="M33 18L29 24H34L30 30" stroke="#B92E20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'motor',
    name: '牽引馬達',
    en: 'Traction Motor',
    floorHint: '低頭觀察轉向架車軸旁，負責直接驅動輪軸轉動的馬達裝置。',
    functionDesc: '接收主發電機送來的電力並輸出強大扭力，驅動齒輪與車輪前進。',
    svg: (
      <svg viewBox="0 0 64 48" className="w-12 h-10" fill="none">
        <rect x="14" y="12" width="36" height="24" rx="6" fill="#354B43" stroke="#302D28" strokeWidth="1.8" />
        <line x1="8" y1="24" x2="14" y2="24" stroke="#302D28" strokeWidth="3" />
        <line x1="50" y1="24" x2="56" y2="24" stroke="#302D28" strokeWidth="3" />
        <path d="M24 18V30M32 18V30M40 18V30" stroke="#D8A25B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const CORRECT_ORDER: ('engine' | 'generator' | 'motor')[] = [
  'engine',
  'generator',
  'motor',
];

const SIM_STEPS = [
  { step: 1, label: '柴油引擎開始運轉', desc: '汽缸活塞高速往復運動，產生強勁機械扭力。' },
  { step: 2, label: '發電機產生電力', desc: '主發電機接收引擎轉速，穩定輸出高壓電能。' },
  { step: 3, label: '電力傳遞至牽引馬達', desc: '電流沿電纜傳輸至轉向架下方的牽引馬達。' },
  { step: 4, label: '牽引馬達帶動車輪', desc: '馬達轉動齒輪組，帶動鋼製車輪開始滾動。' },
  { step: 5, label: '火車成功啟動！', desc: '柴電機車發出鳴笛，平穩駛出維修軌道！' },
];

export const DieselWorkshopGame: React.FC = () => {
  const { gameState, updateDiesel, openScannerForSubtask, completeMission } =
    useQuest();
  const state = gameState.diesel;

  const [slots, setSlots] = useState<(PowerPart['id'] | null)[]>(
    state.powerTrainSolved ? [...CORRECT_ORDER] : [null, null, null]
  );
  const [selectedPiece, setSelectedPiece] = useState<PowerPart['id'] | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [simRunning, setSimRunning] = useState(false);
  const [simPhase, setSimPhase] = useState(0); // 0..5

  const stage = state.stage;
  const collectedCount = state.collectedParts.length;

  const setStage = (nextStage: 1 | 2 | 3 | 4) => {
    updateDiesel((prev) => ({ ...prev, stage: nextStage }));
  };

  const isPowerTrainReady =
    slots[0] === 'engine' && slots[1] === 'generator' && slots[2] === 'motor';

  useEffect(() => {
    if (stage !== 2) return;
    if (slots.every((s) => s !== null)) {
      if (isPowerTrainReady) {
        setOrderError(null);
        updateDiesel((prev) => ({ ...prev, powerTrainSolved: true }));
      } else {
        setOrderError(
          '動力傳遞順序有誤！請依「燃燒產生動能 → 動能轉電能 → 電能驅動車輪」重新調整。'
        );
      }
    } else {
      setOrderError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slots, stage]);

  const placePiece = (pieceId: PowerPart['id'], slotIdx: number) => {
    setSlots((prev) => {
      const next = prev.map((id) => (id === pieceId ? null : id));
      next[slotIdx] = pieceId;
      return next;
    });
    setSelectedPiece(null);
  };

  const resetPuzzle = () => {
    setSlots([null, null, null]);
    setSelectedPiece(null);
    setOrderError(null);
    updateDiesel((prev) => ({ ...prev, powerTrainSolved: false }));
  };

  const startTrainSimulation = () => {
    if (!isPowerTrainReady) return;
    setStage(3);
    setSimPhase(1);
    setSimRunning(true);
  };

  useEffect(() => {
    if (stage !== 3 || !simRunning) return;
    if (simPhase >= 5) {
      setSimRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSimPhase((p) => p + 1);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [stage, simRunning, simPhase]);

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-hidden">
      <GameHeader
        missionId="05"
        stage={stage}
        hintText="先掃描收集 3 個動力組件，接著將它們排成「柴油引擎 → 發電機 → 牽引馬達 → 車輪」即可啟動火車！"
      />

      <main className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {/* 第一階段：找出動力零件 (0/3 -> 3/3) */}
        {stage === 1 && (
          <div className="space-y-3.5">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-xl p-3.5 flex items-center justify-between">
              <div>
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  第一階段｜收集動力關鍵組件
                </h2>
                <p className="text-[11px] text-[#807B73]">
                  可自由順序掃描 QR Code 取得三項動力零件拼圖
                </p>
              </div>
              <span className="font-mono-num text-sm font-bold text-[#354B43] bg-[#E4DDD1] px-2.5 py-1 rounded-lg border border-[#D4CBB9]">
                {collectedCount}/3
              </span>
            </div>

            <div className="space-y-2.5">
              {PARTS.map((part) => {
                const collected = state.collectedParts.includes(part.id);
                return (
                  <div
                    key={part.id}
                    className={`rounded-2xl border p-3.5 space-y-2.5 ${
                      collected
                        ? 'bg-[#F5F0E8] border-[#66836A]'
                        : 'bg-[#F1EBE2] border-[#D4CBB9]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-12 rounded-xl bg-[#E4DDD1] border border-[#D4CBB9] flex items-center justify-center shrink-0">
                        {part.svg}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#302D28]">
                            {part.name}{' '}
                            <span className="text-[11px] font-medium text-[#807B73]">
                              {part.en}
                            </span>
                          </h3>
                          <span
                            className={`text-[11px] font-bold shrink-0 ${
                              collected ? 'text-[#66836A]' : 'text-[#807B73]'
                            }`}
                          >
                            {collected ? '已收集' : '待收集'}
                          </span>
                        </div>
                        <p className="text-xs text-[#807B73] mt-0.5 leading-snug">
                          {part.floorHint}
                        </p>
                      </div>
                    </div>

                    {collected ? (
                      <div className="bg-[#E4DDD1]/70 border border-[#D4CBB9] rounded-xl p-2.5 text-xs text-[#302D28] flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#66836A] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#354B43]">零件功能：</strong>
                          {part.functionDesc}
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          openScannerForSubtask({
                            missionId: '05',
                            mode: 'subtask',
                            subtaskId: part.id,
                            title: `${part.name} (${part.en})`,
                            subtitle: '掃描柴電工廠零件解說牌 QR Code',
                            returnScreen: 'game',
                          })
                        }
                        className="w-full min-h-[42px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>掃描 {part.name} QR Code</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              disabled={collectedCount < 3}
              onClick={() => setStage(2)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              {collectedCount < 3
                ? `尚餘 ${3 - collectedCount} 個零件拼圖待收集`
                : '零件收集完成！進入動力傳遞大挑戰'}
            </button>
          </div>
        )}

        {/* 第二階段：動力傳遞大挑戰 */}
        {stage === 2 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-heritage text-sm font-bold text-[#302D28]">
                  第二階段｜組裝動力傳遞鏈
                </h2>
                <button
                  type="button"
                  onClick={resetPuzzle}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#807B73] hover:text-[#302D28] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重新排列</span>
                </button>
              </div>

              <p className="text-xs text-[#807B73]">
                拖曳或點擊零件放入空白槽位，正確連接動力至最終輸出「車輪」：
              </p>

              {/* 動力流程槽位 */}
              <div className="bg-[#E4DDD1] border border-[#CBBFA8] rounded-xl p-3 space-y-2.5">
                <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1">
                  {slots.map((partId, idx) => {
                    const part = PARTS.find((p) => p.id === partId);
                    return (
                      <React.Fragment key={idx}>
                        <div
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const dropped = e.dataTransfer.getData(
                              'text/plain'
                            ) as PowerPart['id'];
                            if (dropped) placePiece(dropped, idx);
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              if (selectedPiece) {
                                placePiece(selectedPiece, idx);
                              } else if (part) {
                                setSlots((prev) => {
                                  const next = [...prev];
                                  next[idx] = null;
                                  return next;
                                });
                              }
                            }}
                            className={`w-full h-24 rounded-xl border-2 p-1.5 flex flex-col items-center justify-center text-center relative transition-all cursor-pointer ${
                              isPowerTrainReady
                                ? 'bg-[#F5F0E8] border-[#66836A]'
                                : part
                                ? 'bg-[#F5F0E8] border-[#354B43]'
                                : selectedPiece
                                ? 'bg-[#F5F0E8] border-dashed border-[#B92E20]'
                                : 'bg-[#F1EBE2] border-dashed border-[#9C9282]'
                            }`}
                          >
                            {part ? (
                              <>
                                <span className="absolute top-1 right-1 text-[#807B73]">
                                  <X className="w-3 h-3" />
                                </span>
                                <div className="scale-75">{part.svg}</div>
                                <span className="text-[10.5px] font-bold text-[#302D28] leading-tight">
                                  {part.name}
                                </span>
                              </>
                            ) : (
                              <span className="text-[10.5px] font-semibold text-[#807B73]">
                                順序 {idx + 1}
                              </span>
                            )}
                          </button>
                        </div>

                        {idx < 2 && (
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 ${
                              isPowerTrainReady ? 'text-[#66836A]' : 'text-[#807B73]'
                            }`}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* 連接至固定輸出：車輪 */}
                <div className="flex items-center justify-center gap-2 pt-1 border-t border-dashed border-[#CBBFA8]">
                  <ArrowRight
                    className={`w-4 h-4 ${
                      isPowerTrainReady ? 'text-[#66836A]' : 'text-[#807B73]'
                    }`}
                  />
                  <div
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${
                      isPowerTrainReady
                        ? 'bg-[#354B43] text-[#D8A25B] border-[#D8A25B]'
                        : 'bg-[#F5F0E8] text-[#302D28] border-[#CBBFA8]'
                    }`}
                  >
                    <Cog className="w-4 h-4" />
                    <span>車輪（最終動力輸出）</span>
                  </div>
                </div>
              </div>

              {/* 可選擇零件拼圖 */}
              <div className="grid grid-cols-3 gap-2">
                {PARTS.map((part) => {
                  const placed = slots.includes(part.id);
                  const active = selectedPiece === part.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      draggable={!placed}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', part.id);
                        setSelectedPiece(part.id);
                      }}
                      onClick={() => {
                        if (placed) return;
                        setSelectedPiece((p) => (p === part.id ? null : part.id));
                      }}
                      className={`rounded-xl border p-2 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                        placed
                          ? 'bg-[#66836A]/15 border-[#66836A] opacity-50'
                          : active
                          ? 'bg-[#F5F0E8] border-2 border-[#B92E20]'
                          : 'bg-[#F1EBE2] border-[#D4CBB9] hover:bg-[#F5F0E8]'
                      }`}
                    >
                      <div className="scale-90">{part.svg}</div>
                      <span className="text-[11px] font-bold text-[#302D28] mt-1">
                        {part.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              {orderError && (
                <div className="bg-[#B92E20]/10 border border-[#B92E20] text-[#B92E20] rounded-xl p-2.5 text-xs font-semibold">
                  {orderError}
                </div>
              )}

              {isPowerTrainReady && (
                <div className="bg-[#66836A]/15 border border-[#66836A] text-[#354B43] rounded-xl p-2.5 text-xs font-semibold flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#D8A25B]" />
                  <span>動力流程連接成功！請點擊下方「啟動火車」進行模擬。</span>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={!isPowerTrainReady}
              onClick={startTrainSimulation}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>啟動火車</span>
            </button>
          </div>
        )}

        {/* 第三階段：火車啟動模擬（依序動力傳遞動畫） */}
        {stage === 3 && (
          <div className="space-y-4">
            <div className="bg-[#24211D] text-[#F5F0E8] border border-[#4D473D] rounded-2xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#D8A25B]">
                  動力傳遞即時模擬
                </span>
                <span className="font-mono-num text-xs text-[#C5BEB2]">
                  STEP {simPhase}/5
                </span>
              </div>

              {/* SVG 動力傳遞管線圖 */}
              <svg viewBox="0 0 320 130" className="w-full h-32">
                {/* 軌道 */}
                <line x1="12" y1="114" x2="308" y2="114" stroke="#6E675C" strokeWidth="3" />

                {/* 1. 柴油引擎 */}
                <g opacity={simPhase >= 1 ? 1 : 0.35}>
                  <rect
                    x="14"
                    y="24"
                    width="58"
                    height="36"
                    rx="6"
                    fill={simPhase >= 1 ? '#5D666A' : '#3A3834'}
                    stroke={simPhase === 1 ? '#D8A25B' : '#807B73'}
                    strokeWidth="2"
                  />
                  <text x="43" y="45" textAnchor="middle" fill="#F5F0E8" fontSize="9.5" fontWeight="700">
                    柴油引擎
                  </text>
                </g>

                {/* 軸連線 1->2 */}
                <line
                  x1="72"
                  y1="42"
                  x2="100"
                  y2="42"
                  stroke={simPhase >= 2 ? '#D8A25B' : '#4D473D'}
                  strokeWidth="3.5"
                />

                {/* 2. 發電機 */}
                <g opacity={simPhase >= 2 ? 1 : 0.35}>
                  <circle
                    cx="126"
                    cy="42"
                    r="22"
                    fill={simPhase >= 2 ? '#66836A' : '#3A3834'}
                    stroke={simPhase >= 2 ? '#D8A25B' : '#807B73'}
                    strokeWidth="2"
                  />
                  <text x="126" y="45" textAnchor="middle" fill="#F5F0E8" fontSize="9.5" fontWeight="700">
                    發電機
                  </text>
                </g>

                {/* 電纜連線 2->3 */}
                <line
                  x1="148"
                  y1="42"
                  x2="178"
                  y2="42"
                  stroke={simPhase >= 3 ? '#F2B84B' : '#4D473D'}
                  strokeWidth="3.5"
                  strokeDasharray={simPhase >= 3 ? '5 3' : undefined}
                />

                {/* 3. 牽引馬達 */}
                <g opacity={simPhase >= 3 ? 1 : 0.35}>
                  <rect
                    x="178"
                    y="24"
                    width="58"
                    height="36"
                    rx="6"
                    fill={simPhase >= 3 ? '#354B43' : '#3A3834'}
                    stroke={simPhase >= 3 ? '#D8A25B' : '#807B73'}
                    strokeWidth="2"
                  />
                  <text x="207" y="45" textAnchor="middle" fill="#F5F0E8" fontSize="9.5" fontWeight="700">
                    牽引馬達
                  </text>
                </g>

                {/* 齒輪連線 3->4 */}
                <line
                  x1="236"
                  y1="42"
                  x2="260"
                  y2="42"
                  stroke={simPhase >= 4 ? '#D8A25B' : '#4D473D'}
                  strokeWidth="3.5"
                />

                {/* 4. 車輪 */}
                <g opacity={simPhase >= 4 ? 1 : 0.35}>
                  <circle
                    cx="282"
                    cy="42"
                    r="18"
                    fill="#2E2B27"
                    stroke={simPhase >= 4 ? '#D8A25B' : '#807B73'}
                    strokeWidth="2.5"
                  />
                  <circle cx="282" cy="42" r="6" fill="#D8A25B" />
                  <text x="282" y="72" textAnchor="middle" fill="#E4DDD1" fontSize="9">
                    車輪驅動
                  </text>
                </g>

                {/* 5. 柴電機車駛出動態 */}
                <g
                  style={{
                    transform: simPhase >= 5 ? 'translateX(150px)' : 'translateX(0px)',
                    transition: 'transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect x="20" y="84" width="90" height="24" rx="4" fill="#D96B27" stroke="#F5F0E8" strokeWidth="1.2" />
                  <rect x="30" y="88" width="16" height="8" rx="1" fill="#F5F0E8" />
                  <circle cx="38" cy="110" r="4.5" fill="#302D28" stroke="#D8A25B" strokeWidth="1.5" />
                  <circle cx="92" cy="110" r="4.5" fill="#302D28" stroke="#D8A25B" strokeWidth="1.5" />
                </g>
              </svg>

              {/* 依序點亮之步驟清單 */}
              <ol className="space-y-2">
                {SIM_STEPS.map((s) => {
                  const active = simPhase >= s.step;
                  return (
                    <li
                      key={s.step}
                      className={`rounded-xl px-3 py-2 border text-xs transition-all ${
                        active
                          ? 'bg-[#354B43] border-[#D8A25B] text-[#F5F0E8]'
                          : 'bg-[#1B1915] border-[#3D3830] text-[#807B73]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        <span className="font-mono-num text-[#D8A25B]">
                          0{s.step}
                        </span>
                        <span>{s.label}</span>
                      </div>
                      {active && (
                        <p className="text-[11px] text-[#E4DDD1] mt-0.5 pl-6">
                          {s.desc}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <button
              type="button"
              disabled={simPhase < 5}
              onClick={() => setStage(4)}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:bg-[#C5C5C5] disabled:text-[#807B73] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              {simPhase < 5 ? '動力啟動模擬進行中...' : '確認起動成功，領取徽章'}
            </button>
          </div>
        )}

        {/* 第四階段：完工解鎖 */}
        {stage === 4 && (
          <div className="space-y-4">
            <div className="bg-[#F5F0E8] border border-[#D4CBB9] rounded-2xl p-5 text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-[#354B43] text-[#D8A25B] flex items-center justify-center border-2 border-[#D8A25B]">
                <Train className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-[#66836A]">
                  <Sparkles className="w-4 h-4 text-[#D8A25B]" />
                  <span>檢修驗收通過</span>
                </div>
                <h2 className="font-serif-heritage text-2xl font-bold text-[#302D28]">
                  火車啟動成功！
                </h2>
                <p className="text-xs text-[#807B73]">
                  您已完整掌握柴油電力機車的動力傳遞原理
                </p>
              </div>

              <div className="bg-[#E4DDD1]/80 border border-[#D4CBB9] rounded-xl p-3 text-xs font-bold text-[#354B43]">
                柴油引擎 → 發電機 → 牽引馬達 → 車輪
              </div>
            </div>

            <button
              type="button"
              onClick={() => completeMission('05')}
              className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold cursor-pointer"
            >
              領取柴電工廠紀念徽章
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
