import {useEffect, useRef, useState} from 'react';
import {Volume2, VolumeX} from 'lucide-react';
import {BACKGROUND_MUSIC} from '../config/siteConfig';

export function BackgroundMusicBar() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    audio.volume = 0.45;
    let cancelled = false;

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const tryPlay = async () => {
      if (cancelled || userPausedRef.current) {
        return;
      }
      try {
        await audio.play();
        if (!cancelled) {
          setIsPlaying(true);
          setNeedsGesture(false);
          cleanupListeners();
        }
      } catch {
        if (!cancelled && !userPausedRef.current) {
          setIsPlaying(false);
          setNeedsGesture(true);
        }
      }
    };

    function handleFirstInteraction(event: Event) {
      if (
        event.target instanceof Node &&
        buttonRef.current?.contains(event.target)
      ) {
        return;
      }
      if (userPausedRef.current) {
        cleanupListeners();
        return;
      }
      void tryPlay();
    }

    void tryPlay();

    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    return () => {
      cancelled = true;
      cleanupListeners();
      audio.pause();
    };
  }, []);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) {
      return;
    }

    if (audio.paused) {
      userPausedRef.current = false;
      try {
        await audio.play();
        setIsPlaying(true);
        setNeedsGesture(false);
      } catch {
        setIsPlaying(false);
        setNeedsGesture(true);
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      setNeedsGesture(false);
    }
  };

  const statusText = hasError
    ? '음악 재생 불가'
    : isPlaying
      ? '배경음악 켜짐'
      : needsGesture
        ? '배경음악 켜기'
        : '배경음악 꺼짐';

  const actionLabel = hasError ? '음원 없음' : isPlaying ? '끄기' : '켜기';

  return (
    <div className="w-full flex justify-end mt-3">
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC.src}
        loop
        preload="auto"
        playsInline
        onPlay={() => {
          setIsPlaying(true);
          setNeedsGesture(false);
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        disabled={hasError}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '배경음악 끄기' : '배경음악 켜기'}
        className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2.5 transition-colors ${
          hasError
            ? 'bg-[#f3ede2] border-[#e4dccf] text-[#6c6258] cursor-not-allowed'
            : isPlaying
              ? 'bg-[#fffdf9] hover:bg-[#f3ede2] border-[#c2410c]/50 text-[#1f1a16] cursor-pointer'
              : 'bg-[#fffdf9] hover:bg-[#f3ede2] border-[#cfc5b5] text-[#4e463e] cursor-pointer'
        }`}
      >
        {isPlaying ? (
          <Volume2
            className="w-4 h-4 text-[#c2410c] shrink-0"
            aria-hidden="true"
          />
        ) : (
          <VolumeX
            className="w-4 h-4 text-[#6c6258] shrink-0"
            aria-hidden="true"
          />
        )}

        <span className="whitespace-nowrap">{statusText}</span>

        <span
          aria-hidden="true"
          className={`px-2 py-0.5 rounded-md text-[11px] font-bold whitespace-nowrap ${
            isPlaying
              ? 'bg-[#c2410c] text-white'
              : 'bg-[#f3ede2] text-[#4e463e]'
          }`}
        >
          {actionLabel}
        </span>
      </button>
    </div>
  );
}
