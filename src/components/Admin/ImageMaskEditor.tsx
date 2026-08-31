import React, { useRef, useState, useEffect } from 'react';
import { ShieldAlert, Eraser, Undo, Check, EyeOff, Sparkles, HelpCircle, Layers } from 'lucide-react';

interface ImageMaskEditorProps {
  imageSrc: string;
  onSave: (maskedDataUrl: string) => void;
  onCancel: () => void;
}

type MaskType = 'blur' | 'blackout' | 'mosaic';

interface MaskRect {
  x: number;
  y: number;
  width: number;
  height: number;
  type: MaskType;
}

export const ImageMaskEditor: React.FC<ImageMaskEditorProps> = ({
  imageSrc,
  onSave,
  onCancel,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [masks, setMasks] = useState<MaskRect[]>([]);
  const [currentMaskType, setCurrentMaskType] = useState<MaskType>('blur');
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState<{ x: number; y: number } | null>(null);
  const [currentRect, setCurrentRect] = useState<MaskRect | null>(null);
  const [imageObj, setImageObj] = useState<HTMLImageElement | null>(null);

  // Load image
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImageObj(img);
    };
    img.src = imageSrc;
  }, [imageSrc]);

  // Render canvas
  useEffect(() => {
    if (!imageObj || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas dimensions to fit container while keeping aspect ratio
    const maxWidth = 640;
    const scale = Math.min(1, maxWidth / imageObj.width);
    canvas.width = imageObj.width * scale;
    canvas.height = imageObj.height * scale;

    // Draw base image
    ctx.drawImage(imageObj, 0, 0, canvas.width, canvas.height);

    // Apply all saved masks
    masks.forEach(mask => {
      applyMaskToContext(ctx, mask, canvas.width, canvas.height);
    });

    // Draw current active drawing rectangle
    if (currentRect && isDrawing) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(currentRect.x, currentRect.y, currentRect.width, currentRect.height);
      ctx.fillStyle = currentRect.type === 'blackout' ? 'rgba(0,0,0,0.8)' : 'rgba(59,130,246,0.3)';
      ctx.fillRect(currentRect.x, currentRect.y, currentRect.width, currentRect.height);
      ctx.setLineDash([]);
    }
  }, [imageObj, masks, currentRect, isDrawing]);

  const applyMaskToContext = (ctx: CanvasRenderingContext2D, mask: MaskRect, _cWidth: number, _cHeight: number) => {
    const x = Math.min(mask.x, mask.x + mask.width);
    const y = Math.min(mask.y, mask.y + mask.height);
    const w = Math.abs(mask.width);
    const h = Math.abs(mask.height);

    if (w <= 2 || h <= 2) return;

    if (mask.type === 'blackout') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);
    } else if (mask.type === 'mosaic') {
      // Pixelated mosaic
      const pixelSize = 8;
      try {
        const imgData = ctx.getImageData(x, y, w, h);
        const data = imgData.data;
        for (let py = 0; py < h; py += pixelSize) {
          for (let px = 0; px < w; px += pixelSize) {
            const redIndex = (py * w + px) * 4;
            const r = data[redIndex] || 120;
            const g = data[redIndex + 1] || 120;
            const b = data[redIndex + 2] || 120;
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.fillRect(x + px, y + py, pixelSize, pixelSize);
          }
        }
      } catch {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x, y, w, h);
      }
    } else {
      // Blur overlay
      ctx.save();
      ctx.fillStyle = 'rgba(200, 215, 235, 0.9)';
      ctx.filter = 'blur(6px)';
      ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
      ctx.restore();
      
      // Secondary soften layer
      ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, w, h);
    }
  };

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return { x: 0, y: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const coords = getCanvasCoords(e);
    setStartPos(coords);
    setIsDrawing(true);
    setCurrentRect({
      x: coords.x,
      y: coords.y,
      width: 0,
      height: 0,
      type: currentMaskType,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !startPos) return;
    const coords = getCanvasCoords(e);
    setCurrentRect({
      x: startPos.x,
      y: startPos.y,
      width: coords.x - startPos.x,
      height: coords.y - startPos.y,
      type: currentMaskType,
    });
  };

  const handleMouseUp = () => {
    if (isDrawing && currentRect) {
      if (Math.abs(currentRect.width) > 6 && Math.abs(currentRect.height) > 6) {
        setMasks(prev => [...prev, currentRect]);
      }
    }
    setIsDrawing(false);
    setStartPos(null);
    setCurrentRect(null);
  };

  const handleUndo = () => {
    setMasks(prev => prev.slice(0, -1));
  };

  const handleClearAll = () => {
    setMasks([]);
  };

  const handleApply = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/jpeg', 0.92);
    onSave(dataUrl);
  };

  // Quick Preset Handlers
  const applyPresetGuide = (preset: 'id_card' | 'credit_card' | 'phone_center') => {
    if (!canvasRef.current) return;
    const w = canvasRef.current.width;
    const h = canvasRef.current.height;

    if (preset === 'id_card') {
      // Mask photo area & resident registration number area
      const newMasks: MaskRect[] = [
        { x: w * 0.08, y: h * 0.25, width: w * 0.32, height: h * 0.55, type: 'blur' },
        { x: w * 0.45, y: h * 0.38, width: w * 0.48, height: h * 0.22, type: 'blackout' },
      ];
      setMasks(prev => [...prev, ...newMasks]);
    } else if (preset === 'credit_card') {
      // Mask 16 digits and CVV
      const newMasks: MaskRect[] = [
        { x: w * 0.15, y: h * 0.42, width: w * 0.7, height: h * 0.22, type: 'blackout' },
      ];
      setMasks(prev => [...prev, ...newMasks]);
    } else if (preset === 'phone_center') {
      // Mask phone screen center notification
      const newMasks: MaskRect[] = [
        { x: w * 0.2, y: h * 0.25, width: w * 0.6, height: h * 0.45, type: 'blur' },
      ];
      setMasks(prev => [...prev, ...newMasks]);
    }
  };

  return (
    <div id="image-mask-editor-container" className="flex flex-col bg-slate-900 text-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700 max-w-2xl w-full mx-auto">
      {/* Header */}
      <div className="bg-slate-800 px-5 py-4 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <EyeOff className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-100 flex items-center gap-1.5">
              민감 개인정보 보호 블러/마스킹 편집기
              <span className="text-xs font-normal px-2 py-0.5 bg-amber-500/20 text-amber-300 rounded-full border border-amber-500/30">
                보안 필수
              </span>
            </h3>
            <p className="text-xs text-slate-400">사진 위를 드래그하여 신분증 사진, 주민번호, 카드번호 등을 가려주세요.</p>
          </div>
        </div>
      </div>

      {/* Security Guidance Alert */}
      <div className="bg-amber-950/40 border-b border-amber-800/40 px-5 py-2.5 flex items-start gap-2.5 text-xs text-amber-200/90">
        <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1 leading-relaxed">
          <span className="font-semibold text-amber-300">내부 업로드 지침: </span>
          개인정보보호법에 의거하여 <strong>주민등록번호 뒷자리, 카드 CVC/전체번호, 증명사진 얼굴, 휴대폰 알림창 내용</strong>은 반드시 블러 또는 블랙박스로 가린 후 등록해야 합니다.
        </div>
      </div>

      {/* Editor Canvas Area */}
      <div className="p-4 bg-slate-950 flex flex-col items-center justify-center relative min-h-[300px]">
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
          className="max-w-full h-auto rounded-lg shadow-inner cursor-crosshair border border-slate-800 touch-none"
        />

        {masks.length === 0 && !isDrawing && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
            <div className="bg-slate-900/90 border border-slate-700 px-4 py-2 rounded-xl text-xs text-slate-300 shadow-lg flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              마우스나 손가락으로 가릴 영역을 드래그하세요
            </div>
          </div>
        )}
      </div>

      {/* Tools Toolbar */}
      <div className="p-4 bg-slate-850 bg-slate-800/90 border-t border-slate-700 space-y-3">
        {/* Mask Style Select */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-1.5 bg-slate-900 p-1 rounded-xl border border-slate-700">
            <button
              type="button"
              id="mask-tool-blur"
              onClick={() => setCurrentMaskType('blur')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentMaskType === 'blur'
                  ? 'bg-blue-600 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              소프트 블러
            </button>
            <button
              type="button"
              id="mask-tool-blackout"
              onClick={() => setCurrentMaskType('blackout')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentMaskType === 'blackout'
                  ? 'bg-slate-950 text-white border border-slate-600 shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="w-2.5 h-2.5 bg-black border border-white rounded-xs"></span>
              블랙박스 가림
            </button>
            <button
              type="button"
              id="mask-tool-mosaic"
              onClick={() => setCurrentMaskType('mosaic')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                currentMaskType === 'mosaic'
                  ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              모자이크
            </button>
          </div>

          {/* Quick Presets */}
          <div className="flex items-center space-x-1">
            <span className="text-[11px] text-slate-400 mr-1 flex items-center gap-0.5">
              <HelpCircle className="w-3 h-3" /> 빠른 적용:
            </span>
            <button
              type="button"
              onClick={() => applyPresetGuide('id_card')}
              className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-[11px] font-medium transition-colors"
            >
              신분증 규격
            </button>
            <button
              type="button"
              onClick={() => applyPresetGuide('credit_card')}
              className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-[11px] font-medium transition-colors"
            >
              카드번호
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
          <div className="flex items-center space-x-2">
            <button
              type="button"
              id="mask-undo-btn"
              onClick={handleUndo}
              disabled={masks.length === 0}
              className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:pointer-events-none text-slate-300 text-xs flex items-center gap-1 transition-colors"
            >
              <Undo className="w-3.5 h-3.5" />
              실행 취소 ({masks.length})
            </button>
            <button
              type="button"
              id="mask-clear-btn"
              onClick={handleClearAll}
              disabled={masks.length === 0}
              className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-40 disabled:pointer-events-none text-slate-300 text-xs flex items-center gap-1 transition-colors"
            >
              <Eraser className="w-3.5 h-3.5" />
              전체 초기화
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              id="mask-cancel-btn"
              onClick={onCancel}
              className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold transition-colors"
            >
              취소
            </button>
            <button
              type="button"
              id="mask-save-btn"
              onClick={handleApply}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-900/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Check className="w-4 h-4" />
              블러 적용 완료
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
