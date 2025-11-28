"use client";

import { useEffect } from "react";

export default function Prewarm({ data }: { data: unknown[] }) {
  useEffect(() => {
    localStorage.setItem("all_products_light", JSON.stringify(data));
    localStorage.setItem("all_products_light_ttl", (Date.now() + 86400000).toString());
  }, []);

  return null;
} 