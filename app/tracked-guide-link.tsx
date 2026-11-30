"use client";

import type { ReactNode } from "react";
import { trackAnalyticsEvent } from "./analytics";

export default function TrackedGuideLink({ href, guideSlug, className, children }: { href: string; guideSlug: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={href} onClick={() => trackAnalyticsEvent("guide_open", { guide_slug: guideSlug })}>
      {children}
    </a>
  );
}
