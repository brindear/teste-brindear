interface Product {
  Name: string;
  MainImage?: string;
  MinQt1?: number | null;
  Price1?: number | null;
  ProdReference: string;
  fornecedor_id: number;
  slug: string;
  id?: string;
}

interface Collection {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  image_url?: string;
  icon_url?: string;
  products?: Product[];
}

let cachedCollections: Collection[] | null = null;

const collectionCache: Record<string, Collection> = {};
const collectionTime: Record<string, number> = {};
const COLLECTION_TTL = 5 * 60_000;

/**
 * ✅ Buscar todas as coleções
 */
export async function getCollections(): Promise<Collection[]> {
  if (cachedCollections) return cachedCollections;

  try {
    const res = await fetch("https://brindear-backend.onrender.com/colecoes", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "force-cache",
      // se for chamado no server, o Next pode usar isso
      // (no client é ignorado, mas não atrapalha)
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error(`Erro na requisição: ${res.status}`);

    const data: Collection[] = await res.json();

    // 🔹 Garante que products seja sempre array
    const parsed = data.map((col) => {
      const normalizedProducts =
        typeof col.products === "string"
          ? JSON.parse(col.products || "[]")
          : col.products || [];

      // 🧠 Preenche cache por ID também
      if (col.id) {
        const now = Date.now();
        collectionCache[col.id] = { ...col, products: normalizedProducts };
        collectionTime[col.id] = now;
      }

      return {
        ...col,
        products: normalizedProducts,
      };
    });

    cachedCollections = parsed;
    return parsed;
  } catch (error) {
    console.error("Erro ao buscar coleções:", error);
    throw error;
  }
}

/**
 * ✅ Buscar uma coleção pelo ID (com produtos)
 */
export async function getCollectionById(id: string): Promise<Collection> {
  const now = Date.now();

  /* 🧠 Retorna cache se for recente (até 5min) */
  if (collectionCache[id] && collectionTime[id]) {
    const diff = now - collectionTime[id];
    if (diff < COLLECTION_TTL) return collectionCache[id];
  }

  try {
    const res = await fetch(`https://brindear-backend.onrender.com/colecoes/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "force-cache",
      next: { revalidate: 120 },
    });

    if (!res.ok) throw new Error(`Erro ${res.status}`);

    const data: Collection = await res.json();

    let normalizedProducts: Product[] = [];
    if (data.products && typeof data.products === "string") {
      try {
        normalizedProducts = JSON.parse(data.products);
      } catch {
        normalizedProducts = [];
      }
    } else {
      normalizedProducts = data.products || [];
    }

    const normalized: Collection = { ...data, products: normalizedProducts };

    collectionCache[id] = normalized;
    collectionTime[id] = now;

    return normalized;
  } catch (err) {
    console.error("Erro ao buscar coleção:", err);
    throw err;
  }
}
