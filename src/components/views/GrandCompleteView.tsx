import React from 'react';
import { Award, Home, Map, Sparkles } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { MISSIONS } from '../../data/missions';
import { BadgeEmblem, RailwayLogoIcon } from '../icons/RailwayIcons';

export const GrandCompleteView: React.FC = () => {
  const { navigateTab } = useQuest();

  return (
    <div className="flex-1 flex flex-col bg-[#E4DDD1] text-[#302D28] overflow-y-auto no-scrollbar">
      <main className="flex-1 px-4 py-6 flex flex-col justify-between gap-5">
        <section className="ticket-card overflow-hidden">
          <div className="ticket-serrated-top h-2 w-full" aria-hidden="true" />

          <div className="p-5 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-[#66836A]">
              <RailwayLogoIcon className="w-6 h-6" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#D8A25B]">
                NATIONAL RAILWAY MUSEUM TAIPEI
              </span>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B92E20]">
                <Sparkles className="w-4 h-4 text-[#D8A25B]" />
                <span>五大展區全數通關</span>
              </div>
              <h1 className="font-serif-heritage text-2xl font-bold text-[#302D28]">
                鐵道時光探索完成！
              </h1>
              <p className="text-xs text-[#807B73] leading-relaxed">
                感謝您走進臺北機廠的時光軌跡，從洗沐日常、食堂便當、材料檢驗、行政中樞到柴電動力，完整收集全區五枚紀念徽章！
              </p>
            </div>

            <div className="border-t border-dashed border-[#CBBFA8] pt-4">
              <div className="grid grid-cols-3 gap-3 justify-items-center">
                {MISSIONS.map((m) => (
                  <div key={m.id} className="flex flex-col items-center gap-1.5">
                    <BadgeEmblem missionId={m.id} unlocked={true} size="md" />
                    <span className="text-[11px] font-semibold text-[#302D28]">
                      {m.zoneName}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#354B43] text-[#F5F0E8] rounded-xl p-3 text-xs space-y-0.5">
              <p className="font-bold text-[#D8A25B]">紀念探索憑證 · 5 / 5 達成</p>
              <p className="text-[11px] text-[#E4DDD1]">
                歡迎將此畫面留存紀念，並繼續探索博物館其他精彩展車與古蹟空間。
              </p>
            </div>
          </div>

          <div className="ticket-serrated-bottom h-2 w-full" aria-hidden="true" />
        </section>

        <section className="space-y-2.5 pb-2">
          <button
            type="button"
            onClick={() => navigateTab('home')}
            className="w-full min-h-[48px] rounded-xl bg-[#B92E20] hover:bg-[#9D2519] text-[#F5F0E8] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>返回任務首頁</span>
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigateTab('map')}
              className="min-h-[44px] rounded-xl bg-[#354B43] hover:bg-[#2a3c35] text-[#F5F0E8] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Map className="w-4 h-4" />
              <span>互動地圖</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTab('badges')}
              className="min-h-[44px] rounded-xl bg-[#F5F0E8] hover:bg-[#F1EBE2] border border-[#D4CBB9] text-[#302D28] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#66836A]" />
              <span>徽章收藏</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
