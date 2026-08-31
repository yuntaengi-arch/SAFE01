import React, { useState } from 'react';
import { LostItem } from '../../types';
import { getDaysSinceFound } from '../../utils/storage';
import { exportPoliceTransferSheet } from '../../utils/excelExport';
import { 
  X, AlertTriangle, Building2, Trash2, Download, 
  CheckSquare, Square, ShieldAlert, CheckCircle2, Clock
} from 'lucide-react';

interface LongTermAlertModalProps {
  items: LostItem[];
  isOpen: boolean;
  onClose: () => void;
  onBatchUpdate: (updatedItems: LostItem[]) => void;
}

export const LongTermAlertModal: React.FC<LongTermAlertModalProps> = ({
  items,
  isOpen,
  onClose,
  onBatchUpdate,
}) => {
  // Filter items in storage > 14 days
  const longTermItems = items.filter(
    item => item.status === '보관중' && getDaysSinceFound(item.foundDate) >= 14
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(
    longTermItems.map(item => item.id)
  );

  if (!isOpen) return null;

  const handleToggleSelectAll = () => {
    if (selectedIds.length === longTermItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(longTermItems.map(item => item.id));
    }
  };

  const handleToggleItem = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Batch action: Transfer to Police
  const handleBatchPoliceTransfer = () => {
    if (selectedIds.length === 0) {
      alert('처리할 품목을 선택해 주세요.');
      return;
    }

    if (!confirm(`선택한 ${selectedIds.length}개 품목을 성남중원경찰서(LOST112)로 일괄 이관 처리하시겠습니까?`)) {
      return;
    }

    const updated = items.map(item => {
      if (selectedIds.includes(item.id)) {
        return {
          ...item,
          status: '경찰서이관' as const,
          transferredToPoliceAt: new Date().toISOString(),
          policeOfficeName: '성남중원경찰서 생활질서계 (일괄 이관)',
        };
      }
      return item;
    });

    onBatchUpdate(updated);
    alert(`성남중원경찰서로 ${selectedIds.length}건이 성공적으로 이관 처리되었습니다.`);
    onClose();
  };

  // Batch action: Disposal
  const handleBatchDisposal = () => {
    if (selectedIds.length === 0) {
      alert('처리할 품목을 선택해 주세요.');
      return;
    }

    if (!confirm(`선택한 ${selectedIds.length}개 품목을 보관기간 만료로 일괄 폐기 처리하시겠습니까?`)) {
      return;
    }

    const updated = items.map(item => {
      if (selectedIds.includes(item.id)) {
        return {
          ...item,
          status: '폐기' as const,
        };
      }
      return item;
    });

    onBatchUpdate(updated);
    alert(`${selectedIds.length}건이 폐기 처리되었습니다.`);
    onClose();
  };

  // Export selected to Police Excel Sheet
  const handleDownloadPoliceSheet = () => {
    const selectedItems = items.filter(item => selectedIds.includes(item.id));
    exportPoliceTransferSheet(selectedItems, '성남종합운동장_경찰서_이관_인계서');
  };

  return (
    <div id="long-term-alert-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-slate-200 my-auto animate-scale-up">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 md:px-8 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2 tracking-tight">
                장기 미수령 분실물 일괄 이관 및 폐기 관리
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-extrabold shadow-xs">
                  {longTermItems.length}건 감지
                </span>
              </h2>
              <p className="text-xs text-slate-400 font-medium">습득 후 14일 이상 경과한 장기 보관 품목 자동 필터링</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Legal Guideline Box */}
        <div className="bg-rose-50/80 border-b border-rose-200 px-6 md:px-8 py-3.5 text-xs text-rose-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong>유실물법 및 성남도시개발공사 보관 지침: </strong>
            습득일로부터 일정 기간 미수령된 유실물은 관할 성남중원경찰서로 이관하거나, 변질·소모품은 심의를 거쳐 폐기 처리해야 합니다.
          </div>
        </div>

        {/* Table List of Long Term Items */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-4 flex-1">
          {longTermItems.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <p className="font-bold text-slate-700">현재 14일 이상 경과한 장기 미수령 품목이 없습니다.</p>
              <p className="text-xs text-slate-400">모든 분실물이 적정 보관 기간 내에 관리되고 있습니다.</p>
            </div>
          ) : (
            <>
              {/* Select All & Controls */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handleToggleSelectAll}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900"
                >
                  {selectedIds.length === longTermItems.length ? (
                    <CheckSquare className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-400" />
                  )}
                  전체 선택 ({selectedIds.length}/{longTermItems.length})
                </button>

                <button
                  onClick={handleDownloadPoliceSheet}
                  disabled={selectedIds.length === 0}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  경찰서 인계 대장(엑셀) 다운로드
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {longTermItems.map(item => {
                  const days = getDaysSinceFound(item.foundDate);
                  const isChecked = selectedIds.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleItem(item.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 shadow-2xs ${
                        isChecked
                          ? 'border-blue-500 bg-blue-50/60 shadow-xs ring-1 ring-blue-500/20'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <div className="text-blue-600">
                          {isChecked ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-slate-300" />}
                        </div>
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-12 h-12 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-slate-500">{item.manageNumber}</span>
                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded-full">
                              {item.category}
                            </span>
                          </div>
                          <h4 className="font-black text-slate-900 text-xs truncate mt-0.5">{item.title}</h4>
                          <p className="text-[11px] text-slate-500 truncate">{item.venueZone} • {item.storageLocation}</p>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black border border-rose-200">
                          {days}일째 보관중
                        </span>
                        <div className="text-[10px] text-slate-400 font-medium mt-0.5">습득: {item.foundDate}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        {longTermItems.length > 0 && (
          <div className="bg-slate-50 border-t border-slate-200 px-6 md:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 font-medium">
              선택된 {selectedIds.length}건에 대해 일괄 조치를 실행합니다.
            </span>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleBatchDisposal}
                disabled={selectedIds.length === 0}
                className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 disabled:opacity-50 text-rose-700 border border-rose-200 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                선택 품목 폐기 처리
              </button>

              <button
                type="button"
                onClick={handleBatchPoliceTransfer}
                disabled={selectedIds.length === 0}
                className="px-5 py-2.5 bg-purple-700 hover:bg-purple-800 disabled:opacity-50 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
              >
                <Building2 className="w-3.5 h-3.5" />
                경찰서(성남중원서) 일괄 이관
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
