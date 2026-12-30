"use client";

import { usePathname } from "next/navigation";
import { Footer } from "./footer";

export function RouteFooter() {
  const pathname = usePathname();
  return <Footer compactDock={pathname === "/"} />;
}
