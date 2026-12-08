"use client";

import { useEffect } from "react";
import { trackPageViewAction } from "@/lib/track-page-view";

export default function PageViewTracker({
  path,
  productSlug,
}: {
  path: string;
  productSlug?: string | null;
}) {
  useEffect(() => {
    const referrer =
      typeof document !== "undefined" ? document.referrer || null : null;
    trackPageViewAction({ path, productSlug, referrer }).catch((error) => {
      if (process.env.NODE_ENV === "development") {
        console.warn("Failed to track page view", error);
      }
    });
  }, [path, productSlug]);

  return null;
}
