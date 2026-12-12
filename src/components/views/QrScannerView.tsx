import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, QrCode, ScanLine } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSION_MAP } from '../../data/missions';

export const QrScannerView: React.FC = () => {
  const { scannerTarget, goBackFromDetail, onScanSuccess } = useQuest();
  const [scanned, setScanned] = useState(false);

  if (!scannerTarget) return null;

  const mission = MISSION_MAP[scannerTarget.missionId];

  const handleSimulateScan = () => {
    if (scanned) return;
    setScanned(true);
    window.setTimeout(() => {
      onScanSuccess();
    }, 450);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#24211D] text-[#F5F0E8] overflow-hidden">
      {/* 頂部返回列 */}
      <header className="shrink-0 bg-[#1B1915] border-b border-[#3D3830] px-3 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={goBackFromDetail}
          className="min-h-[44px] px-2 flex items-center gap-1.5 text-sm font-semibold text-[#F5F0E8] hover:text-[#D8A25B] cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>

        <span className="text-xs font-medium text-[#D8A25B] truncate max-w-[200px]">
          {mission.id} · {mission.zoneName}
        </span>
      </header>

      {/* 掃描視窗主體 */}
      <main className="flex-1 flex flex-col items-center justify-between px-5 py-6">
        <div className="text-center space-y-1">
          <p className="text-xs tracking-widest text-[#D8A25B] font-semibold">
            QR CODE 任務啟動器（模擬驗證）
          </p>
          <h1 className="font-serif-heritage text-xl font-bold text-[#F5F0E8]">
            {scannerTarget.title}
          </h1>
          <p className="text-xs text-[#C5BEB2]">{scannerTarget.subtitle}</p>
        </div>

        {/* 掃描取景框 */}
        <div className="relative w-56 h-56 flex items-center justify-center bg-[#181612] rounded-2xl border border-[#4D473D]">
          {/* 四角框線 */}
          <span className="absolute top-3 left-3 w-7 h-7 border-t-[3px] border-l-[3px] border-[#D8A25B] rounded-tl-md" />
          <span className="absolute top-3 right-3 w-7 h-7 border-t-[3px] border-r-[3px] border-[#D8A25B] rounded-tr-md" />
          <span className="absolute bottom-3 left-3 w-7 h-7 border-b-[3px] border-l-[3px] border-[#D8A25B] rounded-bl-md" />
          <span className="absolute bottom-3 right-3 w-7 h-7 border-b-[3px] border-r-[3px] border-[#D8A25B] rounded-br-md" />

          {/* 動態掃描線 */}
          {!scanned && (
            <div
              className="absolute left-4 right-4 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#D8A25B] to-transparent shadow-[0_0_8px_#D8A25B] animate-scan-line"
              aria-hidden="true"
            />
          )}

          {/* 示意 QR Code 圖樣 */}
          <div className="flex flex-col items-center gap-2">
            {scanned ? (
              <div className="flex flex-col items-center gap-2 text-[#66836A]">
                <CheckCircle2 className="w-16 h-16 text-[#85A98A]" />
                <span className="text-xs font-bold text-[#F5F0E8]">
                  識別成功，正在進入任務...
                </span>
              </div>
            ) : (
              <>
                <QrCode className="w-24 h-24 text-[#E4DDD1]/80 stroke-[1.4]" />
                <span className="font-mono-num text-[10px] text-[#807B73]">
                  {scannerTarget.subtaskId
                    ? `${mission.qrLabel}-${scannerTarget.subtaskId.toUpperCase()}`
                    : mission.qrLabel}
                </span>
              </>
            )}
          </div>
        </div>

        {/* 提示與操作按鈕 */}
        <div className="w-full space-y-3">
          <div className="bg-[#302D28]/90 border border-[#4D473D] rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#E4DDD1]">
            <ScanLine className="w-4 h-4 text-[#D8A25B] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              請將手機鏡頭對準展區現場立牌上的 QR Code。本原型階段可點擊下方「模擬成功掃描」直接測試該展區專屬互動任務。
            </p>
          </div>

          <button
            type="button"
            disabled={scanned}
            onClick={handleSimulateScan}
            className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] disabled:opacity-70 text-[#F5F0E8] font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <QrCode className="w-5 h-5" />
            <span>{scanned ? '正在啟動任務...' : '模擬成功掃描'}</span>
          </button>
        </div>
      </main>
    </div>
  );
};
