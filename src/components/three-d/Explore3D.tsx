import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ModelViewer } from "@/components/three-d/ModelViewer";
import { TshirtViewer } from "@/components/three-d/TshirtViewer";
import { buttonClass } from "@/components/ui/button-styles";
import { TRAINER_MODEL } from "@/lib/models";

const CARD_LINK = buttonClass({ variant: "text", size: "sm", className: "shrink-0" });

const HINT = "Drag to rotate · pinch or scroll to zoom";

/** Homepage section: the trainer and the tee as interactive 3D models. */
export function Explore3D() {
  return (
    <section aria-labelledby="explore-3d-heading" className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="explore-3d-heading" className="font-display text-5xl uppercase sm:text-7xl">
            Explore in 3D
          </h2>
          <p className="mb-2 text-sm text-smoke">{HINT}</p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <article
            aria-labelledby="trainer-3d-heading"
            className="flex h-full flex-col rounded-[2rem] bg-white p-6 sm:p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 id="trainer-3d-heading" className="font-display text-3xl uppercase">
                Pulse 1
              </h3>
              <Link href="/product/pulse-1-core-black" className={CARD_LINK}>
                Shop the Pulse 1
              </Link>
            </div>
            <div className="relative mt-4 min-h-[22rem] flex-1 sm:min-h-[30rem]">
              <ModelViewer model={TRAINER_MODEL} cameraOrbit="35deg 75deg auto" />
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <article
            aria-labelledby="tee-3d-heading"
            className="flex h-full flex-col rounded-[2rem] bg-white p-6 sm:p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 id="tee-3d-heading" className="font-display text-3xl uppercase">
                The Vernu Tee
              </h3>
              <Link href="/shop?cat=tshirts" className={CARD_LINK}>
                Shop T-shirts
              </Link>
            </div>
            <div className="mt-4 flex-1">
              <TshirtViewer />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
