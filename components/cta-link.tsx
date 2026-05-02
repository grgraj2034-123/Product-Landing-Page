"use client";

import Link from "next/link";
import { useMemo } from "react";
import { calculatePricing, product } from "@/lib/product";

type Props = {
  quantity: number;
  label: string;
  className?: string;
};

export function CtaLink({ quantity, label, className }: Props) {
  const href = useMemo(() => {
    const pricing = calculatePricing(quantity);
    const search = new URLSearchParams({
      product: product.name,
      quantity: String(pricing.quantity),
      price: String(pricing.pricePerPiece),
      total: String(pricing.total),
    });

    if (pricing.comboApplied) {
      search.set("notes", "2 kg combo offer applied");
    }

    return `/checkout?${search.toString()}`;
  }, [quantity]);

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
