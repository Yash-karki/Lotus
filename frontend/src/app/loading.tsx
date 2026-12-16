import Image from "next/image";

import { siteConfig } from "@/constants/siteConfig";

export default function Loading() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center bg-obsidian">
      <div className="relative h-24 w-64">
        <Image
          src={siteConfig.branding.logo}
          alt="LOTUS"
          fill
          priority
          sizes="256px"
          className="object-contain"
        />
      </div>

      <div className="mt-10 h-[2px] w-48 overflow-hidden bg-white/10">
        <div className="animate-loading-shimmer h-full w-1/3 bg-gold" />
      </div>

      <p className="mt-5 text-xs uppercase tracking-[0.18em] text-gold/80">
        Please wait
      </p>
    </div>
  );
}