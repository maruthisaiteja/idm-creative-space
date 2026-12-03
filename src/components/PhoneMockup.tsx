import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import type { PlatformKey } from '../data/idmData';
import { ResilientImage, PlatformIcon } from './MotionPrimitives';

interface PhoneMockupProps {
  handle: string;
  platform: PlatformKey;
  feedTab: string;
  image: string;
  caption: string;
  viewsBadge: string;
  likes: string;
  comments: string;
  shares: string;
  saves?: string;
  compact?: boolean;
  onInspect?: () => void;
}

export function PhoneMockup({
  handle,
  platform,
  feedTab,
  image,
  caption,
  viewsBadge,
  likes,
  comments,
  shares,
  saves = '2.4K',
  compact = false,
  onInspect,
}: PhoneMockupProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(28);
  const [burstHeart, setBurstHeart] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1.4));
    }, 180);
    return () => window.clearInterval(id);
  }, [playing]);

  const handleToggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    if (next) {
      setBurstHeart(true);
      window.setTimeout(() => setBurstHeart(false), 650);
    }
  };

  return (
    <div
      className={`relative mx-auto select-none ${
        compact ? 'w-[244px]' : 'w-[272px] sm:w-[286px]'
      }`}
    >
      {/* Realistic Hardware Frame */}
      <div className="relative rounded-[42px] bg-[#092344] p-[10px] shadow-[0_24px_60px_-20px_rgba(9,35,68,0.34)] ring-1 ring-[#092344]/20">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="absolute top-[18px] left-1/2 -translate-x-1/2 z-30 w-[76px] h-[20px] rounded-full bg-[#06172E] flex items-center justify-end pr-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#132C68] ring-1 ring-white/15" />
        </div>

        {/* Inner Screen (Concentric 42 - 10 = 32px) */}
        <div
          onClick={() => setPlaying((p) => !p)}
          className="relative aspect-[9/16] w-full rounded-[32px] overflow-hidden bg-[#0D213B] cursor-pointer group"
        >
          <ResilientImage
            src={image}
            alt={`${handle} ${platform} sample campaign frame`}
            fallbackBg="#132C68"
            fallbackLabel={handle}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              playing ? 'scale-[1.03]' : 'scale-100'
            }`}
          />

          {/* Measured Top & Bottom Contrast Scrims */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/85" />

          {/* Top Feed Bar (100% Indian Platforms) */}
          <div className="absolute top-7 inset-x-4 z-20 flex items-center justify-between text-white">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-tight text-white">
              <PlatformIcon platform={platform} className="w-3.5 h-3.5 text-[#FFD21E]" />
              <span>{feedTab}</span>
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMuted((m) => !m);
              }}
              aria-label={muted ? 'Unmute preview' : 'Mute preview'}
              className="relative w-8 h-8 after:absolute after:inset-[-6px] rounded-full bg-black/45 backdrop-blur-sm flex items-center justify-center text-white/95 hover:bg-black/65 active:scale-[0.96] transition-[transform,background-color] duration-150 cursor-pointer"
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={muted ? 'muted' : 'unmuted'}
                  initial={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                  transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                  className="flex items-center justify-center"
                >
                  {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          {/* Center Double-Tap Heart Burst / Pause State */}
          <AnimatePresence>
            {burstHeart && (
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1.15, opacity: 1 }}
                exit={{ scale: 1.45, opacity: 0 }}
                transition={{ duration: 0.32 }}
                className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
              >
                <Heart className="w-16 h-16 text-[#FDE7EA] fill-[#FB7185] drop-shadow-lg" />
              </motion.div>
            )}
          </AnimatePresence>

          {!playing && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/25">
              <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>
            </div>
          )}

          {/* Right Action Rail (Interactive) */}
          <div className="absolute right-3 bottom-16 z-20 flex flex-col items-center gap-3 text-white">
            <button
              type="button"
              onClick={handleToggleLike}
              aria-label={liked ? 'Unlike post' : 'Like post'}
              aria-pressed={liked}
              className="flex flex-col items-center gap-0.5 cursor-pointer group/btn"
            >
              <span className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover/btn:bg-black/60 active:scale-[0.96] transition-[transform,background-color] duration-150">
                <Heart
                  className={`w-4 h-4 transition-colors duration-150 ${
                    liked ? 'text-[#FB7185] fill-[#FB7185]' : 'text-white'
                  }`}
                />
              </span>
              <span className="text-[10px] font-semibold tabular-nums drop-shadow">
                {liked ? `${likes}+` : likes}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspect?.();
              }}
              aria-label="Inspect playbook details"
              className="flex flex-col items-center gap-0.5 cursor-pointer group/btn"
            >
              <span className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover/btn:bg-black/60 active:scale-[0.96] transition-[transform,background-color] duration-150">
                <MessageCircle className="w-4 h-4 text-white" />
              </span>
              <span className="text-[10px] font-semibold tabular-nums drop-shadow">
                {comments}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSaved((s) => !s);
              }}
              aria-label={saved ? 'Unsave post' : 'Save post'}
              aria-pressed={saved}
              className="flex flex-col items-center gap-0.5 cursor-pointer group/btn"
            >
              <span className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover/btn:bg-black/60 active:scale-[0.96] transition-[transform,background-color] duration-150">
                <Bookmark
                  className={`w-4 h-4 transition-colors duration-150 ${
                    saved ? 'text-[#FFD21E] fill-[#FFD21E]' : 'text-white'
                  }`}
                />
              </span>
              <span className="text-[10px] font-semibold tabular-nums drop-shadow">
                {saved ? 'Saved' : saves}
              </span>
            </button>

            <div className="flex flex-col items-center gap-0.5">
              <span className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                <Share2 className="w-4 h-4 text-white" />
              </span>
              <span className="text-[10px] font-semibold tabular-nums drop-shadow">
                {shares}
              </span>
            </div>
          </div>

          {/* Bottom Caption & Badge Overlay */}
          <div className="absolute left-3.5 right-14 bottom-5 z-20 text-left text-white">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FFD21E] mb-1">
              <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              <span className="tabular-nums">{viewsBadge}</span>
            </div>
            <p className="text-[12px] font-semibold leading-tight mb-1">{handle}</p>
            <p className="text-[11px] text-white/90 leading-snug line-clamp-2">{caption}</p>
          </div>

          {/* Interactive Video Play Progress Scrubber */}
          <div className="absolute bottom-2 inset-x-3.5 z-20 flex items-center gap-2">
            <div className="flex-1 h-[2.5px] rounded-full bg-white/25 overflow-hidden">
              <div
                className="h-full bg-[#FFD21E] rounded-full transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPlaying((p) => !p);
              }}
              aria-label={playing ? 'Pause preview' : 'Play preview'}
              className="relative w-6 h-6 after:absolute after:inset-[-8px] flex items-center justify-center text-white/85 hover:text-white cursor-pointer"
            >
              {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5 ml-0.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
