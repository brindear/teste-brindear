"use client";

import { useEffect } from "react";
import { warmupCollections } from "./_warmup";
import { warmupProducts } from "./_warmupProducts";

export default function WarmupClient() {
  useEffect(() => {
    warmupCollections();
    warmupProducts();
  }, []);

  return null;
}