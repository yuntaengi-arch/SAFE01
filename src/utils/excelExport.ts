import * as XLSX from 'xlsx';
import { LostItem } from '../types';

export function exportAllItemsToExcel(items: LostItem[], fileName = '성남종합운동장_분실물_관리대장') {
  const data = items.map((item, idx) => ({
    '연번': idx + 1,
    '관리번호': item.manageNumber,
    '물품명': item.title,
    '카테고리': item.category,
    '습득구역': item.venueZone,
    '습득세부위치': item.specificLocation,
    '보관위치': item.storageLocation,
    '습득일자': item.foundDate,
    '습득시간': item.foundTime || '-',
    '현재상태': item.status,
    '등록자': item.registeredBy,
    '수령인정보': item.claimantName ? `${item.claimantName} (${item.claimantContact || ''})` : '-',
    '수령/이관일자': item.claimedAt ? item.claimedAt.split('T')[0] : (item.transferredToPoliceAt ? item.transferredToPoliceAt.split('T')[0] : '-'),
    '경찰서/이관처': item.policeOfficeName || '-',
    '상세설명': item.description,
    '조회수': item.views || 0,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  
  // Set column widths
  worksheet['!cols'] = [
    { wch: 6 },  // 연번
    { wch: 16 }, // 관리번호
    { wch: 30 }, // 물품명
    { wch: 12 }, // 카테고리
    { wch: 20 }, // 습득구역
    { wch: 30 }, // 세부위치
    { wch: 20 }, // 보관위치
    { wch: 12 }, // 습득일자
    { wch: 10 }, // 습득시간
    { wch: 12 }, // 상태
    { wch: 18 }, // 등록자
    { wch: 18 }, // 수령인정보
    { wch: 14 }, // 수령일자
    { wch: 24 }, // 이관처
    { wch: 40 }, // 상세설명
    { wch: 8 },  // 조회수
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, '분실물목록');
  
  const today = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `${fileName}_${today}.xlsx`);
}

export function exportPoliceTransferSheet(items: LostItem[], fileName = '성남종합운동장_경찰서이관_목록') {
  // Format matching LOST112 Police handover sheet standard
  const filtered = items.filter(item => item.status === '경찰서이관' || item.status === '보관중');
  const data = filtered.map((item, idx) => ({
    '이관순번': idx + 1,
    '시설관리번호': item.manageNumber,
    '습득물명': item.title,
    '유실물분류': item.category,
    '습득일시': `${item.foundDate} ${item.foundTime || ''}`,
    '습득장소': `${item.venueZone} - ${item.specificLocation}`,
    '물품특징/내용물': item.description,
    '성남도시개발공사 보관일수': `${Math.floor((new Date('2026-08-30').getTime() - new Date(item.foundDate).getTime()) / (1000*60*60*24))}일`,
    '인계기관': '성남도시개발공사 성남종합운동장',
    '인수관서': '성남중원경찰서 생활질서계',
    '비고': item.status === '경찰서이관' ? '이관완료' : '이관대상'
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  worksheet['!cols'] = [
    { wch: 8 }, { wch: 16 }, { wch: 28 }, { wch: 14 }, { wch: 18 }, 
    { wch: 32 }, { wch: 40 }, { wch: 24 }, { wch: 25 }, { wch: 22 }, { wch: 12 }
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, '경찰서인계명단');
  XLSX.writeFile(workbook, `${fileName}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
