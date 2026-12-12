import React from "react";
import type { ProductStatus } from "@/data/saas-products";

const STATUS_STYLES: Record<ProductStatus, { dot: string; wrapper: string }> = {
  "Em produção": {
    dot: "bg-emerald-400",
    wrapper: "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300",
  },
  Beta: {
    dot: "bg-sky-400",
    wrapper: "border-sky-500/25 bg-sky-500/[0.08] text-sky-300",
  },
  Piloto: {
    dot: "bg-amber-400",
    wrapper: "border-amber-500/25 bg-amber-500/[0.08] text-amber-300",
  },
};

export function StatusBadge({ status }: { status: ProductStatus }) {
  const styles = STATUS_STYLES[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-technical text-[11px] leading-tight whitespace-nowrap ${styles.wrapper}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
