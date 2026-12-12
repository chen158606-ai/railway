export type MissionId = '01' | '02' | '03' | '04' | '05';

export type AppScreen =
  | 'home'
  | 'map'
  | 'badges'
  | 'intro'
  | 'scanner'
  | 'game'
  | 'complete'
  | 'grand-complete';

export type NavTab = 'home' | 'map' | 'badges';

export interface MapPosition {
  /** Percentage X (0-100) on the SVG campus coordinate canvas */
  x: number;
  /** Percentage Y (0-100) on the SVG campus coordinate canvas */
  y: number;
}

export interface MissionConfig {
  id: MissionId;
  zoneName: string;
  englishName: string;
  badgeName: string;
  missionTitle: string;
  estimatedTime: string;
  photo: string;
  story: string;
  objectiveSummary: string;
  steps: string[];
  culturalNote: string;
  mapPosition: MapPosition;
  qrLabel: string;
}

export interface CompletedRecord {
  missionId: MissionId;
  completedAt: string; // ISO string
}

export interface BathhouseProgress {
  stage: 1 | 2 | 3 | 4;
  prepDone: boolean;
  lockerNumber: number | null;
  checkedSpots: string[];
}

export interface CanteenProgress {
  stage: 1 | 2 | 3 | 4;
  roleId: 'repair' | 'admin' | null;
}

export interface MaterialLabProgress {
  stage: 1 | 2 | 3 | 4;
  collectedClues: string[];
  floorSolved: boolean;
  timelineSolved: boolean;
}

export type OfficeRoleId = 'director' | 'deputy' | 'secretary' | 'cashier';

export interface OfficeProgress {
  stage: 1 | 2 | 3 | 4;
  selectedRole: OfficeRoleId | null;
  completedRoles: OfficeRoleId[];
}

export interface DieselProgress {
  stage: 1 | 2 | 3 | 4;
  collectedParts: string[];
  powerTrainSolved: boolean;
}

export interface MissionGameState {
  bathhouse: BathhouseProgress;
  canteen: CanteenProgress;
  materialLab: MaterialLabProgress;
  office: OfficeProgress;
  diesel: DieselProgress;
}

export interface QuestStorageState {
  completedRecords: CompletedRecord[];
  gameState: MissionGameState;
}

export interface ScannerTarget {
  missionId: MissionId;
  mode: 'mission' | 'subtask';
  subtaskId?: string;
  title: string;
  subtitle: string;
  returnScreen: AppScreen;
}
