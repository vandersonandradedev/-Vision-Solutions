import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHeader({
  title,
  description,
  backHref,
  backLabel = "Voltar ao início",
}: PageHeaderProps) {
  return (
    <header className="border-b border-[#111114]/[0.11] bg-[#F4F4F1] px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-editorial space-y-5">
        {backHref && (
          <Link
            href={backHref}
            className="pressable inline-flex items-center gap-2 text-[13.5px] font-medium text-[#52525B] hover:text-[#111114]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        )}

        <div className="max-w-3xl space-y-4">
          <h1 className="font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111114] sm:text-[52px]">
            {title}
          </h1>
          <p className="max-w-2xl text-[16px] leading-relaxed text-[#52525B] sm:text-[17.5px]">
            {description}
          </p>
        </div>
      </div>
    </header>
  );
}
