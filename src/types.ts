export type ItemCategory = 
  | '전자기기' 
  | '지갑' 
  | '가방' 
  | '의류' 
  | '귀금속/시계' 
  | '스포츠용품' 
  | '카드/신분증' 
  | '기타';

export type VenueZone = 
  | '주경기장 (트랙/관중석)' 
  | '실내체육관' 
  | '보조구장 (풋살/축구)' 
  | '수영장 / 체육회관' 
  | '인라인스케이트장' 
  | '야외 테니스장' 
  | '씨름장 / 족구장' 
  | '지상/지하 주차장' 
  | '종합안내센터 / 매표소' 
  | '기타 부대시설';

export type ItemStatus = 
  | '보관중' 
  | '수령완료' 
  | '경찰서이관' 
  | '폐기';

export interface LostItem {
  id: string;
  manageNumber: string; // e.g. SN-2026-0801
  title: string;
  category: ItemCategory;
  venueZone: VenueZone;
  specificLocation: string; // e.g. 주경기장 W구역 14열 22번 좌석
  storageLocation: string; // e.g. 종합안내센터 보관함 A-03
  foundDate: string; // YYYY-MM-DD
  foundTime?: string; // HH:mm
  description: string;
  imageUrl: string;
  hasMaskedImage: boolean;
  status: ItemStatus;
  registeredAt: string; // ISO string
  registeredBy: string; // e.g. 시설안내팀 김성남
  
  // Claim or transfer info
  claimantName?: string;
  claimantContact?: string;
  claimedAt?: string;
  claimNote?: string;
  
  transferredToPoliceAt?: string;
  policeOfficeName?: string; // e.g. 성남중원경찰서 생활질서계
  
  views: number;
}

export interface FilterState {
  searchQuery: string;
  category: ItemCategory | '전체';
  venueZone: VenueZone | '전체';
  status: ItemStatus | '전체';
  dateRange: 'all' | 'today' | '7days' | '30days' | 'custom';
  startDate: string;
  endDate: string;
  sortBy: 'latest' | 'oldest' | 'views';
}

export interface ClaimGuideInfo {
  centerName: string;
  location: string;
  operatingHours: string;
  contactNumber: string;
  lunchBreak: string;
  requiredDocuments: string[];
  proxyRequirements: string[];
  notice: string[];
}
