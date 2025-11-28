interface Price {
  ColorDesc1?: string;
  [key: `Price${number}`]: number | undefined;
  [key: `MinQt${number}`]: number | undefined;
}

export interface Product {
  id: string;
  ProdReference: string;
  slug: string;
  Name: string;
  MainImage?: string;
  AllImageList?: string;
  Type: string;
  Colors: string;
  Description?: string;
  CustomizationTypes?: string;
  CountryOfOrigin?: string;
  fornecedor_id: number;
}


export async function getProductById(prodReference: string): Promise<Product> {
  try {
    const res = await fetch(
      `https://brindear-backend.onrender.com/api-produto?fornecedor_id=1&ProdReference=${prodReference}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "force-cache",
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      throw new Error(`Erro na requisição: ${res.status}`);
    }

    const data: Product = await res.json();
    return data;
  } catch (error) {
    console.error(`Erro ao buscar produto ${prodReference}:`, error);
    throw error;
  }
}

let cachedAllProducts: Product[] | null = null;

export async function getAllProducts(): Promise<Product[]> {
  if (cachedAllProducts) return cachedAllProducts;

  try {
    const allProducts: Product[] = [];
    const pageSize = 1000;
    let currentPage = 1;
    let totalPages = 1;

    console.time("🔄 fetch all products");

    do {
      const res = await fetch(
        `https://brindear-backend.onrender.com/api-produto?page=${currentPage}&pageSize=${pageSize}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        }
      );

      if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);

      const data = await res.json();
      const produtos = data.produtos || [];
      allProducts.push(...produtos);

      totalPages = data.totalPages || 1;
      currentPage++;
    } while (currentPage <= totalPages);

    console.timeEnd("🔄 fetch all products");

    cachedAllProducts = allProducts;
    return allProducts;
  } catch (error) {
    console.error("❌ Erro ao buscar todos os produtos:", error);
    throw error;
  }
}

export async function getPricesByProdReference(prodReference: string): Promise<Price[]> {
  try {
    const response = await fetch(
      `https://brindear-backend.onrender.com/precos/${prodReference}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Erro ao buscar preços para o produto ${prodReference}: ${response.status}`);
    }

    const priceData: Price[] = await response.json();
    return priceData;
  } catch (error) {
    console.error(`Erro ao buscar os preços para ${prodReference}:`, error);
    throw error;
  }
}

// Busca preços de vários produtos de uma só vez
export async function getPricesByProdReferences(
  prodRefs: string[]
): Promise<Record<string, Price[]>> {
  const validRefs = prodRefs.filter((r) => r && r.trim());
  if (!validRefs.length) return {};

  const url = `https://brindear-backend.onrender.com/precos?refs=${validRefs.join(",")}`;

  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Erro ao buscar preços: ${res.statusText}`);
    }

    const data: Array<Price & { ProdReference: string }> = await res.json();

    // 🔹 Agrupa por referência de produto
    const grouped: Record<string, Price[]> = {};

    for (const item of data) {
      const ref = item.ProdReference;
      if (!ref) continue;
      if (!grouped[ref]) grouped[ref] = [];
      grouped[ref].push(item);
    }

    return grouped;
  } catch (error) {
    console.error("Erro em getPricesByProdReferences:", error);
    return {};
  }
}

export async function getProductsByReferences(prodRefs: string[]) {
  if (!Array.isArray(prodRefs) || prodRefs.length === 0) return [];

  try {
    const res = await fetch(
      `https://brindear-backend.onrender.com/api-produto/colecao`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prodReferences: prodRefs }),
        cache: "force-cache",
        next: { revalidate: 60 },
      }
    );

    if (!res.ok) {
      throw new Error(`Erro HTTP ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Erro ao buscar produtos da coleção:", error);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const allProducts = await getAllProducts();
  const normalize = (s: string) => s.replace(/^\/+/, "");
  const product = allProducts.find((p) => normalize(p.slug) === normalize(slug));

  return product || null;
}

export interface Customization {
  CustomizationTypeName: string;
  TableCode: string;
  TableCodeOption: string;
  PriceByColor: boolean;
  PriceByArea: boolean;
  PriceByStitches: boolean;
  MaxColors?: number;
  TableMaxAreaCM?: number;
  TableMaxAreaCM2?: number;
  MaxStitches?: number;
  AditionalStitches?: number;
  TableFullcode?: string;
  Location?: string;
  LocationMaxPrintingAreaMM?: string | number;
  [key: `Price${number}` | `MinQt${number}`]: number;
}

export async function getCustomizationsByProdReference(prodReference: string): Promise<Customization[]> {
  if (!prodReference) return [];

  try {
    const response = await fetch(
      `https://brindear-backend.onrender.com/customizacoes/${prodReference}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!response.ok) {
      if (response.status === 404) return [];
      throw new Error(`Erro ao buscar customizações para ${prodReference}: ${response.status}`);
    }

    const data: Customization[] = await response.json();
    return data;
  } catch (error) {
    console.error(`Erro ao buscar customizações para ${prodReference}:`, error);
    return [];
  }
}