import React, { useState, useRef } from 'react';
import { LostItem, ItemCategory, VenueZone } from '../../types';
import { ImageMaskEditor } from './ImageMaskEditor';
import { 
  X, Camera, Upload, ShieldAlert, Sparkles, Check, 
  MapPin, Calendar, Tag, Box, FileText, AlertCircle, RefreshCw 
} from 'lucide-react';

interface ItemRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegister: (newItem: LostItem) => void;
}

const CATEGORIES: ItemCategory[] = [
  '전자기기',
  '지갑',
  '가방',
  '의류',
  '귀금속/시계',
  '스포츠용품',
  '카드/신분증',
  '기타'
];

const VENUE_ZONES: VenueZone[] = [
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

export const ItemRegisterModal: React.FC<ItemRegisterModalProps> = ({
  isOpen,
  onClose,
  onRegister,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>('전자기기');
  const [venueZone, setVenueZone] = useState<VenueZone>('주경기장 (트랙/관중석)');
  const [specificLocation, setSpecificLocation] = useState('');
  const [storageLocation, setStorageLocation] = useState('종합안내센터 안전금고 A-01');
  const [foundDate, setFoundDate] = useState('2026-08-30');
  const [foundTime, setFoundTime] = useState('14:30');
  const [description, setDescription] = useState('');
  const [registeredBy, setRegisteredBy] = useState('안내데스크 당직자');
  
  // Image & Masking states
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [finalImage, setFinalImage] = useState<string | null>(null);
  const [isMaskEditorOpen, setIsMaskEditorOpen] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [hasMasked, setHasMasked] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(true);

  if (!isOpen) return null;

  // Camera start / capture
  const handleStartCamera = async () => {
    try {
      setIsCameraActive(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access fallback or not supported:', err);
      // Create fallback dummy photo for instant simulation if camera not accessible in iframe
      const fallbackCanvas = document.createElement('canvas');
      fallbackCanvas.width = 640;
      fallbackCanvas.height = 480;
      const ctx = fallbackCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('현장 스마트폰 카메라 촬영 완료', 320, 220);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '16px sans-serif';
        ctx.fillText('성남종합운동장 현장 습득물 사진 샘플', 320, 260);
      }
      const dataUrl = fallbackCanvas.toDataURL('image/jpeg');
      setRawImage(dataUrl);
      setFinalImage(dataUrl);
      setIsCameraActive(false);
    }
  };

  const handleCaptureCamera = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setRawImage(dataUrl);
        setFinalImage(dataUrl);
      }
      // Stop camera stream
      const stream = video.srcObject as MediaStream;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      setIsCameraActive(false);
    }
  };

  // File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setRawImage(result);
        setFinalImage(result);
        setHasMasked(false);
      };
      reader.readAsDataURL(file);
    }
  };

  // Masking Save
  const handleSaveMaskedImage = (maskedUrl: string) => {
    setFinalImage(maskedUrl);
    setHasMasked(true);
    setIsMaskEditorOpen(false);
  };

  // Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('물품명을 입력해 주세요.');
      return;
    }
    if (!specificLocation.trim()) {
      alert('상세 습득 위치를 입력해 주세요.');
      return;
    }

    const randomSuffix = Math.floor(10 + Math.random() * 90);
    const dateFormatted = foundDate.replace(/-/g, '').slice(2);
    const manageNum = `SN-${foundDate.slice(0,4)}-${dateFormatted.slice(2)}-${randomSuffix}`;

    const defaultImage = finalImage || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80';

    const newItem: LostItem = {
      id: `sn-item-${Date.now()}`,
      manageNumber: manageNum,
      title,
      category,
      venueZone,
      specificLocation,
      storageLocation,
      foundDate,
      foundTime,
      description: description.trim() || '특이사항 없음 (외관 상태 양호)',
      imageUrl: defaultImage,
      hasMaskedImage: hasMasked || category === '지갑' || category === '카드/신분증',
      status: '보관중',
      registeredAt: new Date().toISOString(),
      registeredBy: registeredBy || '안내데스크 실무자',
      views: 1
    };

    onRegister(newItem);
    onClose();
  };

  return (
    <div id="item-register-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-slate-200 my-auto animate-scale-up">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/30 border border-blue-400/40 text-blue-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                신규 습득 분실물 등록 (관리자용)
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  실시간 연동
                </span>
              </h2>
              <p className="text-xs text-slate-400">현장 스마트폰 즉시 촬영 및 개인정보 보호 마스킹 지원</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Form */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 overflow-y-auto space-y-6">
          {/* Photo Upload & Camera & Masking Section */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wide">
                <Camera className="w-4 h-4 text-blue-600" />
                분실물 사진 첨부 (현장 촬영 또는 파일 업로드)
              </label>
              <span className="text-[11px] text-slate-500">지갑/신분증/휴대폰 필수 마스킹</span>
            </div>

            {/* Camera Viewfinder if active */}
            {isCameraActive && (
              <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={handleCaptureCamera}
                  className="absolute bottom-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-xs shadow-xl flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" /> 사진 캡처하기
                </button>
              </div>
            )}

            {/* Photo Preview & Controls */}
            {!isCameraActive && (
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Thumbnail Preview */}
                <div className="relative w-36 h-36 rounded-2xl overflow-hidden bg-slate-200 border-2 border-dashed border-slate-300 flex items-center justify-center flex-shrink-0">
                  {finalImage ? (
                    <>
                      <img src={finalImage} alt="Preview" className="w-full h-full object-cover" />
                      {hasMasked && (
                        <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-amber-500 text-white rounded text-[9px] font-bold">
                          마스킹됨
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center p-3 text-slate-400">
                      <Upload className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                      <span className="text-[11px]">사진 미등록</span>
                    </div>
                  )}
                </div>

                {/* Upload Action Buttons */}
                <div className="flex-1 space-y-2.5 w-full">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleStartCamera}
                      className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Camera className="w-4 h-4" /> 스마트폰 즉시 촬영
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Upload className="w-4 h-4 text-slate-500" /> 사진 파일 선택
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>

                  {/* Masking Trigger Button */}
                  {finalImage && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setIsMaskEditorOpen(true)}
                        className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all animate-bounce-subtle"
                      >
                        <ShieldAlert className="w-4 h-4" />
                        개인정보 블러/마스킹 편집기 열기 {hasMasked ? '(수정)' : ''}
                      </button>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    * 개인정보(주민등록번호, 카드번호, 증명사진 얼굴, 휴대폰 알림내용 등)는 자체 블러 도구를 이용해 반드시 가린 후 등록하세요.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Form Fields: Category, Name, Date, Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Title */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                물품명 (필수) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 갤럭시 S24 울트라, 나이키 더플백, 검정 3단 장우산"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                카테고리 분류 (필수) <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Venue Zone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                습득 구역 (필수) <span className="text-rose-500">*</span>
              </label>
              <select
                value={venueZone}
                onChange={(e) => setVenueZone(e.target.value as VenueZone)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
              >
                {VENUE_ZONES.map((z) => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
            </div>

            {/* Specific Location */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                상세 습득 위치 (필수) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={specificLocation}
                onChange={(e) => setSpecificLocation(e.target.value)}
                placeholder="예: N구역 12열 18번 좌석, 탈의실 3번 락커 앞"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            {/* Storage Box Location */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                현장 보관 위치 번호 (필수) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={storageLocation}
                onChange={(e) => setStorageLocation(e.target.value)}
                placeholder="예: 종합안내센터 안전금고 A-03, 보관함 B-02"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            {/* Found Date & Time */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">습득 일자</label>
              <input
                type="date"
                required
                value={foundDate}
                onChange={(e) => setFoundDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">습득 시간</label>
              <input
                type="time"
                value={foundTime}
                onChange={(e) => setFoundTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            {/* Registered By */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">담당 등록자 성명/직책</label>
              <input
                type="text"
                value={registeredBy}
                onChange={(e) => setRegisteredBy(e.target.value)}
                placeholder="예: 안내데스크 박은지 주임 / 체육시설팀 김관리"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">물품 세부 특징 및 비고</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="색상, 제조사, 케이스 형태, 파손 여부, 내부 수납물 등의 특징을 기재하세요."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Privacy Checklist Agreement */}
          <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2.5">
            <input
              type="checkbox"
              id="privacy-chk"
              checked={privacyAgreed}
              onChange={(e) => setPrivacyAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 text-blue-600 rounded border-amber-300 focus:ring-blue-500"
            />
            <label htmlFor="privacy-chk" className="text-xs text-amber-900 leading-relaxed font-medium cursor-pointer">
              [개인정보 보호 서약] 신분증 번호, 금융정보, 얼굴 등 민감 개인정보가 공개 게시판에 노출되지 않도록 마스킹 처리를 완료하였음을 확인합니다.
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!privacyAgreed}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/30 transition-all hover:scale-[1.02] flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              분실물 즉시 등록하기
            </button>
          </div>
        </form>
      </div>

      {/* Embedded Modal Mask Editor if open */}
      {isMaskEditorOpen && rawImage && (
        <div className="fixed inset-0 z-60 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <ImageMaskEditor
            imageSrc={rawImage}
            onSave={handleSaveMaskedImage}
            onCancel={() => setIsMaskEditorOpen(false)}
          />
        </div>
      )}
    </div>
  );
};
