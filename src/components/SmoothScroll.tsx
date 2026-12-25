"use client";

import { useEffect } from "react";

/**
 * Smooth wheel scrolling for the page it is placed on. Loaded after the page itself, and only with a mouse or
 * trackpad: touch screens already scroll smoothly by themselves. If it fails to load, scrolling stays native.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia("(any-pointer: fine)").matches) return;
    let left = false;
    let stop: (() => void) | undefined;
    import("@/lib/smoothScroll").then(
      (m) => { if (!left) stop = m.startSmoothScroll(); },
      () => {},
    );
    return () => {
      left = true;
      stop?.();
    };
  }, []);
  return null;
}
