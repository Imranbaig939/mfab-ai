"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageViewAction } from "@/lib/track-page-view";

export default function RouteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) {
      return;
    }

    const productSlug = pathname.startsWith("/work/")
      ? pathname.replace("/work/", "").split("/")[0] || null
      : null;

    const track = () => {
      trackPageViewAction({
        path: pathname,
        productSlug,
        referrer: document.referrer || null,
      }).catch((error) => {
        if (process.env.NODE_ENV === "development") {
          console.warn("Failed to track page view", error);
        }
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(track, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = window.setTimeout(track, 1);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
