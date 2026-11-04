"use client";

import { useState } from "react";
import { ModelViewer } from "@/components/three-d/ModelViewer";
import { buttonClass } from "@/components/ui/button-styles";
import { type TshirtColour, TSHIRT_OPTIONS } from "@/lib/models";

/** One viewer, three colours. A colour's model is only fetched once its swatch is chosen. */
export function TshirtViewer() {
  const [colour, setColour] = useState<TshirtColour>("black");
  const selected = TSHIRT_OPTIONS.find((o) => o.id === colour) ?? TSHIRT_OPTIONS[0];

  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-[26rem] flex-1 sm:min-h-[32rem]">
        <ModelViewer model={selected} cameraOrbit="0deg 80deg auto" />
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">
          Colour: <span className="text-smoke">{selected.label}</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {TSHIRT_OPTIONS.map((option) => {
            const isSelected = option.id === colour;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setColour(option.id)}
                className={buttonClass({ variant: "chip", size: "sm", className: "gap-2 pl-1.5" })}
              >
                <span
                  aria-hidden
                  className="h-6 w-6 rounded-full ring-1 ring-ink/20 ring-inset"
                  style={{ backgroundColor: option.swatch }}
                />
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
