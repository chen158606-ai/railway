import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Compass,
  Minus,
  Navigation,
  Plus,
  QrCode,
  RotateCcw,
  X,
} from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP, MISSIONS } from '../../data/missions';
import { MapPosition, MissionId } from '../../types/mission';
import { GoldMedalIcon, ZoneIcon } from '../icons/RailwayIcons';

const MIN_SCALE = 0.9;
const MAX_SCALE = 3.5;
const USER_MAP_IMAGE = '/assets/aistudio/_________-11_331194da.jpg';

type RouteNodeId = 'entrance' | MissionId | 'j_01' | 'j_main' | 'c_02' | 'j_03' | 'j_04' | 'j_05_top' | 'j_05_bot';

interface GraphNode {
  x: number; // 0..160 (16:9 viewBox)
  y: number; // 0..90 (16:9 viewBox)
  neighbors: RouteNodeId[];
}

/** Orthogonal pedestrian walkway network matching reference map ___1-12 */
const WALKWAY_GRAPH: Record<RouteNodeId, GraphNode> = {
  entrance: { x: 39.7, y: 69.5, neighbors: ['j_01'] },
  j_01: { x: 39.7, y: 58.6, neighbors: ['entrance', '01', 'j_main'] },
  '01': { x: 30.3, y: 58.6, neighbors: ['j_01'] },
  j_main: { x: 39.7, y: 54.4, neighbors: ['j_01', 'c_02', 'j_03'] },
  c_02: { x: 36.1, y: 54.4, neighbors: ['j_main', '02'] },
  '02': { x: 36.1, y: 52.3, neighbors: ['c_02'] },
  j_03: { x: 49.5, y: 54.4, neighbors: ['j_main', '03', 'j_04'] },
  '03': { x: 49.5, y: 57.6, neighbors: ['j_03'] },
  j_04: { x: 58.1, y: 54.4, neighbors: ['j_03', '04', 'j_05_top'] },
  '04': { x: 58.1, y: 57.6, neighbors: ['j_04'] },
  j_05_top: { x: 70.5, y: 54.4, neighbors: ['j_04', 'j_05_bot'] },
  j_05_bot: { x: 70.5, y: 60.7, neighbors: ['j_05_top', '05'] },
  '05': { x: 73.1, y: 60.7, neighbors: ['j_05_bot'] },
};

function findWalkwayPath(start: RouteNodeId, goal: RouteNodeId): GraphNode[] {
  if (start === goal) return [WALKWAY_GRAPH[start]];
  const queue: RouteNodeId[][] = [[start]];
  const visited = new Set<RouteNodeId>([start]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const curr = path[path.length - 1];
    for (const next of WALKWAY_GRAPH[curr].neighbors) {
      if (visited.has(next)) continue;
      const nextPath = [...path, next];
      if (next === goal) {
        return nextPath.map((id) => WALKWAY_GRAPH[id]);
      }
      visited.add(next);
      queue.push(nextPath);
    }
  }
  return [WALKWAY_GRAPH[start], WALKWAY_GRAPH[goal]];
}

