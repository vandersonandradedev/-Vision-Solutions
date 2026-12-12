import React from "react";

interface PageHeaderProps {
  code?: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ code, eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="border-b border-white/[0.08] bg-[#0A0A0B] pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[#FF6A3D]" aria-hidden="true" />
          <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            {code ? `${code} · ${eyebrow}` : eyebrow}
          </span>
        </div>

        <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-semibold tracking-[-0.03em] text-[#EDEDEF] leading-[1.07] max-w-4xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 text-[15px] sm:text-[17px] text-[#A1A1AA] leading-[1.65] max-w-2xl">
            {description}
          </p>
        )}
      </div>
    </header>
  );
}
