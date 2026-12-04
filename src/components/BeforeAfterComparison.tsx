import {useRef, useState} from 'react';
import {ImageOff, MoveHorizontal} from 'lucide-react';
import {COMPARISON_IMAGES} from '../config/siteConfig';

const PRESET_SPLITS = [
  {label: '디자인 시안만', value: 100},
  {label: '50 : 50 비교', value: 50},
  {label: '실제 완성품만', value: 0},
] as const;

export function BeforeAfterComparison() {
  const [split, setSplit] = useState(50);
  const [beforeFailed, setBeforeFailed] = useState(false);
  const [afterFailed, setAfterFailed] = useState(false);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLButtonElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const updateSplit = (nextValue: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(nextValue)));
    setSplit(clamped);
  };

  const updateSplitFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) {
      return;
    }
    updateSplit(((clientX - rect.left) / rect.width) * 100);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== null || event.button !== 0) {
      return;
    }
    activePointerIdRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    handleRef.current?.focus({preventScroll: true});
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== activePointerIdRef.current) {
      return;
    }
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerId === activePointerIdRef.current) {
      activePointerIdRef.current = null;
    }
  };

  const handleSliderKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    const keyMap: Record<string, number> = {
      ArrowLeft: split - 5,
      ArrowRight: split + 5,
      Home: 0,
      End: 100,
    };

    if (event.key in keyMap) {
      event.preventDefault();
      updateSplit(keyMap[event.key]);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-[#fffdf9] border border-[#e4dccf] p-3.5 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-3">
        <p className="text-xs font-semibold text-[#c2410c]">
          CONCEPT TO REALITY
        </p>
        <p className="text-xs text-[#6c6258]">미래형 스포츠 쿠페 디자인 비교</p>
      </div>

      {/* 비교 프레임 */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
        className="relative aspect-[16/9] w-full rounded-xl overflow-hidden isolate bg-[#f3ede2] border border-[#e4dccf] touch-none select-none cursor-ew-resize"
      >
        {/* 실제 완성품 (After) */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#f3ede2]">
          {afterFailed ? (
            <div className="flex flex-col items-center justify-center gap-2 px-4 text-center text-[#4e463e]">
              <ImageOff className="w-5 h-5 text-[#6c6258]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium">
                {COMPARISON_IMAGES.after.fallbackText}
              </span>
            </div>
          ) : (
            <img
              src={COMPARISON_IMAGES.after.src}
              alt={COMPARISON_IMAGES.after.alt}
              draggable={false}
              onError={() => setAfterFailed(true)}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          )}
        </div>

        {/* 디자인 시안 (Before, clip-path 적용) */}
        <div
          style={{clipPath: `inset(0 ${100 - split}% 0 0)`}}
          className="absolute inset-0 flex items-center justify-center bg-[#f6f3ee]"
        >
          {beforeFailed ? (
            <div className="flex flex-col items-center justify-center gap-2 px-4 text-center text-[#4e463e]">
              <ImageOff className="w-5 h-5 text-[#6c6258]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium">
                {COMPARISON_IMAGES.before.fallbackText}
              </span>
            </div>
          ) : (
            <img
              src={COMPARISON_IMAGES.before.src}
              alt={COMPARISON_IMAGES.before.alt}
              draggable={false}
              onError={() => setBeforeFailed(true)}
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          )}
        </div>

        {/* 중앙 분할선 */}
        <div
          aria-hidden="true"
          style={{left: `${split}%`}}
          className="absolute top-0 bottom-0 w-[2.5px] -translate-x-1/2 bg-[#fffdf9] shadow-[0_0_8px_rgba(31,26,22,0.35)] pointer-events-none"
        />

        {/* 코너 라벨 */}
        {split >= 15 && (
          <span className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 px-2.5 py-1 rounded-md bg-[#1f1a16]/85 text-white text-[11px] sm:text-xs font-semibold pointer-events-none">
            {COMPARISON_IMAGES.before.label}
          </span>
        )}
        {split <= 85 && (
          <span className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 px-2.5 py-1 rounded-md bg-[#c2410c] text-white text-[11px] sm:text-xs font-semibold pointer-events-none">
            {COMPARISON_IMAGES.after.label}
          </span>
        )}

        {/* 드래그 핸들 */}
        <button
          ref={handleRef}
          type="button"
          role="slider"
          aria-label="디자인과 실물 비교 조절"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={split}
          aria-valuetext={`디자인 ${split}%, 실사 ${100 - split}%`}
          onKeyDown={handleSliderKeyDown}
          style={{left: `${split}%`}}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#c2410c] bg-[#fffdf9] text-[#c2410c] shadow-md flex items-center justify-center cursor-ew-resize z-10"
        >
          <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* 범위 슬라이더 */}
      <div className="mt-4">
        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#1f1a16]">
          <label htmlFor="hero-comparison-range">비교 비율 조절</label>
          <output
            htmlFor="hero-comparison-range"
            className="font-display-num text-xs text-[#4e463e]"
          >
            디자인 {split}% · 실사 {100 - split}%
          </output>
        </div>

        <input
          id="hero-comparison-range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={split}
          onChange={(event) => updateSplit(Number(event.target.value))}
          className="w-full mt-2 mb-3 accent-[#c2410c] cursor-pointer"
        />

        <div className="grid grid-cols-3 gap-2">
          {PRESET_SPLITS.map((preset) => {
            const isPressed = split === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                aria-pressed={isPressed}
                onClick={() => updateSplit(preset.value)}
                className={`min-h-[44px] px-1.5 py-2 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isPressed
                    ? 'bg-[#c2410c]/10 border-[#c2410c] text-[#9a3412]'
                    : 'bg-[#faf7f0] hover:bg-[#f3ede2] border-[#cfc5b5] text-[#1f1a16]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-[11px] sm:text-xs text-[#6c6258] leading-relaxed">
        ※ 실제 완성품 표기는 비교용이며, 실사 스타일의 콘셉트 렌더링입니다.
      </p>
    </div>
  );
}
