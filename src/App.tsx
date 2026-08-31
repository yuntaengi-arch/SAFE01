import React, { useState, useEffect, useMemo } from 'react';
import { LostItem, FilterState, ItemCategory, VenueZone, ItemStatus } from './types';
import { 
  getStoredItems, saveItems, resetToInitialData, 
  incrementItemView, getStoredFontSizeMode, saveStoredFontSizeMode, getDaysSinceFound 
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { BentoDashboardHero } from './components/Common/BentoDashboardHero';
import { ReceiptGuideBanner } from './components/Common/ReceiptGuideBanner';
import { VenueMapModal } from './components/Common/VenueMapModal';
import { ItemFilterBar } from './components/UserBoard/ItemFilterBar';
import { ItemList } from './components/UserBoard/ItemList';
import { ItemDetailModal } from './components/UserBoard/ItemDetailModal';
import { ItemRegisterModal } from './components/Admin/ItemRegisterModal';
import { StatusManagerModal } from './components/Admin/StatusManagerModal';
import { LongTermAlertModal } from './components/Admin/LongTermAlertModal';
import { StatsDashboard } from './components/Stats/StatsDashboard';
import { 
  Building2, Phone, ShieldCheck, Clock, MapPin, 
  HelpCircle, AlertCircle, PlusCircle, Bell, FileSpreadsheet 
} from 'lucide-react';

export default function App() {
  // State: Items
  const [items, setItems] = useState<LostItem[]>([]);
  
  // State: Navigation & Roles
  const [currentTab, setCurrentTab] = useState<'search' | 'stats' | 'guide'>('search');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLargeFont, setIsLargeFont] = useState(false);

  // State: Filtering & Views
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [filter, setFilter] = useState<FilterState>({
    searchQuery: '',
    category: '전체',
    venueZone: '전체',
    status: '전체',
    dateRange: 'all',
    startDate: '',
    endDate: '',
    sortBy: 'latest',
  });

  // State: Modals
  const [selectedItem, setSelectedItem] = useState<LostItem | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [itemForStatusManager, setItemForStatusManager] = useState<LostItem | null>(null);
  const [isStatusManagerOpen, setIsStatusManagerOpen] = useState(false);
  const [isLongTermAlertOpen, setIsLongTermAlertOpen] = useState(false);
  const [isVenueMapOpen, setIsVenueMapOpen] = useState(false);
  const [mapHighlightZone, setMapHighlightZone] = useState<string | undefined>(undefined);

  // Load initial data
  useEffect(() => {
    const loadedItems = getStoredItems();
    setItems(loadedItems);
    setIsLargeFont(getStoredFontSizeMode());
  }, []);

  // Sync items to storage
  const handleUpdateAllItems = (newItems: LostItem[]) => {
    setItems(newItems);
    saveItems(newItems);
  };

  // Toggle Large Font accessibility
  const handleToggleLargeFont = () => {
    const next = !isLargeFont;
    setIsLargeFont(next);
    saveStoredFontSizeMode(next);
  };

  // Reset to original mock dataset
  const handleResetData = () => {
    if (confirm('초기 데모 데이터로 복원하시겠습니까? 새로 등록한 분실물은 초기화됩니다.')) {
      const resetItems = resetToInitialData();
      setItems(resetItems);
      setFilter({
        searchQuery: '',
        category: '전체',
        venueZone: '전체',
        status: '전체',
        dateRange: 'all',
        startDate: '',
        endDate: '',
        sortBy: 'latest',
      });
      alert('초기 데이터로 성공적으로 초기화되었습니다.');
    }
  };

  // Select Item for detail view
  const handleSelectItem = (item: LostItem) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
    incrementItemView(item.id);
    // update local item state views
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, views: (i.views || 0) + 1 } : i));
  };

  // Open Status Manager for specific item
  const handleOpenStatusManager = (item: LostItem) => {
    setItemForStatusManager(item);
    setIsStatusManagerOpen(true);
  };

  // Update Status of single item
  const handleSaveStatusUpdate = (updatedItem: LostItem) => {
    const updated = items.map(i => i.id === updatedItem.id ? updatedItem : i);
    handleUpdateAllItems(updated);
    if (selectedItem && selectedItem.id === updatedItem.id) {
      setSelectedItem(updatedItem);
    }
  };

  // Register New Item
  const handleRegisterNewItem = (newItem: LostItem) => {
    const updated = [newItem, ...items];
    handleUpdateAllItems(updated);
  };

  // Open Map with optional zone highlight
  const handleOpenMapWithZone = (zone?: string) => {
    setMapHighlightZone(zone);
    setIsVenueMapOpen(true);
  };

  // Long-term items count for notification badge
  const longTermCount = useMemo(() => {
    return items.filter(
      item => item.status === '보관중' && getDaysSinceFound(item.foundDate) >= 14
    ).length;
  }, [items]);

  // Category item counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach(item => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [items]);

  // Filtered & Sorted items computation
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // 1. Search Query
      if (filter.searchQuery.trim()) {
        const query = filter.searchQuery.toLowerCase();
        const matches = 
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.manageNumber.toLowerCase().includes(query) ||
          item.specificLocation.toLowerCase().includes(query) ||
          item.venueZone.toLowerCase().includes(query);
        if (!matches) return false;
      }

      // 2. Category
      if (filter.category !== '전체' && item.category !== filter.category) {
        return false;
      }

      // 3. Venue Zone
      if (filter.venueZone !== '전체' && item.venueZone !== filter.venueZone) {
        return false;
      }

      // 4. Status
      if (filter.status !== '전체' && item.status !== filter.status) {
        return false;
      }

      // 5. Date Range
      if (filter.dateRange === 'today') {
        if (item.foundDate !== '2026-08-30' && item.foundDate !== '2026-08-29') return false;
      } else if (filter.dateRange === '7days') {
        const days = getDaysSinceFound(item.foundDate);
        if (days > 7) return false;
      } else if (filter.dateRange === '30days') {
        const days = getDaysSinceFound(item.foundDate);
        if (days > 30) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filter.sortBy === 'oldest') {
        return a.foundDate.localeCompare(b.foundDate);
      } else if (filter.sortBy === 'views') {
        return (b.views || 0) - (a.views || 0);
      }
      // default: latest
      return b.foundDate.localeCompare(a.foundDate);
    });
  }, [items, filter]);

  return (
    <div className={`min-h-screen bg-slate-100/70 text-slate-900 flex flex-col ${isLargeFont ? 'text-lg' : 'text-sm'}`}>
      {/* Top Main Navbar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        isAdmin={isAdmin}
        onToggleAdmin={() => setIsAdmin(!isAdmin)}
        isLargeFont={isLargeFont}
        onToggleLargeFont={handleToggleLargeFont}
        onOpenRegisterModal={() => setIsRegisterOpen(true)}
        onOpenLongTermAlerts={() => setIsLongTermAlertOpen(true)}
        onOpenVenueMap={() => handleOpenMapWithZone()}
        longTermCount={longTermCount}
        onResetData={handleResetData}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 md:py-8 space-y-6">
        {/* Admin Operational Mode Banner (if admin active) */}
        {isAdmin && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-[2rem] p-4 md:p-5 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-900 animate-fade-in shadow-xs">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center flex-shrink-0 text-amber-800 font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-amber-950">성남도시개발공사 안내데스크 관리자 모드 활성화됨: </span>
                신규 습득물 사진 촬영/등록, 민감정보 블러 처리, 수령 완료 이력 관리 및 장기 미수령 품목 일괄 이관을 진행할 수 있습니다.
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {longTermCount > 0 && (
                <button
                  onClick={() => setIsLongTermAlertOpen(true)}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-2xl flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Bell className="w-3.5 h-3.5" />
                  장기 보관 {longTermCount}건 처리
                </button>
              )}
              <button
                onClick={() => setIsRegisterOpen(true)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                분실물 신규 등록
              </button>
            </div>
          </div>
        )}

        {/* View Switch: Search Board vs Stats Dashboard */}
        {currentTab === 'search' && (
          <div className="space-y-6 animate-fade-in">
            {/* Bento Grid Dashboard Showcase */}
            <BentoDashboardHero
              items={items}
              filter={filter}
              onFilterChange={(newF) => setFilter(prev => ({ ...prev, ...newF }))}
              onSelectItem={handleSelectItem}
              onOpenMap={(zone) => handleOpenMapWithZone(zone)}
              onOpenStats={() => setCurrentTab('stats')}
              onOpenRegister={() => {
                if (!isAdmin) setIsAdmin(true);
                setIsRegisterOpen(true);
              }}
              isAdmin={isAdmin}
              isLargeFont={isLargeFont}
            />

            {/* Filter Bar & Detailed Items Section */}
            <div id="lost-items-section" className="space-y-5 pt-2">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">
                    전체 습득물 상세 보관 대장
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-extrabold text-xs">
                    {filteredItems.length}건
                  </span>
                </div>
                <div className="text-xs text-slate-400 hidden sm:block">
                  * 14일 경과 시 성남중원경찰서(LOST112)로 인계됩니다.
                </div>
              </div>

              {/* Filter Bar */}
              <ItemFilterBar
                filter={filter}
                onFilterChange={(newF) => setFilter(prev => ({ ...prev, ...newF }))}
                onResetFilter={() => setFilter({
                  searchQuery: '',
                  category: '전체',
                  venueZone: '전체',
                  status: '전체',
                  dateRange: 'all',
                  startDate: '',
                  endDate: '',
                  sortBy: 'latest',
                })}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                categoryCounts={categoryCounts}
                totalCount={items.length}
                isLargeFont={isLargeFont}
              />

              {/* Results Header Count */}
              <div className="flex items-center justify-between px-1">
                <div className="text-xs text-slate-500 font-medium">
                  조회된 분실물 총 <strong className="text-blue-600 font-bold">{filteredItems.length}</strong>건 
                  {filter.category !== '전체' && ` • 카테고리: ${filter.category}`}
                  {filter.venueZone !== '전체' && ` • 구역: ${filter.venueZone}`}
                  {filter.status !== '전체' && ` • 상태: ${filter.status}`}
                </div>

                <div className="text-[11px] text-slate-400">
                  * 습득물 목록은 매시간 실시간으로 갱신됩니다.
                </div>
              </div>

              {/* Item List (Grid / Table) */}
              <ItemList
                items={filteredItems}
                viewMode={viewMode}
                onSelectItem={handleSelectItem}
                onOpenStatusManager={handleOpenStatusManager}
                isAdmin={isAdmin}
                isLargeFont={isLargeFont}
              />
            </div>
          </div>
        )}

        {/* Stats Dashboard View */}
        {currentTab === 'stats' && (
          <StatsDashboard
            items={items}
            isLargeFont={isLargeFont}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-10 mt-16 text-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">성남도시개발공사 성남종합운동장 통합 분실물 센터</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Seongnam Sports Complex Integrated Lost & Found Service</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              <button onClick={() => handleOpenMapWithZone()} className="hover:text-white transition-colors">
                시설 안내도
              </button>
              <span>•</span>
              <a href="tel:031-754-3100" className="text-blue-400 hover:underline font-bold">
                안내데스크: 031-754-3100
              </a>
              <span>•</span>
              <a href="https://www.lost112.go.kr" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                경찰청 유실물 통합포털 (LOST112)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-slate-400 leading-relaxed">
            <div>
              <p>• 주소: 경기도 성남시 중원구 둔촌대로 69 (성남동 3115) 성남종합운동장 주경기장 서문 1층 안내데스크</p>
              <p>• 운영시간: 평일 09:00 ~ 18:00 / 토·일·공휴일 09:00 ~ 17:00 (점심시간 12:00 ~ 13:00)</p>
            </div>
            <div className="md:text-right">
              <p>© 2026 Seongnam Urban Development Corporation. All rights reserved.</p>
              <p className="text-slate-400">본 분실물 포털은 시민 개인정보 보호를 위해 신분증 및 금융정보 마스킹 지침을 준수합니다.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedItem}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onOpenMap={handleOpenMapWithZone}
        onOpenStatusManager={handleOpenStatusManager}
        isAdmin={isAdmin}
        isLargeFont={isLargeFont}
      />

      {/* Admin Item Registration Modal */}
      <ItemRegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleRegisterNewItem}
      />

      {/* Admin Status Manager Modal */}
      <StatusManagerModal
        item={itemForStatusManager}
        isOpen={isStatusManagerOpen}
        onClose={() => setIsStatusManagerOpen(false)}
        onUpdateStatus={handleSaveStatusUpdate}
      />

      {/* Admin Long-term Uncollected Alert & Batch Transfer Modal */}
      <LongTermAlertModal
        items={items}
        isOpen={isLongTermAlertOpen}
        onClose={() => setIsLongTermAlertOpen(false)}
        onBatchUpdate={handleUpdateAllItems}
      />

      {/* Venue Map & Location Modal */}
      <VenueMapModal
        isOpen={isVenueMapOpen}
        onClose={() => setIsVenueMapOpen(false)}
        highlightZone={mapHighlightZone}
      />
    </div>
  );
}
