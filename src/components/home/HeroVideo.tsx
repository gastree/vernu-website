"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { preload } from "react-dom";
import {
  DESKTOP_HERO_QUERY,
  getHeroVideoChoice,
  HERO_MEDIA,
  HERO_VIDEO_PENDING,
  markHeroVideoReady,
  MOBILE_HERO_QUERY,
} from "@/lib/hero-video";
import { buttonClass } from "@/components/ui/button-styles";
import { Icon } from "@/components/ui/icons";

/** The choice is frozen after first read, so there is nothing to subscribe to. */
const noSubscribe = () => () => {};

const POSTER_COMMON = { alt: "", sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;

const { props: desktopPoster } = getImageProps({
  ...POSTER_COMMON,
  src: HERO_MEDIA.desktop.poster,
  width: HERO_MEDIA.desktop.width,
  height: HERO_MEDIA.desktop.height,
});
const { props: mobilePoster } = getImageProps({
  ...POSTER_COMMON,
  src: HERO_MEDIA.mobile.poster,
  width: HERO_MEDIA.mobile.width,
  height: HERO_MEDIA.mobile.height,
});

/**
 * Full-bleed background video for the hero. The art-directed poster is server-rendered
 * and preloaded as the LCP image; the video is chosen on mount (one file per visitor) and
 * skipped entirely for reduced-motion visitors. Fills its relatively positioned parent.
 */
export function HeroVideo() {
  // Media-scoped preloads: the browser only fetches the one whose query matches.
  preload(mobilePoster.src, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: mobilePoster.srcSet,
    imageSizes: POSTER_COMMON.sizes,
    media: MOBILE_HERO_QUERY,
  });
  preload(desktopPoster.src, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: desktopPoster.srcSet,
    imageSizes: POSTER_COMMON.sizes,
    media: DESKTOP_HERO_QUERY,
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const choice = useSyncExternalStore(
    noSubscribe,
    () => getHeroVideoChoice((q) => window.matchMedia(q).matches),
    () => HERO_VIDEO_PENDING,
  );
  const src = choice === HERO_VIDEO_PENDING ? null : choice;
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    video.muted = true; // must be a property for autoplay policies; the attribute alone isn't enough in React
    video.play().catch(() => {
      // Autoplay blocked (e.g. Low Power Mode): keep the poster and offer the play button,
      // and stop holding back the 3D viewers.
      setIsPaused(true);
      markHeroVideoReady();
    });
  }, [src]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPaused(false)).catch(() => setIsPaused(true));
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <>
      <picture>
        <source media={MOBILE_HERO_QUERY} srcSet={mobilePoster.srcSet} sizes={POSTER_COMMON.sizes} />
        <img
          {...desktopPoster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {src && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => {
            setIsPlaying(true);
            markHeroVideoReady();
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {src && (
        <button
          type="button"
          onClick={toggle}
          aria-label={isPaused ? "Play background video" : "Pause background video"}
          className={buttonClass({ variant: "icon", tone: "dark", className: "absolute right-4 bottom-4 z-20 sm:right-6 sm:bottom-6" })}
        >
          <Icon name={isPaused ? "play" : "pause"} className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
