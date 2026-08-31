import React, { useState } from 'react';
import { LostItem } from '../../types';
import { OFFICIAL_CLAIM_GUIDE } from '../../data/mockData';
import { 
  X, MapPin, Calendar, Clock, Tag, Box, ShieldCheck, 
  Phone, Building2, Eye, Share2, ZoomIn, AlertTriangle, FileText, CheckCircle2, ArrowRight
} from 'lucide-react';

interface ItemDetailModalProps {
  item: LostItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenMap: (zone: string) => void;
  onOpenStatusManager?: (item: LostItem) => void;
  isAdmin?: boolean;
  isLargeFont?: boolean;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  isOpen,
  onClose,
  onOpenMap,
  onOpenStatusManager,
  isAdmin = false,
  isLargeFont = false,
}) => {
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !item) return null;

  const getStatusBadge = (status: LostItem['status']) => {
    switch (status) {
      case '보관중':
        return <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>보관 중 (수령 가능)</span>;
      case '수령완료':
        return <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" />수령 완료 (인계됨)</span>;
      case '경찰서이관':
        return <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-bold text-xs">경찰서(LOST112) 이관</span>;
      case '폐기':
        return <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-700 font-bold text-xs">기한만료 폐기</span>;
    }
  };

  const handleCopyManageNum = () => {
    navigator.clipboard.writeText(`[성남종합운동장 분실물] ${item.title} (관리번호: ${item.manageNumber})`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="item-detail-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-slate-200 my-auto animate-scale-up">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 md:px-8 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold px-3 py-1.5 bg-slate-800 text-blue-400 rounded-xl border border-slate-700 shadow-xs">
              {item.manageNumber}
            </span>
            <div className="flex items-center gap-2">
              {getStatusBadge(item.status)}
              <span className="text-xs text-slate-400 font-medium">조회 {item.views || 0}회</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyManageNum}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1.5 transition-colors font-medium"
              title="관리번호 복사"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copied ? '복사됨!' : '공유'}
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body Scroll */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          {/* Main Title & Category Header */}
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 mb-1.5">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-bold border border-blue-100">{item.category}</span>
              <span>•</span>
              <span className="text-slate-500 font-semibold">{item.venueZone}</span>
            </div>
            <h1 className={`${isLargeFont ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'} font-black text-slate-900 leading-tight tracking-tight`}>
              {item.title}
            </h1>
          </div>

          {/* 2-Column Layout: Photo & Key Details Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left: Image with Zoom & Sensitive Info notice */}
            <div className="md:col-span-5 flex flex-col space-y-2.5">
              <div className="relative group bg-slate-100 rounded-[2rem] overflow-hidden border border-slate-200 aspect-square flex items-center justify-center shadow-xs">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                  onClick={() => setIsImageZoomed(true)}
                />
                <button
                  onClick={() => setIsImageZoomed(true)}
                  className="absolute bottom-3 right-3 px-3.5 py-2 bg-slate-900/80 hover:bg-slate-900 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 backdrop-blur-xs transition-all shadow-md"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  사진 확대
                </button>

                {item.hasMaskedImage && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-amber-500 text-white rounded-full text-[11px] font-black flex items-center gap-1 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    개인정보 마스킹 처리됨
                  </div>
                )}
              </div>
              {item.hasMaskedImage && (
                <p className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  신분증, 카드번호, 연락처 등은 개인정보 보호를 위해 마스킹 처리되었습니다.
                </p>
              )}
            </div>

            {/* Right: Key Details Bento Box */}
            <div className="md:col-span-7 space-y-4">
              <div className="bg-slate-50 rounded-[2rem] p-5 md:p-6 border border-slate-200 space-y-3.5 shadow-xs">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">습득 및 보관 세부 정보</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
                    <div className="text-slate-400 font-semibold flex items-center gap-1 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" /> 습득 일시
                    </div>
                    <div className="font-black text-slate-900 text-sm">
                      {item.foundDate} {item.foundTime ? `(${item.foundTime})` : ''}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-2xs">
                    <div className="text-slate-400 font-semibold flex items-center gap-1 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" /> 습득 구역
                    </div>
                    <div className="font-black text-slate-900 text-sm truncate">
                      {item.venueZone}
                    </div>
                  </div>
                </div>

                {/* Specific Location */}
                <div className="p-3.5 bg-white rounded-2xl border border-slate-200 text-xs shadow-2xs">
                  <div className="text-slate-400 font-semibold flex items-center gap-1 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-500" /> 상세 습득 위치
                  </div>
                  <div className="font-black text-slate-900 text-sm">
                    {item.specificLocation}
                  </div>
                </div>

                {/* Storage Location */}
                <div className="p-3.5 bg-white rounded-2xl border border-slate-200 text-xs shadow-2xs">
                  <div className="text-slate-400 font-semibold flex items-center gap-1 mb-1">
                    <Box className="w-3.5 h-3.5 text-indigo-600" /> 현장 보관함 번호
                  </div>
                  <div className="font-black text-slate-900 text-sm text-indigo-700">
                    {item.storageLocation}
                  </div>
                </div>

                {/* Description */}
                <div className="p-3.5 bg-white rounded-2xl border border-slate-200 text-xs space-y-1 shadow-2xs">
                  <div className="text-slate-400 font-semibold flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-slate-500" /> 물품 특징 및 상세설명
                  </div>
                  <p className="text-slate-700 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Transfer or Claimed Log if any */}
                {item.status === '수령완료' && item.claimedAt && (
                  <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-1">
                    <div className="text-emerald-800 font-black flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 수령 완료 이력
                    </div>
                    <p className="text-emerald-700 font-medium">
                      • 수령인: {item.claimantName} ({item.claimantContact}) | 일시: {item.claimedAt.split('T')[0]}
                    </p>
                    {item.claimNote && <p className="text-emerald-600">• 확인내용: {item.claimNote}</p>}
                  </div>
                )}

                {item.status === '경찰서이관' && item.policeOfficeName && (
                  <div className="p-3.5 bg-purple-50 rounded-2xl border border-purple-200 text-xs space-y-1">
                    <div className="text-purple-800 font-black flex items-center gap-1">
                      <Building2 className="w-4 h-4 text-purple-600" /> 경찰서 인계 이력
                    </div>
                    <p className="text-purple-700 font-medium">• {item.policeOfficeName}</p>
                    <p className="text-[11px] text-purple-600">
                      경찰청 유실물 통합포털(LOST112) 또는 관할 경찰서 생활질서계로 문의하세요.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* FIXED MANDATORY RECEIPT GUIDE (PRD REQUIREMENT) - Bento Container */}
          <div className="bg-slate-900 text-white rounded-[2rem] p-6 md:p-7 border border-slate-800 space-y-4 shadow-md">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="font-black text-sm md:text-base text-white tracking-tight">
                  본인 물품 수령 방법 및 방문 안내 (필수 확인)
                </h3>
              </div>
              <span className="text-[11px] px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full font-bold border border-blue-500/30">
                안내데스크 지침
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1 bg-white/5 p-4 rounded-2xl border border-white/10">
                <span className="text-amber-300 font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> 방문 수령 장소
                </span>
                <p className="text-slate-200 font-semibold">{OFFICIAL_CLAIM_GUIDE.location}</p>
              </div>

              <div className="space-y-1 bg-white/5 p-4 rounded-2xl border border-white/10">
                <span className="text-blue-300 font-bold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 운영 시간
                </span>
                <p className="text-slate-200 font-semibold">{OFFICIAL_CLAIM_GUIDE.operatingHours}</p>
              </div>

              <div className="space-y-1 bg-white/5 p-4 rounded-2xl border border-white/10">
                <span className="text-emerald-300 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 필수 지참 서류
                </span>
                <p className="text-slate-200 font-semibold">본인 신분증 원본 (신분증 없이는 반환 불가)</p>
              </div>
            </div>

            <div className="pt-2 text-xs text-slate-300 leading-relaxed border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p>
                * 방문 전 <strong>031-754-3100</strong>으로 관리번호(<strong>{item.manageNumber}</strong>)를 말씀해 주시면 빠른 본인 확인이 가능합니다.
              </p>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onOpenMap(item.venueZone)}
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-blue-200 rounded-2xl font-bold text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-300" /> 수령처 지도
                </button>
                <a
                  href="tel:031-754-3100"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-xs flex items-center gap-1.5 shadow-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" /> 전화 문의
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Admin Action (if admin mode) or Close */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 md:px-8 py-4 flex items-center justify-between">
          <div>
            {isAdmin && (
              <button
                onClick={() => onOpenStatusManager && onOpenStatusManager(item)}
                className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
              >
                상태 변경 / 수령 처리
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-xs shadow-xs transition-all"
          >
            닫기
          </button>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {isImageZoomed && (
        <div 
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsImageZoomed(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] flex flex-col items-center">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-slate-700"
            />
            <div className="mt-3 text-white text-xs bg-slate-900/80 px-4 py-2 rounded-full flex items-center gap-2">
              <span>{item.title} ({item.manageNumber})</span>
              <span>•</span>
              <span>아무 곳이나 클릭하면 닫힙니다.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
