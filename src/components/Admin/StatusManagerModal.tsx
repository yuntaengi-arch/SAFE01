import React, { useState } from 'react';
import { LostItem, ItemStatus } from '../../types';
import { 
  X, CheckCircle2, Building2, Trash2, Clock, 
  ShieldCheck, FileText, UserCheck, AlertTriangle 
} from 'lucide-react';

interface StatusManagerModalProps {
  item: LostItem | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (updatedItem: LostItem) => void;
}

export const StatusManagerModal: React.FC<StatusManagerModalProps> = ({
  item,
  isOpen,
  onClose,
  onUpdateStatus,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<ItemStatus>(item?.status || '보관중');
  
  // Claim fields
  const [claimantName, setClaimantName] = useState(item?.claimantName || '');
  const [claimantContact, setClaimantContact] = useState(item?.claimantContact || '');
  const [claimNote, setClaimNote] = useState(item?.claimNote || '본인 신분증 대조 및 물품 확인 완료');
  
  // Police transfer fields
  const [policeOfficeName, setPoliceOfficeName] = useState(
    item?.policeOfficeName || '성남중원경찰서 생활질서계 (LOST112 접수)'
  );

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let updated: LostItem = {
      ...item,
      status: selectedStatus,
    };

    if (selectedStatus === '수령완료') {
      if (!claimantName.trim()) {
        alert('수령인 성함을 입력해 주세요.');
        return;
      }
      updated = {
        ...updated,
        claimantName,
        claimantContact: claimantContact || '010-****-0000',
        claimedAt: new Date().toISOString(),
        claimNote: claimNote.trim() || '신분증 확인 후 본인 직접 수령',
      };
    } else if (selectedStatus === '경찰서이관') {
      updated = {
        ...updated,
        transferredToPoliceAt: new Date().toISOString(),
        policeOfficeName: policeOfficeName.trim() || '성남중원경찰서 생활질서계',
      };
    }

    onUpdateStatus(updated);
    onClose();
  };

  return (
    <div id="status-manager-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden flex flex-col border border-slate-200 my-auto animate-scale-up">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div>
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              분실물 상태 및 처리 이력 관리
            </h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              {item.manageNumber} • {item.title}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Status Selection Segmented Cards */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              변경할 분실물 상태 선택
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {/* Option: 보관중 */}
              <button
                type="button"
                onClick={() => setSelectedStatus('보관중')}
                className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all ${
                  selectedStatus === '보관중'
                    ? 'border-blue-600 bg-blue-50/80 text-blue-950 ring-2 ring-blue-500/20 font-bold'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">1. 보관 중</div>
                  <div className="text-[11px] text-slate-500 font-normal">종합안내데스크 보관</div>
                </div>
              </button>

              {/* Option: 수령완료 */}
              <button
                type="button"
                onClick={() => setSelectedStatus('수령완료')}
                className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all ${
                  selectedStatus === '수령완료'
                    ? 'border-emerald-600 bg-emerald-50/80 text-emerald-950 ring-2 ring-emerald-500/20 font-bold'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">2. 수령 완료</div>
                  <div className="text-[11px] text-slate-500 font-normal">본인 확인 후 반환</div>
                </div>
              </button>

              {/* Option: 경찰서이관 */}
              <button
                type="button"
                onClick={() => setSelectedStatus('경찰서이관')}
                className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all ${
                  selectedStatus === '경찰서이관'
                    ? 'border-purple-600 bg-purple-50/80 text-purple-950 ring-2 ring-purple-500/20 font-bold'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-purple-600/10 text-purple-600 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">3. 경찰서 이관</div>
                  <div className="text-[11px] text-slate-500 font-normal">LOST112 정식 인계</div>
                </div>
              </button>

              {/* Option: 폐기 */}
              <button
                type="button"
                onClick={() => setSelectedStatus('폐기')}
                className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 transition-all ${
                  selectedStatus === '폐기'
                    ? 'border-rose-600 bg-rose-50/80 text-rose-950 ring-2 ring-rose-500/20 font-bold'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-rose-600/10 text-rose-600 flex items-center justify-center flex-shrink-0">
                  <Trash2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">4. 폐기 처리</div>
                  <div className="text-[11px] text-slate-500 font-normal">장기소모품/변질물품</div>
                </div>
              </button>
            </div>
          </div>

          {/* Conditional Field: Claim info if '수령완료' */}
          {selectedStatus === '수령완료' && (
            <div className="bg-emerald-50/80 rounded-2xl p-4 border border-emerald-200 space-y-3 animate-fade-in">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                <UserCheck className="w-4 h-4 text-emerald-700" />
                수령인 본인 확인 및 인계 대장 작성
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    수령인 성명 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={claimantName}
                    onChange={(e) => setClaimantName(e.target.value)}
                    placeholder="예: 홍길동"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    수령인 연락처 (뒷자리 등)
                  </label>
                  <input
                    type="text"
                    value={claimantContact}
                    onChange={(e) => setClaimantContact(e.target.value)}
                    placeholder="예: 010-****-1234"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  본인 확인 방법 및 확인 메모
                </label>
                <input
                  type="text"
                  value={claimNote}
                  onChange={(e) => setClaimNote(e.target.value)}
                  placeholder="예: 주민등록증 대조 및 폰 패턴 해제 확인 완료"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-emerald-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {/* Conditional Field: Police info if '경찰서이관' */}
          {selectedStatus === '경찰서이관' && (
            <div className="bg-purple-50/80 rounded-2xl p-4 border border-purple-200 space-y-2.5 animate-fade-in">
              <div className="flex items-center gap-1.5 text-xs font-bold text-purple-900">
                <Building2 className="w-4 h-4 text-purple-700" />
                관할 경찰서 이관 내역
              </div>
              <input
                type="text"
                value={policeOfficeName}
                onChange={(e) => setPoliceOfficeName(e.target.value)}
                placeholder="예: 성남중원경찰서 생활질서계 (LOST112)"
                className="w-full px-3 py-2 rounded-xl bg-white border border-purple-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-[11px] text-purple-700 leading-relaxed">
                * 유실물법 제1조에 따라 성남중원경찰서 생활질서계로 정식 인계 공문 및 물품이 이관됩니다.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/30 transition-all"
            >
              상태 변경 저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
