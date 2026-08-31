import React from 'react';
import { LostItem, FilterState, ItemCategory, VenueZone } from '../../types';
import { 
  Building2, Phone, TrendingUp, Sparkles, MapPin, 
  FileCheck2, ShieldCheck, PlusCircle, ArrowRight, Clock,
  Search, ShieldAlert, CheckCircle2, Navigation
} from 'lucide-react';

interface BentoDashboardHeroProps {
  items: LostItem[];
  filter: FilterState;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
  onSelectItem: (item: LostItem) => void;
  onOpenMap: (zone?: string) => void;
  onOpenStats: () => void;
  onOpenRegister: () => void;
  isAdmin: boolean;
  isLargeFont?: boolean;
}

export const BentoDashboardHero: React.FC<BentoDashboardHeroProps> = ({
  items,
  filter,
  onFilterChange,
  onSelectItem,
  onOpenMap,
  onOpenStats,
  onOpenRegister,
  isAdmin,
  isLargeFont = false,
}) => {
  // Compute Key Stats
  const totalCount = items.length;
  const claimedCount = items.filter(i => i.status === '수령완료').length;
  const storedCount = items.filter(i => i.status === '보관중').length;
  const returnRate = totalCount > 0 ? Math.round((claimedCount / totalCount) * 100) : 74;

  // Recent 4 items
  const recentItems = items.slice(0, 4);

  // Helper for category emoji
  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case '지갑': return '💳';
      case '전자기기': return '🎧';
      case '의류': return '🧢';
      case '가방': return '🎒';
      case '카드/신분증': return '🪪';
      case '스포츠용품': return '🏸';
      case '귀금속/시계': return '⌚';
      default: return '📦';
    }
  };

  return (
    <div id="bento-grid-dashboard" className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 animate-fade-in">
      {/* ========================================================
          BENTO CARD 1 (Top Left, 8 Cols): Fast Filter & Quick Search Bento Box
          ======================================================== */}
      <div className="lg:col-span-8 bg-white rounded-[2rem] p-6 md:p-7 border border-slate-200/90 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`${isLargeFont ? 'text-2xl' : 'text-xl'} font-extrabold text-slate-900 flex items-center gap-2.5 tracking-tight`}>
              <span className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-black">
                🔍
              </span>
              빠른 분실물 맞춤 검색
            </h2>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              총 {totalCount}건 보관·인계 데이터베이스
            </span>
          </div>

          {/* 3 Grid Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Period Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase font-bold text-slate-500 ml-1">
                기간 설정
              </label>
              <select
                value={filter.dateRange}
                onChange={(e) => onFilterChange({ dateRange: e.target.value as FilterState['dateRange'] })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 p-3.5 focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none"
              >
                <option value="all">전체 보관 기간</option>
                <option value="today">오늘 습득</option>
                <option value="7days">최근 1주일 (골든타임)</option>
                <option value="30days">최근 1개월</option>
              </select>
            </div>

            {/* Location Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase font-bold text-slate-500 ml-1">
                습득 장소 구역
              </label>
              <select
                value={filter.venueZone}
                onChange={(e) => onFilterChange({ venueZone: e.target.value as VenueZone | '전체' })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 p-3.5 focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none"
              >
                <option value="전체">전체 구역 (주경기장 외)</option>
                <option value="주경기장 (트랙/관중석)">주경기장 (트랙/관중석)</option>
                <option value="실내체육관">실내체육관</option>
                <option value="수영장 / 체육회관">수영장 / 체육회관</option>
                <option value="보조구장 (풋살/축구)">보조구장 (풋살/축구)</option>
                <option value="야외 테니스장">야외 테니스장</option>
                <option value="인라인스케이트장">인라인스케이트장</option>
                <option value="종합안내센터 / 매표소">종합안내센터 / 매표소</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="space-y-1.5">
              <label className="text-[11px] uppercase font-bold text-slate-500 ml-1">
                품목 카테고리
              </label>
              <select
                value={filter.category}
                onChange={(e) => onFilterChange({ category: e.target.value as ItemCategory | '전체' })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 p-3.5 focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none"
              >
                <option value="전체">모든 품목</option>
                <option value="전자기기">전자기기 (폰, 이어폰)</option>
                <option value="지갑">지갑</option>
                <option value="가방">가방</option>
                <option value="의류">의류/모자</option>
                <option value="귀금속/시계">귀금속/시계</option>
                <option value="스포츠용품">스포츠용품</option>
                <option value="카드/신분증">카드/신분증</option>
              </select>
            </div>
          </div>
        </div>

        {/* Search Input Bar + Button */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filter.searchQuery}
              onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
              placeholder="물품명, 브랜드, 색상 검색 (예: 프라다 지갑, 버즈, 에어팟, 나이키)"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-600 outline-none transition-all"
            />
          </div>
          <button
            onClick={() => {
              const element = document.getElementById('lost-items-section');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-2xl transition-all shadow-xs flex items-center justify-center gap-1.5"
          >
            <span>검색 결과 보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ========================================================
          BENTO CARD 2 (Top Right, 4 Cols): Return Success Rate KPI Box
          ======================================================== */}
      <div 
        onClick={onOpenStats}
        className="lg:col-span-4 bg-blue-50/90 rounded-[2rem] p-6 md:p-7 border border-blue-100 shadow-xs flex flex-col justify-between hover:shadow-md transition-all cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">이달의 매칭 통계</span>
            <h2 className="text-lg font-black text-blue-950 mt-0.5">반환 성공률</h2>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2.5">
            <span className="text-5xl font-black text-blue-600 tracking-tight">{returnRate}%</span>
            <span className="text-sm font-bold text-emerald-600 flex items-center">
              ↑ 14.8%p
            </span>
          </div>
          <p className="text-xs text-blue-800/80 font-medium mt-1">
            총 {totalCount}건 중 {claimedCount}건 수령 완료
          </p>
        </div>

        <div className="space-y-2">
          <div className="h-2.5 bg-blue-200/80 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 rounded-full transition-all duration-700" 
              style={{ width: `${returnRate}%` }} 
            />
          </div>
          <div className="flex justify-between items-center text-[11px] text-blue-700 font-bold">
            <span>평균 수령 1.8일 소요</span>
            <span className="group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
              통계 대시보드 →
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================
          BENTO CARD 3 (Middle Right, 4 Cols / Spans down): Recent Found Items Live Feed
          ======================================================== */}
      <div className="lg:col-span-4 lg:row-span-2 bg-white rounded-[2rem] p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between hover:shadow-md transition-all">
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <span>최근 습득 목록</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </h2>
            <span className="text-[11px] text-slate-400 font-medium">실시간 갱신</span>
          </div>

          <div className="space-y-3.5">
            {recentItems.map((item) => {
              const emoji = getCategoryEmoji(item.category);
              const statusColor = 
                item.status === '보관중'
                  ? 'bg-amber-100 text-amber-800'
                  : item.status === '수령완료'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600';

              return (
                <div
                  key={item.id}
                  onClick={() => onSelectItem(item)}
                  className="flex gap-3.5 items-center p-2 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-200 group"
                >
                  <div className="w-13 h-13 rounded-2xl bg-slate-100 border border-slate-200 flex-shrink-0 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform overflow-hidden relative">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // fallback to emoji
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <span className="absolute text-xl opacity-0 group-hover:opacity-100">{emoji}</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-xs text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {item.venueZone.split(' ')[0]} | {item.foundDate}
                    </p>
                    <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] font-extrabold rounded-md ${statusColor}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => {
            const element = document.getElementById('lost-items-section');
            element?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-4 pt-3 border-t border-slate-100 text-center text-xs font-extrabold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-1 group"
        >
          <span>전체 분실물 목록 보기</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* ========================================================
          BENTO CARD 4 (Middle Left, 8 Cols): Dark Hero Claim Guideline Announcement Box
          ======================================================== */}
      <div className="lg:col-span-8 bg-slate-900 rounded-[2rem] p-7 md:p-8 text-white relative overflow-hidden border border-slate-800 shadow-md flex flex-col justify-between">
        {/* Glow circles */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-600 rounded-full opacity-20 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-60 h-60 bg-indigo-500 rounded-full opacity-15 blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div>
            <span className="bg-blue-600 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase text-white shadow-xs">
              OFFICIAL ANNOUNCEMENT
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mt-3.5 leading-tight tracking-tight text-white">
              내 물건이 목록에 있나요?<br />
              <span className="text-blue-400">본인 확인 후</span> 바로 찾아가세요.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="bg-white/5 backdrop-blur-xs p-4 rounded-2xl border border-white/10">
              <p className="text-blue-300 text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5" /> 필수 지참 준비물
              </p>
              <ul className="text-xs space-y-1 font-medium text-slate-200">
                <li>• 신분증 원본 (주민등록증, 운전면허증 등)</li>
                <li>• 본인 소유 증명 (사진, 잠금해제, 결제내역)</li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-xs p-4 rounded-2xl border border-white/10">
              <p className="text-amber-300 text-xs font-extrabold mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> 방문 수령 장소
              </p>
              <p className="text-xs font-medium text-slate-200 leading-relaxed">
                주경기장 서문 1층 통합안내센터<br />
                <span className="text-slate-400">(운영시간: 평일 09:00 - 18:00 / 주말 17:00)</span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            * 14일 경과 시 성남중원경찰서(LOST112)로 자동 이관됩니다.
          </span>
          <button
            onClick={() => onOpenMap('종합안내센터 / 매표소')}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
          >
            <Navigation className="w-3.5 h-3.5" />
            수령처 지도 보기
          </button>
        </div>
      </div>

      {/* ========================================================
          BENTO CARD 5 (Bottom Left, 4 Cols): Desk Contact Bento Box
          ======================================================== */}
      <div className="lg:col-span-4 bg-white rounded-[2rem] p-6 border border-slate-200/90 shadow-xs flex flex-col justify-center items-center text-center hover:shadow-md transition-all">
        <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mb-2.5 text-xl font-bold">
          📞
        </div>
        <h3 className="font-extrabold text-sm text-slate-800">안내데스크 유선 문의</h3>
        <a 
          href="tel:031-754-3100" 
          className="text-2xl sm:text-3xl font-black text-slate-900 hover:text-blue-600 transition-colors mt-1 tracking-tight"
        >
          031-754-3100
        </a>
        <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">
          Seongnam Sports Complex Desk
        </p>
      </div>

      {/* ========================================================
          BENTO CARD 6 (Bottom Right, 4 Cols): Staff Quick Register Action Bento Box
          ======================================================== */}
      <div 
        onClick={onOpenRegister}
        className="lg:col-span-4 bg-emerald-600 hover:bg-emerald-700 rounded-[2rem] p-6 text-white flex flex-col justify-between cursor-pointer group shadow-xs transition-all hover:scale-[1.01]"
      >
        <div className="flex justify-between items-start">
          <div>
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-emerald-100 text-[10px] font-bold uppercase tracking-wider">
              Staff & Desk
            </span>
            <h3 className="text-2xl font-black text-white mt-1">현장 등록</h3>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors text-white">
            <PlusCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm font-bold leading-snug text-emerald-50">
            스마트폰 카메라로<br />
            현장 습득물 즉시 등록하기
          </p>
          <div className="text-[11px] text-emerald-200 mt-1 flex items-center gap-1 font-semibold">
            <span>모바일 사진 및 블러 마스킹 지원</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </div>
  );
};
