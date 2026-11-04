import { describe, expect, test } from "vitest";
import { DESKTOP_HERO_QUERY, HERO_MEDIA, MOBILE_HERO_QUERY, pickHeroVideo } from "./hero-video";

describe("pickHeroVideo", () => {
  test("returns the mobile cut for portrait phones", () => {
    expect(pickHeroVideo({ isMobile: true, reduceMotion: false })).toBe(HERO_MEDIA.mobile.video);
  });

  test("returns the desktop cut for larger screens", () => {
    expect(pickHeroVideo({ isMobile: false, reduceMotion: false })).toBe(HERO_MEDIA.desktop.video);
  });

  test("returns null when the visitor prefers reduced motion, on any screen", () => {
    expect(pickHeroVideo({ isMobile: true, reduceMotion: true })).toBeNull();
    expect(pickHeroVideo({ isMobile: false, reduceMotion: true })).toBeNull();
  });
});

test("getHeroVideoChoice decides once and ignores later media changes", async () => {
  const { getHeroVideoChoice: choose } = await import("./hero-video");
  const first = choose((q) => q === MOBILE_HERO_QUERY);
  const afterRotate = choose(() => false);
  expect(first).toBe(HERO_MEDIA.mobile.video);
  expect(afterRotate).toBe(first);
});

test("desktop poster query is the exact complement of the mobile query", () => {
  expect(DESKTOP_HERO_QUERY).toBe(`not all and ${MOBILE_HERO_QUERY}`);
});
