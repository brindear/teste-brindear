import { getCollections } from "../../utils/collections";

declare global {
  interface Window {
    __collections_warmed__?: boolean;
  }
}

export async function warmupCollections() {
  if (window === undefined) return;

  if (window.__collections_warmed__) return;
  window.__collections_warmed__ = true;

  try {
    const collections = await getCollections();
    localStorage.setItem("all_collections", JSON.stringify(collections));

  } catch (err) {
    console.warn("Warmup falhou:", err);
  }
}