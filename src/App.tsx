import {useEffect, useRef, useState} from 'react';
import {
  ArrowDown,
  Check,
  Copy,
  ExternalLink,
  ImageOff,
  MapPin,
  Volume2,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CARD_CHARACTER_IMAGE,
  EXPERIENCE_DATA,
  EXTERNAL_PURCHASE_URL,
  GOOGLE_FORM_APPLY_URL,
  HARDWARE_IMAGE,
  OPEN_GRAPH_DATA,
  PEN_LINEUP_IMAGE,
  PRODUCT_DATA,
  VisualAsset,
  isValidHttpsUrl,
} from './config/siteConfig';
import {BeforeAfterComparison} from './components/BeforeAfterComparison';
import {BackgroundMusicBar} from './components/BackgroundMusicBar';
import {TypingHeadline} from './components/TypingHeadline';
import {FlipMenuCards} from './components/FlipMenuCards';
import {ExperienceLocationModal} from './components/ExperienceLocationModal';

function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  target.focus({preventScroll: true});
}

interface AssetImageProps {
  asset: VisualAsset;
  maxHeightClass: string;
  onInspect: (asset: VisualAsset) => void;
}

function AssetImageFrame({
  asset,
  maxHeightClass,
  onInspect,
}: AssetImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={asset.fallbackText}
        className="w-full py-12 px-4 flex flex-col items-center justify-center gap-3 text-center"
      >
        <div className="w-11 h-11 rounded-xl bg-[#faf7f0] border border-[#e4dccf] flex items-center justify-center text-[#6c6258]">
          <ImageOff className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm sm:text-base font-semibold text-[#1f1a16]">
          {asset.fallbackText}
        </p>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onInspect(asset)}
      aria-label={`${asset.title} 크게 보기`}
      className="group relative w-full flex items-center justify-center cursor-zoom-in focus-visible:rounded-xl"
    >
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`block w-auto h-auto max-w-full ${maxHeightClass} object-contain transition-transform duration-200 group-hover:scale-[1.015]`}
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2 right-2 w-9 h-9 rounded-lg bg-[#fffdf9]/90 border border-[#e4dccf] flex items-center justify-center text-[#4e463e] opacity-85 group-hover:opacity-100 transition-opacity"
      >
        <ZoomIn className="w-4 h-4" />
      </span>
    </button>
  );
}

const DEMO_TAP_PHRASES = [
  '“톡! 반가워요, 톡톡펜 친구!”',
  '“톡! 구름 별 캐릭터 소리가 재생되었어요.”',
  '“톡! 한 번 더 누르면 반복해서 들을 수 있어요.”',
] as const;

