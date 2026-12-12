import React, { useState } from 'react';
import { ArrowLeft, HelpCircle, X } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';
import { MissionId } from '../../types/mission';

interface GameHeaderProps {
  missionId: MissionId;
  stage: number;
  totalStages?: number;
  hintText: string;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  missionId,
  stage,
  totalStages = 4,
  hintText,
}) => {
  const { goBackFromDetail } = useQuest();
  const [showHint, setShowHint] = useState(false);
  const mission = MISSION_MAP[missionId];

  return (
    <>
      <header className="shrink-0 bg-[#F5F0E8] border-b border-[#D4CBB9] px-3 h-14 flex items-center justify-between gap-2 z-20">
        <button
          type="button"
          onClick={goBackFromDetail}
          className="min-h-[44px] px-1.5 flex items-center gap-1 text-xs font-semibold text-[#302D28] hover:text-[#354B43] shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回</span>
        </button>

        <div className="text-center min-w-0 flex-1">
          <p className="text-[11px] font-bold text-[#66836A] truncate">
            {mission.id} · {mission.zoneName}
          </p>
          <p className="text-xs font-bold text-[#302D28] truncate">
            {mission.missionTitle}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-mono-num text-[11px] font-bold text-[#354B43] bg-[#E4DDD1] px-2 py-1 rounded-md border border-[#D4CBB9]">
            {stage}/{totalStages}
          </span>
          <button
            type="button"
            onClick={() => setShowHint((p) => !p)}
            aria-label="顯示線索提示"
            className="w-9 h-9 rounded-lg border border-[#D4CBB9] bg-[#F1EBE2] flex items-center justify-center text-[#354B43] hover:bg-[#E4DDD1] cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {showHint && (
        <div className="bg-[#354B43] text-[#F5F0E8] px-4 py-2.5 text-xs flex items-start justify-between gap-2 border-b border-[#D8A25B]/50">
          <p className="leading-relaxed">
            <span className="font-bold text-[#D8A25B]">任務提示：</span>
            {hintText}
          </p>
          <button
            type="button"
            onClick={() => setShowHint(false)}
            aria-label="關閉提示"
            className="p-0.5 text-[#E4DDD1] hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
};
