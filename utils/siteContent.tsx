import { SiteContent } from "./types/site";

let cachedContent: SiteContent | null = null;
let lastFetchTime: number | null = null;

export async function getSiteContent(forceRefresh = false): Promise<SiteContent> {
  const now = Date.now();

  if (cachedContent && lastFetchTime && !forceRefresh) {
    const diff = now - lastFetchTime;
    if (diff < 5 * 60 * 1000) {
      return cachedContent;
    }
  }

  try {
    const res = await fetch("https://brindear-backend.onrender.com/site-content", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "force-cache",
      // no server-side o Next respeita isso; no client é ignorado mas não atrapalha
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      throw new Error(`Erro na requisição: ${res.status}`);
    }

    const data: SiteContent = await res.json();

    cachedContent = data;
    lastFetchTime = now;

    return data;
  } catch (error) {
    console.error("Erro ao buscar site content:", error);
    throw error;
  }
}
