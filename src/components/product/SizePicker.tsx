"use client";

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
      <div className="mt-3 grid grid-cols-4 gap-2">
        {sizes.map((size) => {
          const checked = value === size;
          return (
            <label
              key={size}
              className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ember ${
                checked
                  ? "border-ink bg-ink text-paper"
                  : invalid
                    ? "border-danger/60 hover:border-ink"
                    : "border-ink/15 hover:border-ink"
              }`}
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
