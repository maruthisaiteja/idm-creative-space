import React, { useEffect, useRef, useState } from 'react';

interface FlowVideoProps {
  src: string;
  ariaLabel?: string;
  priority?: boolean;
  active?: boolean;
  muted?: boolean;
  loop?: boolean;
  className?: string;
  videoClassName?: string;
}

/**
 * Continuous-loop video player for Google Flow .mp4 assets.
 * Imperatively sets defaultMuted + muted in DOM and retries playback seamlessly
 * so clips never freeze on frame 0 after intro dismissal or scroll reveals.
 */
export const FlowVideo: React.FC<FlowVideoProps> = ({
  src,
  ariaLabel,
  active = true,
  muted = true,
  loop = true,
  className = '',
  videoClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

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

    let inView = true;

    const ensurePlaying = () => {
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
            ensurePlaying();
          } else if (vid.readyState >= 3) {
            vid.pause();
          }
        }
      },
      { rootMargin: '500px 0px' }
    );

    observer.observe(el);

    const onReady = () => ensurePlaying();
    const onPlayState = () => setIsPlaying(!vid.paused);

    vid.addEventListener('loadedmetadata', onReady);
    vid.addEventListener('loadeddata', onReady);
    vid.addEventListener('canplay', onReady);
    vid.addEventListener('playing', onPlayState);
    vid.addEventListener('pause', onPlayState);
    window.addEventListener('idm:intro-complete', onReady);

    // Retry briefly if initial mount raced with intro overlay or headless buffering
    const retryTimer = window.setInterval(() => {
      if (vid.paused && inView && active) {
        ensurePlaying();
      } else if (!vid.paused) {
        window.clearInterval(retryTimer);
      }
    }, 350);

    ensurePlaying();

    return () => {
      observer.disconnect();
      window.clearInterval(retryTimer);
      vid.removeEventListener('loadedmetadata', onReady);
      vid.removeEventListener('loadeddata', onReady);
      vid.removeEventListener('canplay', onReady);
      vid.removeEventListener('playing', onPlayState);
      vid.removeEventListener('pause', onPlayState);
      window.removeEventListener('idm:intro-complete', onReady);
    };
  }, [src, muted, loop, active]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        src={src}
        aria-label={ariaLabel}
        data-state={isPlaying ? 'playing' : 'loading'}
        muted
        loop={loop}
        playsInline
        autoPlay={active}
        preload="auto"
        className={`h-full w-full object-cover ${videoClassName}`}
      />
    </div>
  );
};
