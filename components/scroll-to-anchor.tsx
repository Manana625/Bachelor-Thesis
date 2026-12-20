"use client";
import { useEffect } from "react";

export function ScrollToAnchor() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100); // slight delay
      }
    }
  }, []);

  return null;
}