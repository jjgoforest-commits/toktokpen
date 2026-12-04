import {useRef, useState} from 'react';
import {MENU_FLIP_CARDS, MenuFlipCardItem} from '../config/siteConfig';

function CardFrontIcon({id}: {id: MenuFlipCardItem['id']}) {
  switch (id) {
    case 'gd-glow-pen':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-8 h-8 text-[#c2410c]"
          aria-hidden="true"
        >
          <path d="M22 6l8 8-14 14H8v-8L22 6z" />
          <path d="M18 10l8 8" />
          <path d="M9 6v3M6 9h3M12 4l1 2" />
        </svg>
      );
    case 'gajapang-pen':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-8 h-8 text-[#c2410c]"
          aria-hidden="true"
        >
          <rect x="13" y="6" width="10" height="20" rx="5" />
          <path d="M16 26l2 5 2-5" />
          <path d="M7 13a7 7 0 0 0 0 8M29 13a7 7 0 0 1 0 8" />
        </svg>
      );
    case 'rainbow-pen':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-8 h-8 text-[#c2410c]"
          aria-hidden="true"
        >
          <path d="M6 23a12 12 0 0 1 24 0" />
          <path d="M10 23a8 8 0 0 1 16 0" />
          <path d="M14 23a4 4 0 0 1 8 0" />
          <path d="M18 25v6" />
        </svg>
      );
    case 'experience-cards':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-8 h-8 text-[#c2410c]"
          aria-hidden="true"
        >
          <rect x="6" y="10" width="18" height="20" rx="3" />
          <path d="M12 6h15a3 3 0 0 1 3 3v17" />
          <path d="M12 18h6M12 23h4" />
        </svg>
      );
  }
}

function FlipMenuCard({item}: {item: MenuFlipCardItem}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const lastPointerTypeRef = useRef<string>('');

  const fullTitle = item.subName ? `${item.name} / ${item.subName}` : item.name;

  return (
    <button
      type="button"
      aria-pressed={isFlipped}
      aria-label={`${fullTitle} 카드 뒤집기, ${item.description}, ${item.price}`}
      onPointerDown={(event) => {
        lastPointerTypeRef.current = event.pointerType;
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          setIsFlipped(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          setIsFlipped(false);
        }
      }}
      onClick={() => {
        if (lastPointerTypeRef.current !== 'mouse') {
          setIsFlipped((prev) => !prev);
        }
        lastPointerTypeRef.current = '';
      }}
      className="flip-card-scene w-full h-[146px] sm:h-[154px] text-center cursor-pointer focus-visible:rounded-xl"
    >
      <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
        {/* 앞면: 큰 아이콘과 메뉴명 */}
        <div className="flip-card-face rounded-xl bg-[#fffdf9] border border-[#e4dccf] p-2.5 flex flex-col items-center justify-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-[#faf7f0] border border-[#e4dccf] flex items-center justify-center shrink-0">
            <CardFrontIcon id={item.id} />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs sm:text-[13px] font-bold text-[#1f1a16] leading-tight">
              {item.name}
            </span>
            {item.subName && (
              <span className="text-[11px] font-semibold text-[#6c6258] leading-tight mt-0.5">
                {item.subName}
              </span>
            )}
          </div>
        </div>

        {/* 뒷면: 메뉴명, 한 줄 설명, 가격 */}
        <div className="flip-card-face flip-card-back rounded-xl bg-[#f3ede2] border border-[#c2410c]/50 p-2.5 flex flex-col items-center justify-between text-center">
          <span className="text-xs font-bold text-[#1f1a16] leading-tight">
            {item.subName ? `${item.name} (${item.subName})` : item.name}
          </span>
          <p className="text-[11px] text-[#4e463e] leading-snug break-keep">
            {item.description}
          </p>
          <span className="font-display-num text-xs sm:text-[13px] font-bold text-[#c2410c] whitespace-nowrap">
            {item.price}
          </span>
        </div>
      </div>
    </button>
  );
}

export function FlipMenuCards() {
  return (
    <div className="w-full pt-5 border-t border-[#e4dccf]">
      <p className="text-xs font-medium text-[#6c6258] mb-2.5">
        라인업 메뉴 카드 (마우스를 올리거나 눌러서 확인하세요)
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {MENU_FLIP_CARDS.map((item) => (
          <FlipMenuCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