export const MapView: React.FC = () => {
  const {
    completedCount,
    completedRecords,
    recommendedNextMissionId,
    isMissionCompleted,
    openMissionIntro,
    openScannerForMission,
  } = useQuest();

  const [selectedId, setSelectedId] = useState<MissionId | null>(
    () => recommendedNextMissionId ?? '01'
  );
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(
    null
  );
  const pinchStartRef = useRef<{ dist: number; scale: number } | null>(null);
  const movedRef = useRef(false);

  const currentNodeId: RouteNodeId = useMemo(() => {
    if (completedRecords.length === 0) return 'entrance';
    return completedRecords[completedRecords.length - 1].missionId;
  }, [completedRecords]);

  const currentPos: MapPosition = useMemo(() => {
    const node = WALKWAY_GRAPH[currentNodeId];
    return { x: node.x / 1.6, y: node.y / 0.9 };
  }, [currentNodeId]);

  const nextMission = recommendedNextMissionId
    ? MISSION_MAP[recommendedNextMissionId]
    : null;

  const routeInfo = useMemo(() => {
    if (!nextMission) return null;
    const pts = findWalkwayPath(currentNodeId, nextMission.id);
    const d = pts
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const dest = pts[pts.length - 1];
    return { d, dest };
  }, [currentNodeId, nextMission]);

  const clampScale = (s: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

  const clampTranslate = (tx: number, ty: number, s: number) => {
    const limitX = 220 * s;
    const limitY = 180 * s;
    return {
      x: Math.min(limitX, Math.max(-limitX, tx)),
      y: Math.min(limitY, Math.max(-limitY, ty)),
    };
  };

  const handleZoom = (delta: number) => {
    setScale((prev) => {
      const next = clampScale(Number((prev + delta).toFixed(2)));
      setTranslate((t) => clampTranslate(t.x, t.y, next));
      return next;
    });
  };

  const handleResetView = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  const handleGuideToNext = () => {
    if (!nextMission) return;
    setSelectedId(nextMission.id);
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  // Mouse pan
  const onMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    movedRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      tx: translate.x,
      ty: translate.y,
    };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedRef.current = true;
    setTranslate(
      clampTranslate(dragStartRef.current.tx + dx, dragStartRef.current.ty + dy, scale)
    );
  };

  const onMouseUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Touch pan & two-finger pinch zoom
  const getTouchDist = (t1: React.Touch, t2: React.Touch) => {
    const dx = t1.clientX - t2.clientX;
    const dy = t1.clientY - t2.clientY;
    return Math.hypot(dx, dy);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (e.touches.length === 2) {
      pinchStartRef.current = {
        dist: getTouchDist(e.touches[0], e.touches[1]),
        scale,
      };
      dragStartRef.current = null;
    } else if (e.touches.length === 1) {
      movedRef.current = false;
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        tx: translate.x,
        ty: translate.y,
      };
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const dist = getTouchDist(e.touches[0], e.touches[1]);
      const ratio = dist / pinchStartRef.current.dist;
      const next = clampScale(pinchStartRef.current.scale * ratio);
      setScale(next);
      setTranslate((t) => clampTranslate(t.x, t.y, next));
    } else if (e.touches.length === 1 && dragStartRef.current) {
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedRef.current = true;
      setTranslate(
        clampTranslate(dragStartRef.current.tx + dx, dragStartRef.current.ty + dy, scale)
      );
    }
  };

  const onTouchEnd = () => {
    dragStartRef.current = null;
    pinchStartRef.current = null;
  };

  const onWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    handleZoom(delta);
  };

  const selectedMission = selectedId ? MISSION_MAP[selectedId] : null;

  return (
    <div className="flex-1 flex flex-col bg-[#EFE8DC] text-[#302D28] overflow-hidden relative">
      {/* 頁首 */}
      <header className="shrink-0 bg-[#F5F0E8] border-b border-[#D4CBB9] px-4 h-14 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <Compass className="w-5 h-5 text-[#66836A] shrink-0" />
          <div className="min-w-0">
            <h1 className="font-serif-heritage text-base font-bold text-[#302D28] leading-tight truncate">
              園區互動探索地圖
            </h1>
            <p className="text-[10px] text-[#807B73] truncate">
              園區平面導覽圖 · 拖曳移動與雙指縮放
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-[#E4DDD1]/60 px-2.5 py-1 rounded-lg border border-[#D4CBB9] shrink-0">
          <GoldMedalIcon className="w-4 h-4" />
          <span className="font-mono-num text-sm font-bold text-[#302D28]">
            {completedCount}/5
          </span>
        </div>
      </header>

      {/* 地圖畫布區 */}
      <div
        ref={viewportRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onWheel={onWheel}
        className={`flex-1 relative overflow-hidden bg-[#EFE8DC] touch-none select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* 左上角圖例與下一關快速指引 */}
        <div className="absolute top-3 left-3 z-20 flex flex-col items-start gap-2">
          <div className="bg-[#F5F0E8]/95 border border-[#D4CBB9] rounded-xl px-2.5 py-2 space-y-1.5 text-[10.5px] shadow-sm pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#66836A] border border-[#F5F0E8]" />
              <span className="text-[#302D28] font-medium">待探索</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#354B43] border border-[#D8A25B] flex items-center justify-center text-[7px] text-[#D8A25B] font-bold">
                ✓
              </span>
              <span className="text-[#302D28] font-medium">已完成</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#66836A] ring-2 ring-[#D8A25B]" />
              <span className="text-[#302D28] font-medium">目前選取</span>
            </div>
            <div className="pt-1 border-t border-[#D4CBB9] space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#EE8A19] border border-[#F5F0E8] flex items-center justify-center">
                  <span className="w-0 h-0 border-l-[2.5px] border-r-[2.5px] border-b-[4.5px] border-l-transparent border-r-transparent border-b-white" />
                </span>
                <span className="text-[#302D28] font-medium">現在位置（模擬）</span>
              </div>
              {nextMission && (
                <div className="flex items-center gap-2">
                  <span className="w-3 border-t-2 border-[#EE8A19]" />
                  <span className="text-[#C96B0C] font-semibold">下一關路線指引</span>
                </div>
              )}
            </div>
          </div>

          {nextMission && (
            <button
              type="button"
              onClick={handleGuideToNext}
              className="min-h-[36px] bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] border border-[#D8A25B]/60 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-[#D8A25B] shrink-0" />
              <span>指引下一關：{nextMission.zoneName}</span>
            </button>
          )}
        </div>

        {/* 右側放大、縮小、重置按鈕 */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => handleZoom(0.35)}
            aria-label="放大地圖"
            className="w-10 h-10 rounded-xl bg-[#F5F0E8]/95 border border-[#D4CBB9] flex items-center justify-center text-[#302D28] hover:bg-[#F1EBE2] active:scale-95 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(-0.35)}
            aria-label="縮小地圖"
            className="w-10 h-10 rounded-xl bg-[#F5F0E8]/95 border border-[#D4CBB9] flex items-center justify-center text-[#302D28] hover:bg-[#F1EBE2] active:scale-95 shadow-sm cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="重置地圖視角"
            className="w-10 h-10 rounded-xl bg-[#F5F0E8]/95 border border-[#D4CBB9] flex items-center justify-center text-[#354B43] hover:bg-[#F1EBE2] active:scale-95 shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="text-center font-mono-num text-[10px] font-bold text-[#807B73] bg-[#F5F0E8]/85 rounded-md py-0.5 border border-[#D4CBB9]">
            {Math.round(scale * 100)}%
          </div>
        </div>

        {/* 可縮放移動之園區圖層（原圖底圖 + 現在位置 + 指引路徑 + 五展區熱區） */}
        <div
          className="w-full h-full flex items-center justify-center transition-transform duration-75 ease-out origin-center pb-24"
          style={{
            transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
          }}
        >
          <div className="relative w-full aspect-[16/9] shrink-0">
            <img
              src={USER_MAP_IMAGE}
              alt="國家鐵道博物館園區平面圖"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain block select-none pointer-events-none"
            />

            {/* 指引下一關橘色步行路線 SVG（鎖定原圖 16:9 座標比例，沿走廊直角轉折） */}
            {routeInfo && (
              <svg
                viewBox="0 0 160 90"
                className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
                aria-hidden="true"
              >
                <path
                  d={routeInfo.d}
                  fill="none"
                  stroke="#F5F0E8"
                  strokeOpacity="0.82"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={routeInfo.d}
                  fill="none"
                  stroke="#EE8A19"
                  strokeWidth="0.95"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={routeInfo.dest.x}
                  cy={routeInfo.dest.y}
                  r="0.9"
                  fill="#EE8A19"
                  stroke="#F5F0E8"
                  strokeWidth="0.3"
                />
              </svg>
            )}

            {/* 模擬現在位置標記（橘色圓形＋白色導航箭頭） */}
            <div
              style={{
                left: `${currentPos.x}%`,
                top: `${currentPos.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-[15] pointer-events-none flex flex-col items-center"
              aria-label="目前模擬位置"
            >
              <span className="w-4 h-4 rounded-full bg-[#EE8A19] border border-[#F5F0E8] shadow-sm flex items-center justify-center">
                <svg viewBox="0 0 16 16" className="w-2.5 h-2.5" aria-hidden="true">
                  <path
                    d="M8 2.5L12.5 12.8L8 10.6L3.5 12.8L8 2.5Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </span>
              <span className="mt-0.5 px-1 py-[1px] rounded bg-[#302D28]/85 text-[#F5F0E8] text-[7.5px] font-bold leading-tight whitespace-nowrap shadow-sm">
                現在位置
              </span>
            </div>

            {/* 五大展區互動熱區（保留原圖圖示，僅疊加選取金框與完成勾選標記） */}
            {MISSIONS.map((mission) => {
              const completed = isMissionCompleted(mission.id);
              const selected = selectedId === mission.id;
              const isNext = mission.id === recommendedNextMissionId;

              return (
                <button
                  key={mission.id}
                  type="button"
                  aria-label={`選取展區：${mission.zoneName}${isNext ? '（推薦下一關）' : ''}`}
                  onClick={() => {
                    if (!movedRef.current) setSelectedId(mission.id);
                  }}
                  style={{
                    left: `${mission.mapPosition.x}%`,
                    top: `${mission.mapPosition.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute w-[10%] aspect-square rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none z-10"
                >
                  {/* 貼合原圖綠色圓形大小之狀態疊加層 */}
                  <span
                    className={`w-[64%] h-[64%] rounded-full relative flex items-center justify-center transition-all duration-150 ${
                      selected
                        ? 'ring-[3px] ring-[#D8A25B] shadow-[0_0_0_2px_rgba(245,240,232,0.85)] scale-105'
                        : isNext
                        ? 'ring-2 ring-[#EE8A19] shadow-[0_0_0_1.5px_rgba(245,240,232,0.8)]'
                        : 'hover:ring-2 hover:ring-[#D8A25B]/60'
                    }`}
                  >
                    {completed && (
                      <span
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D8A25B] text-[#302D28] border border-[#F5F0E8] flex items-center justify-center shadow-sm"
                        aria-label="已完成"
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                    {isNext && !completed && (
                      <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-1 py-[1px] rounded bg-[#EE8A19] text-[#FFFFFF] text-[7.5px] font-bold leading-tight whitespace-nowrap shadow-sm">
                        下一關
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 底部固定任務資訊卡片 */}
        {selectedMission && (
          <div className="absolute bottom-3 left-3 right-3 z-20 bg-[#F5F0E8] border border-[#CBBFA8] rounded-2xl p-3.5 shadow-lg space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#66836A] text-[#F5F0E8] flex items-center justify-center shrink-0">
                  <ZoneIcon missionId={selectedMission.id} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-[#807B73]">
                    <span className="font-mono-num font-bold text-[#66836A]">
                      {selectedMission.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-[#302D28]">
                      {selectedMission.zoneName}
                    </span>
                    {isMissionCompleted(selectedMission.id) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#354B43] font-semibold">已完成</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-sm font-bold text-[#302D28] truncate">
                    {selectedMission.missionTitle}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="收合任務卡片"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#807B73] hover:text-[#302D28] hover:bg-[#E4DDD1] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => openMissionIntro(selectedMission.id, 'map')}
                className="min-h-[44px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
              >
                前往任務介紹
              </button>
              <button
                type="button"
                onClick={() => openScannerForMission(selectedMission.id, 'map')}
                className="min-h-[44px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>掃描 QR 啟動</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
