import Image from "next/image";
import type { SaasProduct } from "@/data/saas-products";
import { EmitteeMockup } from "./emittee-mockup";
import { MesaGoSplitCard } from "./mesago-split-card";
import { SynDentMockup } from "./syndent-mockup";

interface ProductVisualProps {
  product: SaasProduct;
  compact?: boolean;
  priority?: boolean;
}

export function ProductVisual({
  product,
  compact = false,
  priority = false,
}: ProductVisualProps) {
  if (product.slug === "mesago") {
    return <MesaGoSplitCard compact={compact} priority={priority} />;
  }

  if (product.slug === "emittee") {
    return <EmitteeMockup compact={compact} />;
  }

  if (product.slug === "syndent") {
    return <SynDentMockup compact={compact} />;
  }

  if (product.image) {
    return (
      <div className="relative w-full aspect-[16/8] overflow-hidden rounded-xl border border-[#111114]/15 bg-[#111114]">
        <Image
          src={product.image}
          alt={`Interface do sistema ${product.name}`}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return null;
}
