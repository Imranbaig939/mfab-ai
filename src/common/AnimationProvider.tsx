"use client";

import { useEffect } from "react";
import AOS from "aos";

export default function AnimationProvider() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 40,
      easing: "ease-out-cubic",
    });

    const refresh = () => AOS.refresh();
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => refresh());
    } else {
      window.addEventListener("load", refresh, { once: true });
    }

    return () => {
      window.removeEventListener("load", refresh);
    };
  }, []);

  return null;
}
