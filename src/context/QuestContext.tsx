import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MISSIONS } from '../data/missions';
import {
  AppScreen,
  CompletedRecord,
  MissionGameState,
  MissionId,
  NavTab,
  OfficeRoleId,
  QuestStorageState,
  ScannerTarget,
} from '../types/mission';

const STORAGE_KEY = 'nrm_railway_discovery_quest_v1';

const DEFAULT_GAME_STATE: MissionGameState = {
  bathhouse: {
    stage: 1,
    prepDone: false,
    lockerNumber: null,
    checkedSpots: [],
  },
  canteen: {
    stage: 1,
    roleId: null,
  },
  materialLab: {
    stage: 1,
    collectedClues: [],
    floorSolved: false,
    timelineSolved: false,
  },
  office: {
    stage: 1,
    selectedRole: null,
    completedRoles: [],
  },
  diesel: {
    stage: 1,
    collectedParts: [],
    powerTrainSolved: false,
  },
};

const DEFAULT_STORAGE: QuestStorageState = {
  completedRecords: [],
  gameState: DEFAULT_GAME_STATE,
};

function loadInitialStorage(): QuestStorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORAGE;
    const parsed = JSON.parse(raw) as Partial<QuestStorageState>;
    return {
      completedRecords: Array.isArray(parsed.completedRecords)
        ? parsed.completedRecords
        : [],
      gameState: {
        bathhouse: {
          ...DEFAULT_GAME_STATE.bathhouse,
          ...(parsed.gameState?.bathhouse ?? {}),
        },
        canteen: {
          ...DEFAULT_GAME_STATE.canteen,
          ...(parsed.gameState?.canteen ?? {}),
        },
        materialLab: {
          ...DEFAULT_GAME_STATE.materialLab,
          ...(parsed.gameState?.materialLab ?? {}),
        },
        office: {
          ...DEFAULT_GAME_STATE.office,
          ...(parsed.gameState?.office ?? {}),
        },
        diesel: {
          ...DEFAULT_GAME_STATE.diesel,
          ...(parsed.gameState?.diesel ?? {}),
        },
      },
    };
  } catch {
    return DEFAULT_STORAGE;
  }
}

interface QuestContextValue {
  screen: AppScreen;
  activeTab: NavTab;
  selectedMissionId: MissionId;
  scannerTarget: ScannerTarget | null;
  justUnlockedMissionId: MissionId | null;
  isNewUnlock: boolean;
  completedRecords: CompletedRecord[];
  completedCount: number;
  recommendedNextMissionId: MissionId | null;
  gameState: MissionGameState;
  isMissionCompleted: (id: MissionId) => boolean;
  getCompletedAt: (id: MissionId) => string | null;
  navigateTab: (tab: NavTab) => void;
  openMissionIntro: (id: MissionId, from?: AppScreen) => void;
  openScannerForMission: (id: MissionId, returnScreen?: AppScreen) => void;
  openScannerForSubtask: (target: ScannerTarget) => void;
  onScanSuccess: () => void;
  goBackFromDetail: () => void;
  openMissionGame: (id: MissionId) => void;
  completeMission: (id: MissionId) => void;
  openGrandComplete: () => void;
  resetAllProgress: () => void;
  updateBathhouse: (
    updater: (prev: MissionGameState['bathhouse']) => MissionGameState['bathhouse']
  ) => void;
  updateCanteen: (
    updater: (prev: MissionGameState['canteen']) => MissionGameState['canteen']
  ) => void;
  updateMaterialLab: (
    updater: (prev: MissionGameState['materialLab']) => MissionGameState['materialLab']
  ) => void;
  updateOffice: (
    updater: (prev: MissionGameState['office']) => MissionGameState['office']
  ) => void;
  updateDiesel: (
    updater: (prev: MissionGameState['diesel']) => MissionGameState['diesel']
  ) => void;
  markOfficeRoleDone: (role: OfficeRoleId) => void;
}

const QuestContext = createContext<QuestContextValue | null>(null);

