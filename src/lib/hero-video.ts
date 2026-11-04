/** Portrait phones get the 720×1280 cut; everything else gets 1920×1080. */
export const MOBILE_HERO_QUERY = "(max-width: 767px) and (orientation: portrait)";
/** Exact complement of MOBILE_HERO_QUERY, so exactly one poster preload ever matches. */
export const DESKTOP_HERO_QUERY = `not all and ${MOBILE_HERO_QUERY}`;
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export type HeroMedia = { video: string; poster: string; width: number; height: number };

export const HERO_MEDIA = {
  desktop: { video: "/hero/vernu_hero_desktop.mp4", poster: "/hero/vernu_hero_poster.jpg", width: 1920, height: 1080 },
  mobile: { video: "/hero/vernu_hero_mobile.mp4", poster: "/hero/vernu_hero_poster_mobile.jpg", width: 720, height: 1280 },
} as const satisfies Record<"desktop" | "mobile", HeroMedia>;

/**
 * Which video file to request, or null when the visitor prefers reduced motion
 * (they keep the poster). Called once on mount so only one file ever downloads.
 */
/** Sentinel for "not decided yet" (server render and hydration). */
export const HERO_VIDEO_PENDING = "pending";

let chosenVideo: string | null | undefined;

/**
 * Client-side choice, made on first read and then frozen for the page's lifetime,
 * so rotating a phone or resizing a window never triggers a second video download.
 */
export function getHeroVideoChoice(matches: (query: string) => boolean): string | null {
  if (chosenVideo === undefined) {
    chosenVideo = pickHeroVideo({ isMobile: matches(MOBILE_HERO_QUERY), reduceMotion: matches(REDUCED_MOTION_QUERY) });
  }
  return chosenVideo;
}

export function pickHeroVideo({ isMobile, reduceMotion }: { isMobile: boolean; reduceMotion: boolean }): string | null {
  if (reduceMotion) return null;
  return isMobile ? HERO_MEDIA.mobile.video : HERO_MEDIA.desktop.video;
}
