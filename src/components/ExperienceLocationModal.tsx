import {useEffect, useRef, useState} from 'react';
import {Check, Copy, ExternalLink, MapPin, X} from 'lucide-react';
import {EXPERIENCE_LOCATION} from '../config/siteConfig';

interface ExperienceLocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExperienceLocationModal({
  isOpen,
  onClose,
}: ExperienceLocationModalProps) {
  const [addressCopied, setAddressCopied] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setAddressCopied('idle');
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EXPERIENCE_LOCATION.address);
      setAddressCopied('copied');
      window.setTimeout(() => setAddressCopied('idle'), 2200);
    } catch {
      setAddressCopied('failed');
      window.setTimeout(() => setAddressCopied('idle'), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1f1a16]/70 backdrop-blur-xs p-4 flex items-center justify-center"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-[#faf7f0] border border-[#e4dccf] p-5 sm:p-6 flex flex-col gap-4 max-h-[90vh] overflow-y-auto shadow-xl"
      >
        {/* 상단 제목 & 닫기 */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#c2410c]">
              체험 장소 안내
            </p>
            <h3
              id="location-modal-title"
              className="text-lg sm:text-xl font-bold text-[#1f1a16] mt-0.5"
            >
              {EXPERIENCE_LOCATION.studioName}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="체험 장소 안내 창 닫기"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-[#fffdf9] hover:bg-[#f3ede2] border border-[#e4dccf] flex items-center justify-center text-[#1f1a16] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* 네이버 지도 연동 안내 카드 */}
        <a
          href={EXPERIENCE_LOCATION.naverMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block rounded-xl bg-[#f3ede2] border border-[#e4dccf] overflow-hidden hover:border-[#04783A]/60 transition-colors"
        >
          <div className="relative h-40 w-full bg-[#efe7d8] flex items-center justify-center overflow-hidden">
            {/* 미니 약도 패턴 */}
            <svg
              viewBox="0 0 360 160"
              fill="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <rect width="360" height="160" fill="#efe7d8" />
              <path
                d="M0 44 H360 M0 118 H360 M84 0 V160 M262 0 V160"
                stroke="#e2d7c3"
                strokeWidth="12"
              />
              <path
                d="M0 84 Q165 76 360 92"
                stroke="#fffdf9"
                strokeWidth="18"
                strokeLinecap="round"
              />
              <rect
                x="116"
                y="24"
                width="128"
                height="42"
                rx="8"
                fill="#fffdf9"
                stroke="#cfc5b5"
              />
              <text
                x="180"
                y="49"
                textAnchor="middle"
                fill="#4e463e"
                fontSize="12"
                fontWeight="700"
              >
                계원대학로 28 · 305호
              </text>
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-end pb-4 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#04783A] text-white text-xs font-bold shadow-sm group-hover:scale-[1.02] transition-transform">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>네이버 지도 바로 열기</span>
              </span>
            </div>
          </div>
        </a>

        {/* 주소 정보 및 복사 */}
        <div className="rounded-xl bg-[#fffdf9] border border-[#e4dccf] p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#6c6258]">체험 주소지</p>
              <p className="text-sm sm:text-base font-bold text-[#1f1a16] mt-0.5 break-keep">
                {EXPERIENCE_LOCATION.address}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyAddress}
              className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#f3ede2] hover:bg-[#e8dfd0] border border-[#cfc5b5] text-xs font-semibold text-[#1f1a16] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              {addressCopied === 'copied' ? (
                <Check
                  className="w-3.5 h-3.5 text-[#04783A]"
                  aria-hidden="true"
                />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{addressCopied === 'copied' ? '복사됨' : '주소 복사'}</span>
            </button>
          </div>

          <p className="text-xs text-[#4e463e] leading-relaxed pt-2 border-t border-[#e4dccf]">
            {EXPERIENCE_LOCATION.guideNote}
          </p>
        </div>

        {/* 하단 버튼 */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <a
            href={EXPERIENCE_LOCATION.naverMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#04783A] hover:bg-[#03612e] text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>네이버 지도에서 보기</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sr-only"> (새 탭에서 열림)</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#fffdf9] hover:bg-[#f3ede2] border border-[#cfc5b5] text-sm sm:text-base font-semibold text-[#1f1a16] transition-colors cursor-pointer whitespace-nowrap"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
