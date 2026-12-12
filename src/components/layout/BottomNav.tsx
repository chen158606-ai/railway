import React from 'react';
import { Award, Home, Map } from 'lucide-react';
import { useQuest } from '../../context/QuestContext';
import { NavTab } from '../../types/mission';

const TABS: { id: NavTab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: '任務首頁', Icon: Home },
  { id: 'map', label: '互動地圖', Icon: Map },
  { id: 'badges', label: '徽章收集', Icon: Award },
];

export const BottomNav: React.FC = () => {
  const { activeTab, navigateTab } = useQuest();

  return (
    <nav
      aria-label="主導覽列"
      className="shrink-0 bg-[#F5F0E8] border-t border-[#D4CBB9] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] z-30"
    >
      <div className="grid grid-cols-3 items-center">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => navigateTab(id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer ${
                active
                  ? 'text-[#66836A] font-semibold'
                  : 'text-[#807B73] hover:text-[#302D28]'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] leading-none tracking-wide whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
