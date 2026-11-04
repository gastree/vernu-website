"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Button, useSuccessFlash } from "@/components/ui/Button";
import type { Product } from "@/lib/products";
import { useCart } from "@/store/cart";
import { SizePicker } from "./SizePicker";

type AddToBagProps = { product: Product; label?: string };

export function AddToBag({ product, label = "Add to bag" }: AddToBagProps) {
  const add = useCart((s) => s.add);
  const [size, setSize] = useState<string | null>(null);
  const [missingSize, setMissingSize] = useState(false);
  const [shake, setShake] = useState(0);
  const [isAdded, flashAdded] = useSuccessFlash();

  const onAdd = () => {
    if (!size) {
      setMissingSize(true);
      setShake((n) => n + 1);
      return;
    }
    add({ productId: product.id, size, qty: 1 });
    flashAdded();
  };

  return (
    <div className="mt-8 space-y-5">
      <motion.div key={shake} animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined} transition={{ duration: 0.4 }}>
        <SizePicker
          sizes={product.sizes}
          value={size}
          prefix={product.kind === "shoe" ? "UK " : ""}
          invalid={missingSize && !size}
          onChange={(s) => {
            setSize(s);
            setMissingSize(false);
          }}
        />
      </motion.div>
      <Button fullWidth icon="bag" onClick={onAdd} status={isAdded ? "success" : "idle"} successLabel="Added">
        {label}
      </Button>
    </div>
  );
}
