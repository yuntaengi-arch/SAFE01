import React from 'react';
import { Search, Filter, Calendar, MapPin, Tag, LayoutGrid, List, RotateCcw, CheckCircle2 } from 'lucide-react';
import { FilterState, ItemCategory, VenueZone, ItemStatus } from '../../types';

interface ItemFilterBarProps {
  filter: FilterState;
  onFilterChange: (newFilter: Partial<FilterState>) => void;
  onResetFilter: () => void;
  viewMode: 'grid' | 'table';
  onViewModeChange: (mode: 'grid' | 'table') => void;
  categoryCounts: Record<string, number>;
  totalCount: number;
  isLargeFont?: boolean;
}

const CATEGORIES: (ItemCategory | '전체')[] = [
  '전체',
  '전자기기',
  '지갑',
  '가방',
  '의류',
  '귀금속/시계',
  '스포츠용품',
  '카드/신분증',
  '기타'
];

const VENUE_ZONES: (VenueZone | '전체')[] = [
  '전체',
  '주경기장 (트랙/관중석)',
  '실내체육관',
  '수영장 / 체육회관',
  '보조구장 (풋살/축구)',
  '야외 테니스장',
  '인라인스케이트장',
  '씨름장 / 족구장',
  '지상/지하 주차장',
  '종합안내센터 / 매표소',
  '기타 부대시설'
];

const STATUSES: (ItemStatus | '전체')[] = [
  '전체',
  '보관중',
  '수령완료',
  '경찰서이관'
];

export const ItemFilterBar: React.FC<ItemFilterBarProps> = ({
  filter,
  onFilterChange,
  onResetFilter,
  viewMode,
  onViewModeChange,
  categoryCounts,
  totalCount,
  isLargeFont,
}) => {
  const isFiltered = 
    filter.searchQuery !== '' || 
    filter.category !== '전체' || 
    filter.venueZone !== '전체' || 
    filter.status !== '전체' || 
    filter.dateRange !== 'all';

  return (
    <div id="item-filter-bar" className="bg-white rounded-[2rem] p-6 shadow-xs border border-slate-200/90 space-y-4 hover:shadow-md transition-all">
      {/* Top Search & Primary Options */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="search-input"
            value={filter.searchQuery}
            onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            placeholder="분실물 명칭, 브랜드, 색상, 습득 위치 검색 (예: 갤럭시, 나이키, 지갑, 실내체육관)"
            className={`w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all ${
              isLargeFont ? 'text-base' : 'text-xs'
            }`}
          />
          {filter.searchQuery && (
            <button
              onClick={() => onFilterChange({ searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs text-slate-400 hover:text-slate-600"
            >
              지우기
            </button>
          )}
        </div>

        {/* View Mode & Sort Controls in Bento Pill style */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          {/* Sort Selector */}
          <select
            id="sort-select"
            value={filter.sortBy}
            onChange={(e) => onFilterChange({ sortBy: e.target.value as FilterState['sortBy'] })}
            className="px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="latest">최신 습득일자순</option>
            <option value="oldest">과거 습득일자순</option>
            <option value="views">많은 조회수순</option>
          </select>

          {/* Grid / List switch */}
          <div className="bg-slate-100 p-1 rounded-2xl flex items-center border border-slate-200">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              title="카드형 그리드 보기"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('table')}
              className={`p-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'table'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              title="목록형 테이블 보기"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills Horizon Scroll */}
      <div className="overflow-x-auto pb-1 scrollbar-thin">
        <div className="flex items-center space-x-1.5 min-w-max">
          <span className="text-xs font-bold text-slate-400 mr-1 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> 분류:
          </span>
          {CATEGORIES.map((cat) => {
            const count = cat === '전체' ? totalCount : (categoryCounts[cat] || 0);
            const isSelected = filter.category === cat;
            return (
              <button
                key={cat}
                onClick={() => onFilterChange({ category: cat })}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/30'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                    isSelected ? 'bg-white/25 text-white' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Filters Bar: Location, Status, Date Presets */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Location Dropdown */}
          <div className="flex items-center space-x-1.5 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filter.venueZone}
              onChange={(e) => onFilterChange({ venueZone: e.target.value as VenueZone | '전체' })}
              className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none pr-1"
            >
              <option value="전체">모든 시설 구역</option>
              {VENUE_ZONES.filter(z => z !== '전체').map(zone => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center space-x-1.5 bg-slate-50 px-3.5 py-2 rounded-2xl border border-slate-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filter.status}
              onChange={(e) => onFilterChange({ status: e.target.value as ItemStatus | '전체' })}
              className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none pr-1"
            >
              <option value="전체">모든 보관 상태</option>
              {STATUSES.filter(s => s !== '전체').map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Date Range Presets */}
          <div className="flex items-center space-x-1 bg-slate-50 p-1 rounded-2xl border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 px-2 flex items-center gap-1">
              <Calendar className="w-3 h-3" /> 기간:
            </span>
            {(['all', 'today', '7days', '30days'] as const).map((range) => {
              const labels = { all: '전체', today: '오늘', '7days': '7일', '30days': '30일' };
              const isSelected = filter.dateRange === range;
              return (
                <button
                  key={range}
                  onClick={() => onFilterChange({ dateRange: range })}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {labels[range]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Reset Filter Button */}
        {isFiltered && (
          <button
            onClick={onResetFilter}
            className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 px-3.5 py-2 bg-rose-50 hover:bg-rose-100 rounded-2xl transition-colors border border-rose-100"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 필터 초기화
          </button>
        )}
      </div>
    </div>
  );
};
