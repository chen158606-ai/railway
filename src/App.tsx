/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BathhouseGame } from './components/games/BathhouseGame';
import { CanteenGame } from './components/games/CanteenGame';
import { DieselWorkshopGame } from './components/games/DieselWorkshopGame';
import { MaterialLabGame } from './components/games/MaterialLabGame';
import { OfficeGame } from './components/games/OfficeGame';
import { BottomNav } from './components/layout/BottomNav';
import { BadgesView } from './components/views/BadgesView';
import { GrandCompleteView } from './components/views/GrandCompleteView';
import { HomeView } from './components/views/HomeView';
import { MapView } from './components/views/MapView';
import { MissionCompleteView } from './components/views/MissionCompleteView';
import { MissionIntroView } from './components/views/MissionIntroView';
import { QrScannerView } from './components/views/QrScannerView';
import { QuestProvider, useQuest } from './context/QuestContext';

const AppRouter: React.FC = () => {
  const { screen, selectedMissionId } = useQuest();

  const showBottomNav =
    screen === 'home' || screen === 'map' || screen === 'badges';

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeView />;
      case 'map':
        return <MapView />;
      case 'badges':
        return <BadgesView />;
      case 'intro':
        return <MissionIntroView />;
      case 'scanner':
        return <QrScannerView />;
      case 'complete':
        return <MissionCompleteView />;
      case 'grand-complete':
        return <GrandCompleteView />;
      case 'game':
        switch (selectedMissionId) {
          case '01':
            return <BathhouseGame />;
          case '02':
            return <CanteenGame />;
          case '03':
            return <MaterialLabGame />;
          case '04':
            return <OfficeGame />;
          case '05':
            return <DieselWorkshopGame />;
        }
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#D7CFC1] sm:py-6 sm:px-4 flex items-center justify-center">
      {/* Mobile-First 390x844 iPhone 13 Proportions Frame */}
      <div className="w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:max-h-[92dvh] bg-[#E4DDD1] flex flex-col overflow-hidden relative sm:rounded-[34px] sm:border-[6px] sm:border-[#302D28]/20 sm:shadow-2xl">
        {renderScreen()}
        {showBottomNav && <BottomNav />}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <QuestProvider>
      <AppRouter />
    </QuestProvider>
  );
}
