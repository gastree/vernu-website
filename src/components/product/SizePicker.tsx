"use client";

import { buttonClass } from "@/components/ui/button-styles";

type SizePickerProps = {
  sizes: readonly string[];
  value: string | null;
  onChange: (size: string) => void;
  prefix?: string;
  invalid?: boolean;
};

export function SizePicker({ sizes, value, onChange, prefix = "", invalid = false }: SizePickerProps) {
  return (
    <fieldset>
      <legend className={`text-sm font-semibold ${invalid ? "text-danger" : ""}`}>
        {invalid ? "Please pick a size" : "Select size"}
      </legend>
      <div className="mt-3 grid grid-cols-4 gap-2.5">
        {sizes.map((size) => {
          const checked = value === size;
          return (
            <label
              key={size}
              className={buttonClass({ variant: "chip", className: `px-2 ${invalid && !checked ? "border-danger" : ""}` })}
            >
              <input
                type="radio"
                name="size"
                value={size}
                checked={checked}
                onChange={() => onChange(size)}
                className="sr-only"
              />
              {prefix}
              {size}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
