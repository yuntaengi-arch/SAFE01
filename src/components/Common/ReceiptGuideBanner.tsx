import React, { useState } from 'react';
import { Building2, Clock, FileCheck2, Phone, MapPin, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { OFFICIAL_CLAIM_GUIDE } from '../../data/mockData';

interface ReceiptGuideBannerProps {
  onOpenMap: () => void;
  isLargeFont?: boolean;
}

export const ReceiptGuideBanner: React.FC<ReceiptGuideBannerProps> = ({
  onOpenMap,
  isLargeFont,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div id="official-receipt-guide-banner" className="bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 md:p-7 shadow-xl border border-blue-800/40 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="relative z-10">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-start space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 text-blue-300 shadow-inner">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-semibold tracking-wide">
                  성남도시개발공사
                </span>
                <span className="text-xs text-slate-400 font-medium">안내데스크 공식 통합 수령 지침</span>
              </div>
              <h2 className={`${isLargeFont ? 'text-2xl' : 'text-xl'} font-extrabold text-white mt-1 tracking-tight`}>
                분실물 수령 안내 및 본인 확인 절차
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2.5 self-start md:self-auto">
            <button
              onClick={onOpenMap}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-blue-100 flex items-center gap-1.5 transition-all hover:scale-105"
            >
              <MapPin className="w-4 h-4 text-amber-300" />
              수령처 위치도 보기
            </button>
            <a
              href="tel:031-754-3100"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white flex items-center gap-1.5 shadow-lg shadow-blue-900/40 transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              031-754-3100
            </a>
          </div>
        </div>

        {/* 3 Core Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          {/* Card 1: Visit Location */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:border-blue-400/40 transition-colors">
            <div className="flex items-center space-x-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">1. 방문 수령 장소</span>
            </div>
            <p className={`${isLargeFont ? 'text-base' : 'text-sm'} font-bold text-white leading-snug`}>
              주경기장 서문 1층 통합안내센터
            </p>
            <p className="text-xs text-slate-300 mt-1">
              (경기도 성남시 중원구 둔촌대로 69, 서문 주차장 방면)
            </p>
          </div>

          {/* Card 2: Operating Hours */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:border-blue-400/40 transition-colors">
            <div className="flex items-center space-x-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center font-bold">
                <Clock className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">2. 운영 및 보관 시간</span>
            </div>
            <p className={`${isLargeFont ? 'text-base' : 'text-sm'} font-bold text-white leading-snug`}>
              평일 09:00 ~ 18:00
            </p>
            <p className="text-xs text-slate-300 mt-1">
              토·일·공휴일 09:00 ~ 17:00 (점심시간 12:00~13:00)
            </p>
          </div>

          {/* Card 3: Required ID */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:border-blue-400/40 transition-colors">
            <div className="flex items-center space-x-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">3. 필수 지참 준비물</span>
            </div>
            <p className={`${isLargeFont ? 'text-base' : 'text-sm'} font-bold text-white leading-snug`}>
              본인 신분증 원본 필참
            </p>
            <p className="text-xs text-slate-300 mt-1">
              (주민등록증, 운전면허증, 모바일 신분증 등)
            </p>
          </div>
        </div>

        {/* Collapsible Detailed Requirements Section */}
        <div className="mt-4 pt-3 border-t border-white/10">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between text-xs text-blue-200 hover:text-white font-semibold py-1 transition-colors group"
          >
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              물품별 본인 확인 기준 및 대리인 수령 방법 {isExpanded ? '접기' : '상세히 보기'}
            </span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />}
          </button>

          {isExpanded && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-black/25 p-4 rounded-2xl border border-white/5 animate-fade-in">
              <div>
                <h4 className="font-bold text-amber-300 mb-2 flex items-center gap-1">
                  • 품목별 본인 소유 확인 절차
                </h4>
                <ul className="space-y-1.5 text-slate-300">
                  {OFFICIAL_CLAIM_GUIDE.requiredDocuments.map((doc, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-blue-300 mb-2 flex items-center gap-1">
                  • 대리인 수령 시 제출 서류 & 유의사항
                </h4>
                <ul className="space-y-1.5 text-slate-300">
                  {OFFICIAL_CLAIM_GUIDE.proxyRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-blue-400 font-bold">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                  <li className="pt-1 text-slate-400 text-[11px] leading-relaxed">
                    * 습득 후 7~14일 미수령 물품은 유실물법 제1조 및 경찰청 지침에 따라 성남중원경찰서(LOST112)로 정식 인계됩니다.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
