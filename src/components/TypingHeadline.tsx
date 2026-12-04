import {useEffect, useState} from 'react';

interface TypingHeadlineProps {
  text: string;
  id?: string;
  className?: string;
  charIntervalMs?: number;
  pauseAfterCompleteMs?: number;
}

export function TypingHeadline({
  text,
  id,
  className = '',
  charIntervalMs = 120,
  pauseAfterCompleteMs = 2000,
}: TypingHeadlineProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(media.matches);
    syncPreference();
    media.addEventListener('change', syncPreference);
    return () => media.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(text.length);
      return;
    }

    let timeoutId: number;

    if (visibleCount < text.length) {
      timeoutId = window.setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, charIntervalMs);
    } else {
      timeoutId = window.setTimeout(() => {
        setVisibleCount(0);
      }, pauseAfterCompleteMs);
    }

    return () => window.clearTimeout(timeoutId);
  }, [
    visibleCount,
    text.length,
    charIntervalMs,
    pauseAfterCompleteMs,
    prefersReducedMotion,
  ]);

  const displayedText = prefersReducedMotion
    ? text
    : text.slice(0, visibleCount);

  return (
    <h2 id={id} aria-label={text} className={`grid w-full ${className}`}>
      {/* 전체 문구 높이를 미리 확보해 글자가 늘어나도 아래 요소가 밀리지 않음 */}
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 invisible select-none pointer-events-none"
      >
        {text}|
      </span>

      <span aria-hidden="true" className="col-start-1 row-start-1">
        {displayedText}
        <span className="typing-cursor inline-block text-[#c2410c] font-normal">
          |
        </span>
      </span>
    </h2>
  );
}
