"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { REDUCED_MOTION_QUERY, whenHeroVideoReady } from "@/lib/hero-video";
import { MESHOPT_DECODER_URL, type Model3D } from "@/lib/models";
import { buttonClass } from "@/components/ui/button-styles";

/**
 * Start fetching the viewer script and model this far before the section scrolls into view.
 * On tall screens the section can be in view straight away, so loading also waits for the
 * hero film to start playing (whenHeroVideoReady): the video always gets the bandwidth first.
 */
const LOAD_MARGIN = "200px 0px";

type Phase = "waiting" | "ready" | "fallback";

interface ModelViewerProps {
  model: Model3D;
  /** Camera position on load, e.g. "30deg 75deg auto". */
  cameraOrbit?: string;
  className?: string;
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

let viewerScript: Promise<void> | null = null;
/** Loads <model-viewer> once per page, the first time any viewer nears the viewport. */
function loadViewerScript(): Promise<void> {
  viewerScript ??= import("@google/model-viewer").then(({ ModelViewerElement }) => {
    ModelViewerElement.meshoptDecoderLocation = MESHOPT_DECODER_URL;
  });
  return viewerScript;
}

/**
 * Interactive 3D model. Nothing heavy downloads until the viewer is near the viewport;
 * until then (and wherever WebGL is unavailable) the poster image stands in.
 * Fills its relatively positioned parent.
 */
export function ModelViewer({ model, cameraOrbit, className = "" }: ModelViewerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("waiting");
  const [progress, setProgress] = useState(0);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const reduceMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (!hasWebGL()) {
          setPhase("fallback");
          return;
        }
        whenHeroVideoReady()
          .then(loadViewerScript)
          .then(() => setPhase("ready"))
          .catch((error: unknown) => {
            console.error("[ModelViewer] could not load the 3D viewer", error);
            setPhase("fallback");
          });
      },
      { rootMargin: LOAD_MARGIN },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track loading per model, so swapping colours shows progress again.
  useEffect(() => {
    const viewer = viewerRef.current;
    if (phase !== "ready" || !viewer) return;
    setProgress(0);
    const onProgress = (e: Event) => setProgress((e as CustomEvent<{ totalProgress: number }>).detail.totalProgress);
    const onLoad = () => setHasLoadedOnce(true);
    const onError = (e: Event) => {
      console.error("[ModelViewer] failed to load", model.src, (e as CustomEvent).detail);
      setPhase("fallback");
    };
    viewer.addEventListener("progress", onProgress);
    viewer.addEventListener("load", onLoad);
    viewer.addEventListener("error", onError);
    return () => {
      viewer.removeEventListener("progress", onProgress);
      viewer.removeEventListener("load", onLoad);
      viewer.removeEventListener("error", onError);
    };
  }, [phase, model.src]);

  const isLoading = phase === "ready" && progress < 1;

  // The optimised poster stays underneath the (transparent) viewer until the first model
  // is on screen, so the poster is only downloaded once and never flashes.
  const showPoster = phase !== "ready" || !hasLoadedOnce;

  return (
    <div ref={wrapperRef} className={`absolute inset-0 ${className}`}>
      {showPoster && (
        <Image
          src={model.poster}
          alt={phase === "fallback" ? model.alt : ""}
          width={model.posterWidth}
          height={model.posterHeight}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
      {phase === "ready" && (
        <model-viewer
          ref={viewerRef}
          src={model.src}
          alt={model.alt}
          camera-controls
          touch-action="pan-y"
          auto-rotate={reduceMotion ? undefined : true}
          auto-rotate-delay={2500}
          rotation-per-second="18deg"
          interaction-prompt="none"
          camera-orbit={cameraOrbit}
          environment-image="neutral"
          tone-mapping="neutral"
          shadow-intensity={1}
          shadow-softness={1}
          ar
          ar-modes="webxr scene-viewer quick-look"
          className="absolute inset-0 block h-full w-full [--poster-color:transparent]"
        >
          <button
            slot="ar-button"
            type="button"
            className={buttonClass({ variant: "secondary", className: "absolute bottom-4 left-1/2 -translate-x-1/2" })}
          >
            View in your space
          </button>
        </model-viewer>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute inset-x-8 top-4 transition-opacity duration-300 ${isLoading ? "opacity-100" : "opacity-0"}`}
      >
        <span className="sr-only">{isLoading ? "Loading 3D model" : ""}</span>
        <div aria-hidden className="h-0.5 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full origin-left bg-ink transition-transform duration-200"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </div>
  );
}
