import { MissionConfig, MissionId } from '../types/mission';

export const HERO_SLIDES = [
  {
    id: 'hero-1',
    image: '/assets/aistudio/__-01_43c4c02d.jpg',
    caption: '柴電工廠與 S212 柴電機車檢修實景',
  },
  {
    id: 'hero-2',
    image: '/assets/aistudio/__-06_35489734.jpg',
    caption: '柴電工廠高挑鋼架與天車廠房全景',
  },
  {
    id: 'hero-3',
    image: '/assets/aistudio/__-02_d700bb46.jpg',
    caption: '員工澡堂圓形大浴池與半圓拱架',
  },
  {
    id: 'hero-4',
    image: '/assets/aistudio/__-05_138f7ac7.jpg',
    caption: '總辦公室復古木質辦公空間',
  },
];

export const MISSIONS: MissionConfig[] = [
  {
    id: '01',
    zoneName: '員工澡堂',
    englishName: 'STAFF BATHHOUSE',
    badgeName: '員工澡堂徽章',
    missionTitle: '終於下班了！鐵道人的洗沐日常',
    estimatedTime: '約 3 分鐘',
    photo: '/assets/aistudio/__-02_d700bb46.jpg',
    story:
      '經過一整天的火車修繕工作，身上沾滿了汗水與灰塵。對當年的鐵道工人而言，員工澡堂是下班後洗去疲憊、放鬆身心的場所。現在，跟著任務指引，一起體驗鐵道人的洗沐日常吧！',
    objectiveSummary:
      '換上拖鞋並領取復古號碼牌後，探索員工澡堂內的四大特色建築與設施，完成打卡即可解鎖專屬紀念徽章。',
    steps: [
      '模擬入口處脫鞋、換拖鞋與置物準備',
      '自由探索並打卡四處澡堂特色空間（浴池、蒸氣管線、拱窗、沖洗區）',
      '感受下班放鬆時刻，解鎖員工澡堂紀念印章',
    ],
    culturalNote:
      '臺北機廠員工澡堂建於 1935 年，中央設有圓形與長形浴池，利用機廠鍋爐產生的餘熱蒸氣加熱洗澡水，展現早期鐵道工業與職工福利並重的空間智慧。',
    mapPosition: { x: 12.4, y: 74.3 },
    qrLabel: 'NRM-ZONE-01-BATHHOUSE',
  },
  {
    id: '02',
    zoneName: '員工餐廳',
    englishName: 'STAFF CANTEEN',
    badgeName: '鐵道餐廳徽章',
    missionTitle: '鐵道食堂－今日加菜！',
    estimatedTime: '約 3 分鐘',
    photo: '/assets/aistudio/__-03_69094202.jpg',
    story:
      '午餐時間到了！忙碌了一個上午的鐵道工人紛紛來到員工餐廳，準備補充體力。今天你將扮演一名鐵道職工，依照自己的工作身分及任務線索，準備一份適合自己的午餐。',
    objectiveSummary:
      '抽取今日職工身分並解讀飲食線索，在倒數時間內將三樣對應菜色放入復古鐵製便當盒中。',
    steps: [
      '隨機領取職工身分卡（車輛修護工／內勤行政人員）',
      '閱讀專屬勞動與飲食線索，推理正確的午餐組合',
      '於 60 秒內將三道菜色放入復古便當盒並確認送出',
    ],
    culturalNote:
      '員工餐廳曾是機廠職工每日中午聚集交流的重要場所，也是臺灣鐵道便當與集體食堂文化的縮影，熱騰騰的飯菜支撐著第一線維修人員的體力。',
    mapPosition: { x: 18.6, y: 45.6 },
    qrLabel: 'NRM-ZONE-02-CANTEEN',
  },
  {
    id: '03',
    zoneName: '材料試驗所',
    englishName: 'Material Testing Institute',
    badgeName: '材料試驗所徽章',
    missionTitle: '時光調查局－消失的檢驗日誌！',
    estimatedTime: '約 3 分鐘',
    photo: '/assets/aistudio/__-04_f6633671.jpg',
    story:
      '一份記錄鐵道材料檢驗工作的日誌消失了！作為新加入的歷史調查員，你需要前往材料試驗所，透過歷史照片、建築線索與現場探索，找回散落的日誌內容，重新拼湊這座建築的歷史。',
    objectiveSummary:
      '比對今昔照片並收集場域線索，接著完成樓層歷史用途配對與變遷排序，復原失落的檢驗日誌。',
    steps: [
      '取得歷史調查員證件，比對歷史與現場照片收集線索',
      '完成物理試驗所與化學試驗所的樓層空間配對',
      '排列材料試驗所歷史沿革事件，找回完整檢驗日誌',
    ],
    culturalNote:
      '材料試驗所負責檢驗鐵道車輛與軌道所需鋼材、潤滑油及水質等材料品質，確保列車行駛安全，其紅磚與水平帶狀窗外觀亦見證了工業建築的演進。',
    mapPosition: { x: 33.1, y: 74.3 },
    qrLabel: 'NRM-ZONE-03-MATERIALLAB',
  },
  {
    id: '04',
    zoneName: '總辦公室',
    englishName: 'GENERAL OFFICE',
    badgeName: '總辦公室徽章',
    missionTitle: '鐵道人的行政日常：體驗一日鐵道辦公人員',
    estimatedTime: '約 3 分鐘',
    photo: '/assets/aistudio/__-05_138f7ac7.jpg',
    story:
      '今天你將成為一名鐵道辦公人員，體驗過去總辦公室的日常工作。從工作安排、行政管理到會議紀錄與帳目核對，每一項工作都是維持鐵道機廠正常運作的重要環節。準備好接受任務了嗎？',
    objectiveSummary:
      '從廠長、副廠長、會議承辦人或出納人員中選擇一項職務，完成該職位的專屬行政挑戰。',
    steps: [
      '進入總辦公室，查看今日待辦行政任務通知',
      '選擇一項職員證角色（廠長／副廠長／會議承辦人／出納人員）',
      '完成專屬行政任務並蓋下核可印章，解鎖徽章',
    ],
    culturalNote:
      '總辦公室是整個機廠的行政指揮中樞，負責人員調度、工務排程、會議決議與經費帳務，嚴謹的文書制度讓龐大的車輛修繕廠井然有序地運轉。',
    mapPosition: { x: 39.7, y: 51.6 },
    qrLabel: 'NRM-ZONE-04-OFFICE',
  },
  {
    id: '05',
    zoneName: '柴電工廠',
    englishName: 'DIESEL-ELECTRIC WORKSHOP',
    badgeName: '柴電工廠徽章',
    missionTitle: '鐵道動力大解密',
    estimatedTime: '約 3 分鐘',
    photo: '/assets/aistudio/__-06_35489734.jpg',
    story:
      '身為一名新加入的鐵道維修工程師，你接到了一項重要任務：找出柴油電力機車的關鍵動力零件，了解它們如何相互配合，並成功啟動一輛火車！',
    objectiveSummary:
      '掃描收集柴油引擎、發電機與牽引馬達三項關鍵組件，正確排列動力傳遞順序並啟動機車。',
    steps: [
      '掃描 QR Code 收集三大動力組件拼圖（0/3 至 3/3）',
      '將動力組件依正確順序排列連接至車輪',
      '按下啟動火車，觀察完整動力傳遞模擬動畫',
    ],
    culturalNote:
      '柴油電力機車結合柴油引擎的燃燒動能與電力傳動控制，透過發電機轉換電能再驅動牽引馬達帶動車輪，長年擔綱臺灣鐵路幹線的主力牽引任務。',
    mapPosition: { x: 62.9, y: 62.5 },
    qrLabel: 'NRM-ZONE-05-DIESEL',
  },
];

export const MISSION_MAP: Record<MissionId, MissionConfig> = MISSIONS.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<MissionId, MissionConfig>
);
