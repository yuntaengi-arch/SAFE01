import React from 'react';
import { 
  Building2, Search, BarChart3, PlusCircle, ShieldAlert, 
  User, ShieldCheck, MapPin, Type, Bell, RefreshCw
} from 'lucide-react';

interface NavbarProps {
  currentTab: 'search' | 'stats' | 'guide';
  onTabChange: (tab: 'search' | 'stats' | 'guide') => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
  isLargeFont: boolean;
  onToggleLargeFont: () => void;
  onOpenRegisterModal: () => void;
  onOpenLongTermAlerts: () => void;
  onOpenVenueMap: () => void;
  longTermCount: number;
  todayCount?: number;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onTabChange,
  isAdmin,
  onToggleAdmin,
  isLargeFont,
  onToggleLargeFont,
  onOpenRegisterModal,
  onOpenLongTermAlerts,
  onOpenVenueMap,
  longTermCount,
  todayCount = 12,
  onResetData,
}) => {
  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs text-slate-900 transition-colors">
      {/* Top micro bar for organization name & accessibility */}
      <div className="bg-slate-900 px-4 md:px-8 py-1.5 text-[11px] border-b border-slate-800 flex items-center justify-between text-slate-300">
        <div className="flex items-center space-x-2.5">
          <span className="px-2 py-0.5 rounded-md bg-blue-950 text-blue-300 border border-blue-800/60 font-bold text-[10px]">
            SDC
          </span>
          <span className="font-bold text-slate-100">성남도시개발공사 체육시설관리처</span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:inline text-slate-400 font-medium">성남종합운동장 공식 유실물 통합 포털</span>
        </div>

        <div className="flex items-center space-x-2.5">
          {/* Accessibility Font Size Toggle */}
          <button
            onClick={onToggleLargeFont}
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-all border ${
              isLargeFont
                ? 'bg-blue-600 text-white border-blue-400 shadow-xs'
                : 'text-slate-300 hover:text-white bg-slate-800 border-slate-700 hover:bg-slate-700'
            }`}
            title="고령자 및 시각 편의를 위한 큰 글씨 모드"
          >
            <Type className="w-3.5 h-3.5" />
            <span>{isLargeFont ? '큰글씨 ON' : '큰글씨'}</span>
          </button>

          <span className="text-slate-700">|</span>

          {/* Reset Demo Data Button */}
          <button
            onClick={onResetData}
            className="text-slate-400 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors"
            title="초기 샘플 데이터 복원"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden sm:inline">데이터 초기화</span>
          </button>
        </div>
      </div>

      {/* Main Light Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div 
          onClick={() => onTabChange('search')}
          className="flex items-center space-x-3.5 cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20 group-hover:scale-105 transition-transform flex-shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-black text-lg md:text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                성남종합운동장 <span className="text-blue-600">통합 분실물 센터</span>
              </h1>
              {isAdmin ? (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold shadow-2xs">
                  안내데스크 관리자
                </span>
              ) : (
                <span className="hidden xl:inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                  공식 대민서비스
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
              Seongnam General Stadium Integrated Lost & Found Center
            </p>
          </div>
        </div>

        {/* Center Tabs: Eye-catching Bordered Navigation Pill Container */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-50/90 p-1.5 rounded-2xl border-2 border-slate-300 shadow-sm ring-2 ring-blue-500/10">
          {/* 1. 분실물 조회 */}
          <button
            onClick={() => onTabChange('search')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 border-2 ${
              currentTab === 'search'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/30 scale-102'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 shadow-2xs'
            }`}
          >
            <Search className={`w-3.5 h-3.5 ${currentTab === 'search' ? 'text-white' : 'text-blue-600'}`} />
            분실물 조회
          </button>

          {/* 2. 통계 대시보드 */}
          <button
            onClick={() => onTabChange('stats')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 border-2 ${
              currentTab === 'stats'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/30 scale-102'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 shadow-2xs'
            }`}
          >
            <BarChart3 className={`w-3.5 h-3.5 ${currentTab === 'stats' ? 'text-white' : 'text-blue-600'}`} />
            통계 대시보드
          </button>

          {/* 3. 수령처 안내도 */}
          <button
            onClick={onOpenVenueMap}
            className="px-4 py-2 rounded-xl text-xs font-black text-amber-900 bg-amber-50/90 border-2 border-amber-300 hover:border-amber-400 hover:bg-amber-100 transition-all flex items-center gap-1.5 shadow-2xs hover:scale-102"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            수령처 안내도
          </button>
        </div>

        {/* Right Actions: Live Today Badge & Admin Login */}
        <div className="flex items-center space-x-2.5">
          {/* Live Today Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-xs font-bold text-slate-700">
              금일 접수 <strong className="text-emerald-600 font-black">{todayCount}</strong>건
            </span>
          </div>

          {isAdmin && (
            <>
              {/* Long term notification alert button */}
              <button
                onClick={onOpenLongTermAlerts}
                className="relative p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200 shadow-2xs"
                title="장기 미수령 품목 이관/폐기 알림"
              >
                <Bell className="w-4 h-4 text-amber-600" />
                {longTermCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center animate-bounce shadow-md">
                    {longTermCount}
                  </span>
                )}
              </button>

              {/* Add New Item Button */}
              <button
                onClick={onOpenRegisterModal}
                className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-700/20 transition-all hover:scale-105 border border-emerald-500"
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">분실물 신규 등록</span>
              </button>
            </>
          )}

          {/* Admin / Citizen Mode Toggle Switch in Bento pill */}
          <button
            onClick={onToggleAdmin}
            className={`px-4 py-2.5 rounded-2xl border-2 text-xs font-black transition-all flex items-center gap-1.5 shadow-xs ${
              isAdmin
                ? 'bg-amber-50 border-amber-400 text-amber-900 hover:bg-amber-100 shadow-amber-500/10'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-900 text-white shadow-slate-900/15 hover:scale-105'
            }`}
            title="일반 이용객 모드 / 안내데스크 관리자 모드 전환"
          >
            {isAdmin ? (
              <>
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>관리자 모드 해제</span>
              </>
            ) : (
              <>
                <User className="w-4 h-4 text-slate-300" />
                <span>관리자 로그인</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Secondary Tabs with Clear Borders */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-slate-50/90 px-3 py-2.5 text-xs gap-2">
        <button
          onClick={() => onTabChange('search')}
          className={`flex-1 py-2 text-center font-black rounded-xl transition-all border-2 ${
            currentTab === 'search'
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          분실물 조회
        </button>
        <button
          onClick={() => onTabChange('stats')}
          className={`flex-1 py-2 text-center font-black rounded-xl transition-all border-2 ${
            currentTab === 'stats'
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          통계 대시보드
        </button>
        <button
          onClick={onOpenVenueMap}
          className="flex-1 py-2 text-center font-black text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl flex items-center justify-center gap-1 shadow-2xs"
        >
          <MapPin className="w-3.5 h-3.5 text-amber-600" />
          수령처 지도
        </button>
      </div>
    </header>
  );
};

