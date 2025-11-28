declare global {
  interface Window {
    __products_warmed__?: boolean;
  }
}

export async function warmupProducts() {
  if (typeof window === "undefined") return;

  if (window.__products_warmed__) return;
  window.__products_warmed__ = true;

  const cacheKey = "all_products_light";
  const ttlKey = "all_products_light_ttl";

  const ttl = localStorage.getItem(ttlKey);
  if (ttl && Number(ttl) > Date.now()) return;

  try {
    const res = await fetch("https://brindear-backend.onrender.com/produtos/light");
    const data = await res.json();

    // ❗ Validar se é realmente array
    if (!Array.isArray(data)) {
      console.warn("warmupProducts: backend retornou algo inválido: ", data);
      return;
    }

    localStorage.setItem(cacheKey, JSON.stringify(data));
    localStorage.setItem(ttlKey, (Date.now() + 86400000).toString());
  } catch (err) {
    console.warn("Warmup products falhou:", err);
  }
}