export default function App() {
  const [ogImageFailed, setOgImageFailed] = useState(false);
  const [activeAsset, setActiveAsset] = useState<VisualAsset | null>(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const [ogMeta, setOgMeta] = useState({
    siteName: OPEN_GRAPH_DATA.siteName as string,
    title: OPEN_GRAPH_DATA.title as string,
    description: OPEN_GRAPH_DATA.description as string,
    image: OPEN_GRAPH_DATA.image as string,
    imageAlt: OPEN_GRAPH_DATA.imageAlt as string,
    url: '',
    host: '',
  });
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const locationTriggerRef = useRef<HTMLElement | null>(null);

  const openLocationModal = (trigger: HTMLElement | null) => {
    locationTriggerRef.current = trigger;
    setIsLocationModalOpen(true);
  };

  const purchaseHref = EXTERNAL_PURCHASE_URL.trim();
  const hasValidPurchaseUrl = isValidHttpsUrl(purchaseHref);
  const applyFormHref = GOOGLE_FORM_APPLY_URL.trim();
  const hasValidApplyFormUrl = isValidHttpsUrl(applyFormHref);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    if (!document.querySelector('link[rel="canonical"]')) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = currentUrl;
      document.head.appendChild(link);
    }
    if (!document.querySelector('meta[property="og:url"]')) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      meta.content = currentUrl;
      document.head.appendChild(meta);
    }

    const readMeta = (property: string, fallback: string) =>
      document
        .querySelector(`meta[property="${property}"]`)
        ?.getAttribute('content') || fallback;

    setOgMeta({
      siteName: readMeta('og:site_name', OPEN_GRAPH_DATA.siteName),
      title: readMeta('og:title', OPEN_GRAPH_DATA.title),
      description: readMeta('og:description', OPEN_GRAPH_DATA.description),
      image: readMeta('og:image', OPEN_GRAPH_DATA.image),
      imageAlt: readMeta('og:image:alt', OPEN_GRAPH_DATA.imageAlt),
      url: readMeta('og:url', currentUrl),
      host: window.location.host,
    });
  }, []);

  const handleCopyShareUrl = async () => {
    const targetUrl =
      ogMeta.url || window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    } catch {
      setCopyStatus('failed');
      window.setTimeout(() => setCopyStatus('idle'), 2500);
    }
  };

  const openLightbox = (asset: VisualAsset) => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setActiveAsset(asset);
  };

  const closeLightbox = () => {
    setActiveAsset(null);
    previousFocusRef.current?.focus();
  };

  useEffect(() => {
    if (!activeAsset) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeAsset]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f0] text-[#1f1a16]">
      {/* 상단 바 */}
      <header className="sticky top-0 z-30 w-full border-b border-[#e4dccf] bg-[#faf7f0]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#1f1a16] whitespace-nowrap shrink-0">
            톡톡펜 제품·체험 안내
          </h1>
          <span className="text-xs sm:text-sm font-medium text-[#6c6258] whitespace-nowrap shrink-0">
            연습용 시범 사이트
          </span>
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* 1. 첫 화면 (Hero) */}
        <section
          aria-labelledby="hero-heading"
          className="mx-auto max-w-5xl px-4 sm:px-6 pt-6 pb-12 sm:pt-12 sm:pb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 md:items-center gap-7 md:gap-10">
            {/* 첫 화면 왼편: 디자인 시안 / 실사 렌더링 비교 */}
            <div className="md:col-span-6 flex justify-center">
              <BeforeAfterComparison />
            </div>

            {/* 헤드라인 & 지정 순서 버튼 */}
            <div className="md:col-span-6 flex flex-col items-start">
              <p className="text-xs sm:text-sm font-medium text-[#6c6258] mb-3">
                {PRODUCT_DATA.name} · {PRODUCT_DATA.modelName}
              </p>

              <TypingHeadline
                id="hero-heading"
                text="톡톡펜을 체험하고 그 편리함으로 들어오세요"
                charIntervalMs={120}
                pauseAfterCompleteMs={2000}
                className="text-2xl sm:text-4xl font-bold leading-snug sm:leading-tight tracking-tight text-[#1f1a16] mb-6"
              />

              <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-7">
                <button
                  type="button"
                  onClick={() => scrollToSection('experience')}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#c2410c] hover:bg-[#9a3412] active:scale-[0.99] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>체험 안내 보기</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('product')}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#fffdf9] hover:bg-[#f3ede2] active:scale-[0.99] text-[#1f1a16] border border-[#cfc5b5] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>제품 살펴보기</span>
                </button>
              </div>

              {/* 4종 3D 뒤집기 메뉴 카드 & 배경음악 바 */}
              <FlipMenuCards />
              <BackgroundMusicBar />
            </div>
          </div>
        </section>

        {/* 구분선 */}
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="border-t border-[#e4dccf]" />
        </div>

        {/* 2. 체험 안내 섹션 */}
        <section
          id="experience"
          tabIndex={-1}
          aria-labelledby="experience-heading"
          className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 scroll-mt-16 focus:outline-none"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-6">
            <h2
              id="experience-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#1f1a16]"
            >
              체험 안내
            </h2>
            <span className="text-xs sm:text-sm font-medium text-[#6c6258]">
              시범용 가상 정보
            </span>
          </div>

          <div className="rounded-2xl bg-[#fffdf9] border border-[#e4dccf] p-5 sm:p-8">
            <div className="pb-5 mb-6 border-b border-[#e4dccf]">
              <p className="text-xs font-medium text-[#6c6258] mb-1.5">
                체험 이름
              </p>
              <h3 className="text-lg sm:text-2xl font-bold text-[#1f1a16]">
                {EXPERIENCE_DATA.title}
              </h3>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {EXPERIENCE_DATA.details.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <dt className="text-sm font-semibold text-[#c2410c]">
                    {item.label}
                  </dt>
                  <dd className="text-[15px] sm:text-base leading-relaxed text-[#2d2620]">
                    <p>{item.value}</p>
                    {item.label === '체험 장소' && (
                      <button
                        type="button"
                        onClick={(event) =>
                          openLocationModal(event.currentTarget)
                        }
                        className="mt-2.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#f3ede2] hover:bg-[#ebe2d2] border border-[#cfc5b5] text-xs sm:text-sm font-semibold text-[#1f1a16] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MapPin
                          className="w-4 h-4 text-[#c2410c] shrink-0"
                          aria-hidden="true"
                        />
                        <span>체험 장소 안내 · 네이버 지도</span>
                      </button>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 체험 비주얼 프리뷰: 캐릭터 카드 & 사운드 펜 레퍼런스 */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 캐릭터 카드 인터랙티브 프리뷰 */}
            <div className="rounded-2xl bg-[#fffdf9] border border-[#e4dccf] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="pb-3 border-b border-[#e4dccf]">
                <p className="text-xs font-medium text-[#6c6258] mb-1">
                  체험 카드 미리보기 · 시범 화면
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#1f1a16]">
                  {CARD_CHARACTER_IMAGE.title}
                </h3>
              </div>

              <div className="py-2 flex items-center justify-center min-h-[190px]">
                <AssetImageFrame
                  asset={CARD_CHARACTER_IMAGE}
                  maxHeightClass="max-h-[180px]"
                  onInspect={openLightbox}
                />
              </div>

              <div className="pt-3 border-t border-[#e4dccf] flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setTapCount((prev) => prev + 1)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#f3ede2] hover:bg-[#ebe2d2] text-sm font-semibold text-[#1f1a16] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Volume2
                    className="w-4 h-4 text-[#c2410c] shrink-0"
                    aria-hidden="true"
                  />
                  <span>그림 카드 톡 눌러보기 (시범 동작)</span>
                </button>
                <p className="text-xs sm:text-sm text-[#4e463e] min-h-[20px]">
                  {tapCount > 0
                    ? DEMO_TAP_PHRASES[(tapCount - 1) % DEMO_TAP_PHRASES.length]
                    : CARD_CHARACTER_IMAGE.caption}
                </p>
              </div>
            </div>

            {/* 사운드 펜 라인업 참고 이미지 */}
            <div className="rounded-2xl bg-[#fffdf9] border border-[#e4dccf] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="pb-3 border-b border-[#e4dccf]">
                <p className="text-xs font-medium text-[#6c6258] mb-1">
                  체험 기기 참고 · 시범 화면
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#1f1a16]">
                  {PEN_LINEUP_IMAGE.title}
                </h3>
              </div>

              <div className="py-2 flex items-center justify-center min-h-[190px]">
                <AssetImageFrame
                  asset={PEN_LINEUP_IMAGE}
                  maxHeightClass="max-h-[180px]"
                  onInspect={openLightbox}
                />
              </div>

              <p className="pt-3 border-t border-[#e4dccf] text-xs sm:text-sm text-[#4e463e] leading-relaxed">
                {PEN_LINEUP_IMAGE.caption}
              </p>
            </div>
          </div>
        </section>

        {/* 구분선 */}
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="border-t border-[#e4dccf]" />
        </div>

        {/* 3. 제품 소개 섹션 */}
        <section
          id="product"
          tabIndex={-1}
          aria-labelledby="product-heading"
          className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 scroll-mt-16 focus:outline-none"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-6">
            <h2
              id="product-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#1f1a16]"
            >
              제품 소개
            </h2>
            <span className="text-xs sm:text-sm font-medium text-[#6c6258]">
              시범용 가상 정보
            </span>
          </div>

          <div className="rounded-2xl bg-[#fffdf9] border border-[#e4dccf] p-5 sm:p-8 space-y-8">
            <div className="pb-5 border-b border-[#e4dccf] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <p className="text-xs font-medium text-[#6c6258] mb-1">
                  모델명
                </p>
                <h3 className="text-lg sm:text-2xl font-bold text-[#1f1a16]">
                  {PRODUCT_DATA.modelName}
                </h3>
              </div>
              <p className="text-sm text-[#6c6258]">
                제품명 · {PRODUCT_DATA.name}
              </p>
            </div>

            {/* 하드웨어 다각도 디자인 쇼케이스 */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#1f1a16]">
                  {HARDWARE_IMAGE.title}
                </p>
                <span className="text-xs text-[#6c6258]">
                  {HARDWARE_IMAGE.caption}
                </span>
              </div>
              <div className="py-2 flex items-center justify-center">
                <AssetImageFrame
                  asset={HARDWARE_IMAGE}
                  maxHeightClass="max-h-[340px]"
                  onInspect={openLightbox}
                />
              </div>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-6 border-t border-[#e4dccf]">
              {PRODUCT_DATA.features.map((feature, index) => (
                <li key={feature} className="flex flex-col gap-2">
                  <span className="font-display-num text-sm font-bold text-[#c2410c]">
                    0{index + 1}
                  </span>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#2d2620]">
                    {feature}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* 제품 소개 아래: 왼쪽 구매처 보기 & 오른쪽 끝 체험 신청하기 */}
          <div className="mt-6 rounded-2xl bg-[#f3ede2] border border-[#e4dccf] p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {hasValidPurchaseUrl ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <a
                  href={purchaseHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-[#c2410c] hover:bg-[#9a3412] active:scale-[0.99] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>구매처 보기</span>
                  <ExternalLink
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (새 탭에서 열림)</span>
                </a>
                <p className="text-sm sm:text-[15px] text-[#4e463e] leading-relaxed">
                  연결 테스트용 예시 페이지가 열립니다.
                </p>
              </div>
            ) : (
              <p className="text-base font-semibold text-[#4e463e]">
                구매처 링크를 준비 중입니다.
              </p>
            )}

            {hasValidApplyFormUrl ? (
              <a
                href={applyFormHref}
                target="_blank"
                rel="noopener noreferrer"
                className="md:ml-auto min-h-[48px] px-5 py-3 rounded-xl bg-[#fffdf9] hover:bg-[#faf7f0] active:scale-[0.99] text-[#1f1a16] border border-[#cfc5b5] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>체험 신청하기</span>
                <ExternalLink
                  className="w-4 h-4 text-[#c2410c] shrink-0"
                  aria-hidden="true"
                />
                <span className="sr-only"> (새 탭에서 구글폼 열림)</span>
              </a>
            ) : (
              <p className="md:ml-auto text-sm font-semibold text-[#4e463e]">
                신청 링크를 준비 중입니다.
              </p>
            )}
          </div>
        </section>

        {/* 구분선 */}
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="border-t border-[#e4dccf]" />
        </div>

        {/* 4. 오픈 그래프 공유 카드 미리보기 */}
        <section
          id="open-graph-preview"
          aria-labelledby="og-heading"
          className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-6">
            <h2
              id="og-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#1f1a16]"
            >
              공유 미리보기
            </h2>
            <span className="text-xs sm:text-sm font-medium text-[#6c6258]">
              Open Graph 카드
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 md:items-center">
            {/* 실제 SNS 링크 공유 카드 형태 */}
            <article className="md:col-span-7 rounded-2xl bg-[#fffdf9] border border-[#e4dccf] overflow-hidden">
              <div className="bg-[#f3ede2] border-b border-[#e4dccf] p-3 sm:p-4 flex items-center justify-center">
                {ogImageFailed ? (
                  <div
                    role="img"
                    aria-label={ogMeta.imageAlt}
                    className="py-12 px-4 flex flex-col items-center justify-center gap-2 text-center"
                  >
                    <ImageOff
                      className="w-5 h-5 text-[#6c6258]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#1f1a16]">
                      톡톡펜 대표 공유 이미지
                    </span>
                  </div>
                ) : (
                  <img
                    src={ogMeta.image}
                    alt={ogMeta.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setOgImageFailed(true)}
                    className="block w-auto h-auto max-w-full max-h-[240px] object-contain"
                  />
                )}
              </div>

              <div className="p-4 sm:p-5 space-y-1.5">
                <p className="text-xs font-medium text-[#6c6258] truncate">
                  {ogMeta.host || 'toktokpen'} · {ogMeta.siteName}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#1f1a16] leading-snug">
                  {ogMeta.title}
                </h3>
                <p className="text-sm text-[#4e463e] leading-relaxed">
                  {ogMeta.description}
                </p>
              </div>
            </article>

            {/* 공유 안내 및 링크 복사 */}
            <div className="md:col-span-5 flex flex-col items-start gap-4">
              <p className="text-sm sm:text-[15px] text-[#4e463e] leading-relaxed">
                카카오톡이나 SNS에 이 페이지 주소를 공유하면 왼쪽과 같은 오픈
                그래프 미리보기 카드가 표시됩니다.
              </p>

              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#fffdf9] hover:bg-[#f3ede2] active:scale-[0.99] text-[#1f1a16] border border-[#cfc5b5] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copyStatus === 'copied' ? (
                  <Check
                    className="w-4 h-4 text-[#c2410c] shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {copyStatus === 'copied'
                    ? '주소가 복사되었습니다'
                    : '페이지 링크 복사'}
                </span>
              </button>

              {copyStatus === 'failed' && (
                <p className="text-xs text-[#c2410c]">
                  브라우저 주소창에서 주소를 직접 복사해 주세요.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 하단 푸터 */}
      <footer className="w-full border-t border-[#e4dccf] bg-[#f3ede2]/70">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-[#6c6258]">
          <p className="font-semibold text-[#4e463e]">연습용 예시 페이지</p>
          <p>제품 사양과 체험 정보는 시범용으로 구성했습니다.</p>
        </div>
      </footer>

      {/* 이미지 크게 보기 모달 */}
      {activeAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#1f1a16]/70 backdrop-blur-xs p-4 flex items-center justify-center"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#faf7f0] border border-[#e4dccf] p-4 sm:p-6 flex flex-col gap-4 max-h-[90vh]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="lightbox-title"
                  className="text-base sm:text-lg font-bold text-[#1f1a16]"
                >
                  {activeAsset.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6c6258] mt-0.5">
                  {activeAsset.caption}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="이미지 크게 보기 닫기"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-[#fffdf9] hover:bg-[#f3ede2] border border-[#e4dccf] flex items-center justify-center text-[#1f1a16] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="py-2 flex items-center justify-center overflow-hidden">
              <img
                src={activeAsset.src}
                alt={activeAsset.alt}
                referrerPolicy="no-referrer"
                className="w-auto h-auto max-w-full max-h-[65vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
      <ExperienceLocationModal
        isOpen={isLocationModalOpen}
        onClose={() => {
          setIsLocationModalOpen(false);
          locationTriggerRef.current?.focus();
        }}
      />
    </div>
  );
}
