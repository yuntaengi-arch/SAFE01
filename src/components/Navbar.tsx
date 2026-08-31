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
    <header id="main-header" className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 text-slate-900 transition-colors">
      {/* Top micro bar for organization name & accessibility */}
      <div className="bg-slate-900 px-4 md:px-8 py-1.5 text-[11px] border-b border-slate-800 flex items-center justify-between text-slate-300">
        <div className="flex items-center space-x-3">
          <span className="font-semibold text-slate-200">성남도시개발공사 (SDC) 체육시설관리처</span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:inline text-slate-400">성남종합운동장 공식 유실물 통합 포털</span>
        </div>

        <div className="flex items-center space-x-3">
          {/* Accessibility Font Size Toggle */}
          <button
            onClick={onToggleLargeFont}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full transition-colors ${
              isLargeFont
                ? 'bg-blue-600 text-white font-bold'
                : 'text-slate-400 hover:text-white bg-slate-800/80'
            }`}
            title="고령자 및 시각 편의를 위한 큰 글씨 모드"
          >
            <Type className="w-3.5 h-3.5" />
            <span>{isLargeFont ? '큰글씨 ON' : '큰글씨'}</span>
          </button>

          <span className="text-slate-600">|</span>

          {/* Reset Demo Data Button */}
          <button
            onClick={onResetData}
            className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
            title="초기 샘플 데이터 복원"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden sm:inline">초기화</span>
          </button>
        </div>
      </div>

      {/* Main Bento Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Title with Bento typography */}
        <div 
          onClick={() => onTabChange('search')}
          className="flex items-center space-x-3.5 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-lg md:text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                성남종합운동장 <span className="text-blue-600">통합 분실물 센터</span>
              </h1>
              {isAdmin && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-extrabold">
                  관리자 모드
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
              Seongnam General Stadium Integrated Lost & Found Center
            </p>
          </div>
        </div>

        {/* Center Tabs in Bento Pill Container */}
        <div className="hidden md:flex items-center space-x-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => onTabChange('search')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              currentTab === 'search'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            분실물 조회
          </button>

          <button
            onClick={() => onTabChange('stats')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              currentTab === 'stats'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            통계 대시보드
          </button>

          <button
            onClick={onOpenVenueMap}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            수령처 안내도
          </button>
        </div>

        {/* Right Actions: Live Today Badge & Admin Login */}
        <div className="flex items-center space-x-2.5">
          {/* Live Today Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold text-slate-700">금일 접수: {todayCount}건</span>
          </div>

          {isAdmin && (
            <>
              {/* Long term notification alert button */}
              <button
                onClick={onOpenLongTermAlerts}
                className="relative p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                title="장기 미수령 품목 이관/폐기 알림"
              >
                <Bell className="w-4 h-4" />
                {longTermCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center animate-pulse shadow-xs">
                    {longTermCount}
                  </span>
                )}
              </button>

              {/* Add New Item Button */}
              <button
                onClick={onOpenRegisterModal}
                className="px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all hover:scale-105"
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">분실물 등록</span>
              </button>
            </>
          )}

          {/* Admin / Citizen Mode Toggle Switch in Bento pill */}
          <button
            onClick={onToggleAdmin}
            className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
              isAdmin
                ? 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
                : 'bg-blue-600 hover:bg-blue-700 border-blue-600 text-white shadow-blue-500/20'
            }`}
            title="일반 이용객 모드 / 안내데스크 관리자 모드 전환"
          >
            {isAdmin ? (
              <>
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>관리자 OFF</span>
              </>
            ) : (
              <>
                <User className="w-4 h-4 text-white" />
                <span>관리자 로그인</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Secondary Tabs */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-slate-50 px-2 py-2 text-xs">
        <button
          onClick={() => onTabChange('search')}
          className={`flex-1 py-2 text-center font-bold rounded-xl ${
            currentTab === 'search' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
          }`}
        >
          분실물 조회
        </button>
        <button
          onClick={() => onTabChange('stats')}
          className={`flex-1 py-2 text-center font-bold rounded-xl ${
            currentTab === 'stats' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
          }`}
        >
          통계 대시보드
        </button>
        <button
          onClick={onOpenVenueMap}
          className="flex-1 py-2 text-center font-bold text-amber-600"
        >
          수령처 지도
        </button>
      </div>
    </header>
  );
};

