import React from 'react';
import { MapPin, Navigation, Phone, Clock, AlertCircle, X, Building2, Car } from 'lucide-react';
import { OFFICIAL_CLAIM_GUIDE } from '../../data/mockData';

interface VenueMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  highlightZone?: string;
}

export const VenueMapModal: React.FC<VenueMapModalProps> = ({
  isOpen,
  onClose,
  highlightZone,
}) => {
  if (!isOpen) return null;

  const facilities = [
    { name: '주경기장', desc: '육상트랙, 축구장, 1~2층 관중석 (안내센터 서문 1층 위치)', color: 'bg-blue-600', code: 'MAIN' },
    { name: '실내체육관', desc: '배드민턴, 배구, 농구, 탁구장 (2,000석 규모)', color: 'bg-emerald-600', code: 'GYM' },
    { name: '수영장 / 체육회관', desc: '50m 공인 수영장, 헬스장, 다목적실, 매점', color: 'bg-cyan-600', code: 'POOL' },
    { name: '보조구장 (풋살/축구)', desc: '인조잔디 풋살구장 3면, 족구장', color: 'bg-amber-600', code: 'SUB' },
    { name: '야외 테니스장', desc: '하드코트 8면, 관람 스탠드', color: 'bg-orange-600', code: 'TENNIS' },
    { name: '인라인스케이트장', desc: '원형 트랙, 쉼터 및 어린이 연습구역', color: 'bg-purple-600', code: 'INLINE' },
    { name: '지상/지하 주차장', desc: '총 850대 수용 (서문, 동문 주차타워)', color: 'bg-slate-600', code: 'PARK' },
  ];

  return (
    <div id="venue-map-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-slate-200 animate-scale-up">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 md:px-8 py-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
              <MapPin className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white tracking-tight">성남종합운동장 시설 안내도 및 수령처 위치</h2>
              <p className="text-xs text-slate-400 font-medium">분실물 수령: 주경기장 서문 1층 통합안내센터 방문</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          {/* Visual Interactive Map Layout Diagram Bento Box */}
          <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200 relative overflow-hidden shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black text-slate-600 tracking-wider uppercase flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-blue-600" /> 종합운동장 구역 조감도
              </span>
              <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-bold flex items-center gap-1.5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                분실물 보관소: 주경기장 서문
              </span>
            </div>

            {/* Stadium Visual Scheme */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {/* Main Stadium Area */}
              <div className={`md:col-span-2 p-5 rounded-2xl border-2 transition-all flex flex-col justify-between min-h-[160px] shadow-2xs ${
                highlightZone && highlightZone.includes('주경기장')
                  ? 'border-blue-500 bg-blue-50/90 shadow-md ring-2 ring-blue-400/30'
                  : 'border-slate-200 bg-white'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="px-2.5 py-0.5 bg-blue-700 text-white rounded-md text-[11px] font-extrabold">주경기장</span>
                    <h4 className="font-black text-slate-900 mt-1.5 text-base tracking-tight">성남종합운동장 주경기장</h4>
                    <p className="text-xs text-slate-500 mt-0.5">천연잔디 축구장 / 400m 우레탄 트랙 / 21,149석</p>
                  </div>
                  <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs font-bold flex items-center gap-1.5 shadow-2xs">
                    <Building2 className="w-4 h-4 text-amber-700" />
                    서문 1층 통합안내센터
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-1.5 text-[11px] text-center font-bold">
                  <div className="bg-slate-100 py-1.5 rounded-xl text-slate-700 border border-slate-200">N 북측</div>
                  <div className="bg-slate-100 py-1.5 rounded-xl text-slate-700 border border-slate-200">E 동측</div>
                  <div className="bg-blue-600 text-white py-1.5 rounded-xl border border-blue-700 font-black shadow-xs">W 서문 (안내센터)</div>
                  <div className="bg-slate-100 py-1.5 rounded-xl text-slate-700 border border-slate-200">S 남측</div>
                </div>
              </div>

              {/* Indoor Gym & Pool */}
              <div className="space-y-2.5">
                <div className={`p-4 rounded-2xl border transition-all shadow-2xs ${
                  highlightZone && highlightZone.includes('실내체육관')
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400/30'
                    : 'border-slate-200 bg-white'
                }`}>
                  <span className="px-2 py-0.5 bg-emerald-700 text-white rounded text-[10px] font-bold">실내체육관</span>
                  <p className="text-xs text-slate-800 font-bold mt-1.5">실내체육관 (농구/배드민턴/배구)</p>
                </div>

                <div className={`p-4 rounded-2xl border transition-all shadow-2xs ${
                  highlightZone && highlightZone.includes('수영장')
                    ? 'border-cyan-500 bg-cyan-50 ring-2 ring-cyan-400/30'
                    : 'border-slate-200 bg-white'
                }`}>
                  <span className="px-2 py-0.5 bg-cyan-700 text-white rounded text-[10px] font-bold">수영장/체육회관</span>
                  <p className="text-xs text-slate-800 font-bold mt-1.5">실내수영장 & 헬스클럽</p>
                </div>
              </div>
            </div>

            {/* Outdoor fields row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3.5 text-xs">
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">보조구장</span>
                <p className="font-bold text-slate-800 mt-1.5">풋살 / 축구장</p>
              </div>
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-orange-800 bg-orange-100 px-2 py-0.5 rounded-full">테니스장</span>
                <p className="font-bold text-slate-800 mt-1.5">야외 코트 8면</p>
              </div>
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full">인라인장</span>
                <p className="font-bold text-slate-800 mt-1.5">전용 스케이트장</p>
              </div>
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Car className="w-3 h-3" /> 주차장
                </span>
                <p className="font-bold text-slate-800 mt-1.5">동·서문 공영주차장</p>
              </div>
            </div>
          </div>

          {/* Pickup Guide & Operating Info Bento Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-[2rem] shadow-xs">
              <h4 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-2.5">
                <Clock className="w-4 h-4 text-blue-600" /> 운영 및 수령 가능 시간
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <li>• <strong>평일:</strong> 09:00 ~ 18:00 (점심시간 12:00 ~ 13:00)</li>
                <li>• <strong>토·일·공휴일:</strong> 09:00 ~ 17:00 (당직 근무)</li>
                <li>• <strong>보관 기간:</strong> 습득일로부터 7일~14일 보관 후 경찰서(LOST112)로 인계</li>
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-[2rem] shadow-xs">
              <h4 className="font-black text-slate-900 text-sm flex items-center gap-2 mb-2.5">
                <Phone className="w-4 h-4 text-blue-600" /> 문의 및 오시는 길
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <li>• <strong>대표 전화:</strong> <a href="tel:031-754-3100" className="text-blue-600 font-black hover:underline">031-754-3100</a></li>
                <li>• <strong>주소:</strong> 경기도 성남시 중원구 둔촌대로 69 (성남동 3115)</li>
                <li>• <strong>대중교통:</strong> 지하철 8호선 수진역 2번 출구 (도보 7분) / 모란역 3번 출구</li>
              </ul>
            </div>
          </div>

          {/* Detailed Zone Description list */}
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2.5">구역별 세부 안내</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {facilities.map(f => (
                <div key={f.name} className="p-3.5 bg-white rounded-2xl border border-slate-200 flex items-start space-x-3 shadow-2xs">
                  <div className={`w-3 h-3 rounded-full ${f.color} mt-1 flex-shrink-0`} />
                  <div>
                    <div className="text-xs font-black text-slate-900">{f.name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 md:px-8 py-4 flex justify-between items-center">
          <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
            방문 전 분실물 상태가 '보관중'인지 확인 후 방문해 주세요.
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-xs shadow-xs transition-all"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
