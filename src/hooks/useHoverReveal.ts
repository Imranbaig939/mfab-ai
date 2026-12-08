
"use client";
import { useEffect } from "react";

export const useHoverReveal = () => {
  useEffect(() => {
    const hoverItems = document.querySelectorAll<HTMLElement>(".wionhover-reveal-item");

    const moveImage = (e: MouseEvent, hoverItem: HTMLElement, index: number) => {
      const rect = hoverItem.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const target = hoverItem.children[index] as HTMLElement | undefined;
      if (target) {
        target.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    hoverItems.forEach((item) => {
      const handler = (e: MouseEvent) => moveImage(e, item, 1); // background div is index 1
      item.addEventListener("mousemove", handler);

      // cleanup
      return () => item.removeEventListener("mousemove", handler);
    });
  }, []);
};
