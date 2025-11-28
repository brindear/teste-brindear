// src/app/keepAlive.tsx
"use client";

import { useEffect } from "react";

export default function KeepAlive() {
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("https://brindear-backend.onrender.com/");
    }, 240000); // 4 min

    return () => clearInterval(interval);
  }, []);

  return null;
}
