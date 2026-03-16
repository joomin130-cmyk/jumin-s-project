// --- Mock Data ---
export const INITIAL_TASKS = [
  { id: 'ORD-001', clinic: '서울바른치과', patient: '김철수', workType: 'Zirconia Crown', status: '요청됨', technician: null as string | null, dueDate: '2026-03-12', createdAt: '2026-03-09' },
  { id: 'ORD-002', clinic: '미소지음치과', patient: '이영희', workType: 'Gold Inlay', status: '작업중', technician: '박기공', dueDate: '2026-03-11', createdAt: '2026-03-08' },
  { id: 'ORD-003', clinic: '연세치과', patient: '박지민', workType: 'Full Denture', status: '검수중', technician: '최기공', dueDate: '2026-03-10', createdAt: '2026-03-07' },
  { id: 'ORD-004', clinic: '강남플란트', patient: '최성호', workType: 'Custom Abutment', status: '작업중', technician: '김토스', dueDate: '2026-03-13', createdAt: '2026-03-09' },
  { id: 'ORD-005', clinic: '밝은미소치과', patient: '정우성', workType: 'Bridge', status: '요청됨', technician: null, dueDate: '2026-03-14', createdAt: '2026-03-10' },
  { id: 'ORD-006', clinic: '하늘치과', patient: '이지은', workType: 'Pfm Crown', status: '완료', technician: '박기공', dueDate: '2026-03-08', createdAt: '2026-03-05' },
  { id: 'ORD-007', clinic: '서울바른치과', patient: '강호동', workType: 'Zirconia Crown', status: '요청됨', technician: null, dueDate: '2026-03-12', createdAt: '2026-03-09' },
];

// 상태 → Badge color 매핑
export const STATUS_BADGE_COLOR: Record<string, 'blue' | 'teal' | 'green' | 'red' | 'yellow' | 'elephant'> = {
  '요청됨': 'yellow',
  '작업중': 'blue',
  '검수중': 'teal',
  '완료': 'green',
};

// 상태 → 아이콘 컬러용 (캘린더/카드 아이콘 배경)
export const STATUS_BG: Record<string, string> = {
  '요청됨': '#fff7e6',
  '작업중': '#e8f0fe',
  '검수중': '#f0fdfb',
  '완료': '#e6f9f0',
};

export const STATUS_TEXT: Record<string, string> = {
  '요청됨': '#b45309',
  '작업중': '#1d4ed8',
  '검수중': '#0d9488',
  '완료': '#16a34a',
};
