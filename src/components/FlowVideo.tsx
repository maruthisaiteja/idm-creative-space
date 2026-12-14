import React, { useEffect, useRef, useState } from 'react';

interface FlowVideoProps {
  src: string;
  poster?: string;
  ariaLabel?: string;
  priority?: boolean;
  active?: boolean;
  muted?: boolean;
  loop?: boolean;
  className?: string;
  videoClassName?: string;
}

/** Resolve matching frame-0 WebP poster for `/flows/<name>.mp4` if none passed explicitly */
function derivePosterPath(src: string, explicit?: string): string | undefined {
  if (explicit) return explicit;
  const match = src.match(/^\/flows\/([^/]+)\.mp4$/);
  return match ? `/flows/posters/${match[1]}.webp` : undefined;
}

/**
 * Viewport-gated MP4 loop player with automatic WebP frame-0 poster,
 * metadata-only initial buffering, and zero background polling timers.
 */
export const FlowVideo: React.FC<FlowVideoProps> = ({
  src,
  poster,
  ariaLabel,
  priority = false,
  active = true,
  loop = true,
  className = '',
  videoClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const resolvedPoster = derivePosterPath(src, poster);

  useEffect(() => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;
    vid.loop = loop;

    if (!active) {
      vid.pause();
      return;
    }

    let inView = false;

    const tryPlay = () => {
      if (!active || !inView) return;
      vid.defaultMuted = true;
      vid.muted = true;
      if (vid.paused) {
        const p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
          if (entry.isIntersecting) {
            tryPlay();
          } else if (!vid.paused) {
            vid.pause();
          }
        }
      },
      { rootMargin: priority ? '320px 0px' : '160px 0px', threshold: 0.01 }
    );

    observer.observe(el);

    const onCanPlay = () => tryPlay();
    const onPlayState = () => setIsPlaying(!vid.paused);

    vid.addEventListener('canplay', onCanPlay);
    vid.addEventListener('playing', onPlayState);
    vid.addEventListener('pause', onPlayState);
    window.addEventListener('idm:intro-complete', onCanPlay);

    return () => {
      observer.disconnect();
      vid.removeEventListener('canplay', onCanPlay);
      vid.removeEventListener('playing', onPlayState);
      vid.removeEventListener('pause', onPlayState);
      window.removeEventListener('idm:intro-complete', onCanPlay);
    };
  }, [src, loop, active, priority]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={resolvedPoster}
        aria-label={ariaLabel}
        data-state={isPlaying ? 'playing' : 'ready'}
        muted
        loop={loop}
        playsInline
        autoPlay={active && priority}
        preload={priority ? 'auto' : 'metadata'}
        className={`h-full w-full object-cover ${videoClassName}`}
      />
    </div>
  );
};
