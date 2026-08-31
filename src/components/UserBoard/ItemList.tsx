import React from 'react';
import { LostItem } from '../../types';
import { getDaysSinceFound } from '../../utils/storage';
import { 
  Calendar, MapPin, Box, Eye, CheckCircle2, ShieldCheck, 
  AlertCircle, ChevronRight, Clock, ShieldAlert
} from 'lucide-react';

interface ItemListProps {
  items: LostItem[];
  viewMode: 'grid' | 'table';
  onSelectItem: (item: LostItem) => void;
  onOpenStatusManager?: (item: LostItem) => void;
  isAdmin?: boolean;
  isLargeFont?: boolean;
}

export const ItemList: React.FC<ItemListProps> = ({
  items,
  viewMode,
  onSelectItem,
  onOpenStatusManager,
  isAdmin = false,
  isLargeFont = false,
}) => {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-200 shadow-xs flex flex-col items-center justify-center space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-base font-bold text-slate-800">일치하는 분실물이 없습니다</h3>
        <p className="text-xs text-slate-500 max-w-md leading-relaxed">
          검색어 철자를 확인하시거나, 카테고리 또는 기간 필터를 변경하여 다시 조회해 보세요.
          습득 직후인 물품은 안내데스크에 직접 유선(031-754-3100)으로 문의하실 수 있습니다.
        </p>
      </div>
    );
  }

  const renderStatusBadge = (status: LostItem['status']) => {
    switch (status) {
      case '보관중':
        return (
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
            보관중
          </span>
        );
      case '수령완료':
        return (
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold flex items-center gap-1 shadow-xs">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            수령완료
          </span>
        );
      case '경찰서이관':
        return (
          <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[11px] font-extrabold shadow-xs">
            경찰서 이관
          </span>
        );
      case '폐기':
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[11px] font-extrabold shadow-xs">
            폐기
          </span>
        );
    }
  };

  // 1. Grid View
  if (viewMode === 'grid') {
    return (
      <div id="lost-items-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
        {items.map((item) => {
          const daysStored = getDaysSinceFound(item.foundDate);
          const isLongTerm = item.status === '보관중' && daysStored >= 30;

          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group bg-white rounded-[2rem] border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Top Status & Category Badge Overlay */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1 pointer-events-none">
                  <span className="px-3 py-1 rounded-xl bg-black/65 backdrop-blur-xs text-white text-[11px] font-extrabold shadow-xs">
                    {item.category}
                  </span>
                  <div>{renderStatusBadge(item.status)}</div>
                </div>

                {/* Masked Sensitive Indicator */}
                {item.hasMaskedImage && (
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-lg bg-amber-500/95 text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                    <ShieldCheck className="w-3 h-3" />
                    정보보호 마스킹
                  </div>
                )}

                {/* Long-term storage warning flag */}
                {isLongTerm && (
                  <div className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-lg bg-rose-600/95 text-white text-[10px] font-bold flex items-center gap-1 shadow-xs animate-pulse">
                    <ShieldAlert className="w-3 h-3" />
                    {daysStored}일 보관중 (이관대상)
                  </div>
                )}
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-1">
                    <span>{item.manageNumber}</span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Eye className="w-3 h-3" /> {item.views || 0}
                    </span>
                  </div>

                  <h3 className={`${isLargeFont ? 'text-base' : 'text-sm'} font-black text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors`}>
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Meta details footer */}
                <div className="pt-3 border-t border-slate-100 text-xs space-y-1.5">
                  <div className="flex items-center text-slate-700 truncate font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 mr-1.5 flex-shrink-0" />
                    <span className="truncate">{item.venueZone}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-400 text-[11px]">
                    <span className="flex items-center font-medium">
                      <Calendar className="w-3 h-3 mr-1 text-slate-400" />
                      {item.foundDate}
                    </span>
                    <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg">
                      {item.storageLocation.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Admin Quick Action Button */}
                {isAdmin && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onOpenStatusManager && onOpenStatusManager(item)}
                      className="w-full py-2 rounded-2xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-bold transition-all text-center"
                    >
                      상태 변경 관리
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // 2. Table List View
  return (
    <div id="lost-items-table" className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-extrabold uppercase text-[11px]">
              <th className="py-4 px-4 w-16 text-center">사진</th>
              <th className="py-4 px-4">관리번호</th>
              <th className="py-4 px-4">카테고리</th>
              <th className="py-4 px-4">물품명 및 특징</th>
              <th className="py-4 px-4">습득 장소</th>
              <th className="py-4 px-4">습득일자</th>
              <th className="py-4 px-4">보관위치</th>
              <th className="py-4 px-4 text-center">상태</th>
              <th className="py-4 px-4 text-center">상세보기</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="hover:bg-blue-50/50 transition-colors cursor-pointer"
              >
                <td className="py-3.5 px-4 text-center">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-11 h-11 rounded-xl object-cover mx-auto border border-slate-200"
                  />
                </td>
                <td className="py-3.5 px-4 font-mono font-bold text-slate-600 whitespace-nowrap">
                  {item.manageNumber}
                </td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-bold text-[11px] whitespace-nowrap">
                    {item.category}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <div className={`${isLargeFont ? 'text-sm' : 'text-xs'} font-bold text-slate-900 line-clamp-1`}>
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-400 line-clamp-1">{item.description}</div>
                </td>
                <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap font-bold">
                  {item.venueZone}
                </td>
                <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap font-medium">
                  {item.foundDate}
                </td>
                <td className="py-3.5 px-4 text-indigo-700 font-bold whitespace-nowrap">
                  {item.storageLocation}
                </td>
                <td className="py-3.5 px-4 text-center whitespace-nowrap">
                  {renderStatusBadge(item.status)}
                </td>
                <td className="py-3.5 px-4 text-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectItem(item);
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-600 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