export const QuestProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storage, setStorage] = useState<QuestStorageState>(loadInitialStorage);
  const [screen, setScreen] = useState<AppScreen>('home');
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [lastMainTab, setLastMainTab] = useState<NavTab>('home');
  const [selectedMissionId, setSelectedMissionId] = useState<MissionId>('01');
  const [scannerTarget, setScannerTarget] = useState<ScannerTarget | null>(null);
  const [justUnlockedMissionId, setJustUnlockedMissionId] = useState<MissionId | null>(null);
  const [isNewUnlock, setIsNewUnlock] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storage));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [storage]);

  const completedIds = useMemo(
    () => new Set(storage.completedRecords.map((r) => r.missionId)),
    [storage.completedRecords]
  );

  const completedCount = completedIds.size;

  const recommendedNextMissionId = useMemo(() => {
    const next = MISSIONS.find((m) => !completedIds.has(m.id));
    return next ? next.id : null;
  }, [completedIds]);

  const isMissionCompleted = (id: MissionId) => completedIds.has(id);

  const getCompletedAt = (id: MissionId) => {
    const rec = storage.completedRecords.find((r) => r.missionId === id);
    return rec ? rec.completedAt : null;
  };

  const navigateTab = (tab: NavTab) => {
    setActiveTab(tab);
    setLastMainTab(tab);
    setScreen(tab);
  };

  const openMissionIntro = (id: MissionId, from?: AppScreen) => {
    if (from === 'home' || from === 'map' || from === 'badges') {
      setLastMainTab(from);
      setActiveTab(from);
    }
    setSelectedMissionId(id);
    setScreen('intro');
  };

  const openScannerForMission = (id: MissionId, returnScreen: AppScreen = 'intro') => {
    const mission = MISSIONS.find((m) => m.id === id)!;
    setSelectedMissionId(id);
    setScannerTarget({
      missionId: id,
      mode: 'mission',
      title: mission.zoneName,
      subtitle: `${mission.id} · ${mission.missionTitle}`,
      returnScreen,
    });
    setScreen('scanner');
  };

  const openScannerForSubtask = (target: ScannerTarget) => {
    setScannerTarget(target);
    setScreen('scanner');
  };

  const openMissionGame = (id: MissionId) => {
    setSelectedMissionId(id);
    setScreen('game');
  };

  const onScanSuccess = () => {
    if (!scannerTarget) return;
    if (scannerTarget.mode === 'mission') {
      setSelectedMissionId(scannerTarget.missionId);
      setScreen('game');
      setScannerTarget(null);
      return;
    }

    // Subtask QR scan inside Bathhouse ('01') or Diesel Workshop ('05')
    if (scannerTarget.missionId === '01' && scannerTarget.subtaskId) {
      const spotId = scannerTarget.subtaskId;
      setStorage((prev) => {
        const spots = prev.gameState.bathhouse.checkedSpots;
        if (spots.includes(spotId)) return prev;
        return {
          ...prev,
          gameState: {
            ...prev.gameState,
            bathhouse: {
              ...prev.gameState.bathhouse,
              checkedSpots: [...spots, spotId],
            },
          },
        };
      });
      setSelectedMissionId('01');
      setScreen('game');
      setScannerTarget(null);
      return;
    }

    if (scannerTarget.missionId === '05' && scannerTarget.subtaskId) {
      const partId = scannerTarget.subtaskId;
      setStorage((prev) => {
        const parts = prev.gameState.diesel.collectedParts;
        if (parts.includes(partId)) return prev;
        return {
          ...prev,
          gameState: {
            ...prev.gameState,
            diesel: {
              ...prev.gameState.diesel,
              collectedParts: [...parts, partId],
            },
          },
        };
      });
      setSelectedMissionId('05');
      setScreen('game');
      setScannerTarget(null);
    }
  };

  const goBackFromDetail = () => {
    if (screen === 'scanner' && scannerTarget) {
      const dest = scannerTarget.returnScreen;
      setScannerTarget(null);
      setScreen(dest);
      return;
    }
    if (screen === 'game') {
      setScreen('intro');
      return;
    }
    if (screen === 'intro' || screen === 'complete' || screen === 'grand-complete') {
      setActiveTab(lastMainTab);
      setScreen(lastMainTab);
    }
  };

  const completeMission = (id: MissionId) => {
    const alreadyDone = completedIds.has(id);
    setIsNewUnlock(!alreadyDone);
    setJustUnlockedMissionId(id);

    if (!alreadyDone) {
      setStorage((prev) => ({
        ...prev,
        completedRecords: [
          ...prev.completedRecords,
          { missionId: id, completedAt: new Date().toISOString() },
        ],
      }));
    }
    setScreen('complete');
  };

  const openGrandComplete = () => {
    setScreen('grand-complete');
  };

  const resetAllProgress = () => {
    setStorage(DEFAULT_STORAGE);
    setJustUnlockedMissionId(null);
    setIsNewUnlock(false);
    setScannerTarget(null);
    setActiveTab('home');
    setLastMainTab('home');
    setScreen('home');
  };

  const updateBathhouse = (
    updater: (prev: MissionGameState['bathhouse']) => MissionGameState['bathhouse']
  ) => {
    setStorage((prev) => ({
      ...prev,
      gameState: {
        ...prev.gameState,
        bathhouse: updater(prev.gameState.bathhouse),
      },
    }));
  };

  const updateCanteen = (
    updater: (prev: MissionGameState['canteen']) => MissionGameState['canteen']
  ) => {
    setStorage((prev) => ({
      ...prev,
      gameState: {
        ...prev.gameState,
        canteen: updater(prev.gameState.canteen),
      },
    }));
  };

  const updateMaterialLab = (
    updater: (prev: MissionGameState['materialLab']) => MissionGameState['materialLab']
  ) => {
    setStorage((prev) => ({
      ...prev,
      gameState: {
        ...prev.gameState,
        materialLab: updater(prev.gameState.materialLab),
      },
    }));
  };

  const updateOffice = (
    updater: (prev: MissionGameState['office']) => MissionGameState['office']
  ) => {
    setStorage((prev) => ({
      ...prev,
      gameState: {
        ...prev.gameState,
        office: updater(prev.gameState.office),
      },
    }));
  };

  const markOfficeRoleDone = (role: OfficeRoleId) => {
    setStorage((prev) => {
      const existing = prev.gameState.office.completedRoles;
      const nextRoles = existing.includes(role) ? existing : [...existing, role];
      return {
        ...prev,
        gameState: {
          ...prev.gameState,
          office: {
            ...prev.gameState.office,
            completedRoles: nextRoles,
          },
        },
      };
    });
  };

  const updateDiesel = (
    updater: (prev: MissionGameState['diesel']) => MissionGameState['diesel']
  ) => {
    setStorage((prev) => ({
      ...prev,
      gameState: {
        ...prev.gameState,
        diesel: updater(prev.gameState.diesel),
      },
    }));
  };

  return (
    <QuestContext.Provider
      value={{
        screen,
        activeTab,
        selectedMissionId,
        scannerTarget,
        justUnlockedMissionId,
        isNewUnlock,
        completedRecords: storage.completedRecords,
        completedCount,
        recommendedNextMissionId,
        gameState: storage.gameState,
        isMissionCompleted,
        getCompletedAt,
        navigateTab,
        openMissionIntro,
        openScannerForMission,
        openScannerForSubtask,
        onScanSuccess,
        goBackFromDetail,
        openMissionGame,
        completeMission,
        openGrandComplete,
        resetAllProgress,
        updateBathhouse,
        updateCanteen,
        updateMaterialLab,
        updateOffice,
        updateDiesel,
        markOfficeRoleDone,
      }}
    >
      {children}
    </QuestContext.Provider>
  );
};

export function useQuest(): QuestContextValue {
  const ctx = useContext(QuestContext);
  if (!ctx) throw new Error('useQuest must be used inside QuestProvider');
  return ctx;
}
