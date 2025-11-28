"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "./styles.module.scss";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import {
  Button,
  Drawer,
  useMediaQuery,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { getSiteContent } from "../../../utils/siteContent";
import { getCollectionById } from "../../../utils/collections";

import ProductCard from "../../../components/site/productCard";
import FiltersSidebar from "../../../components/site/filtersSidebar";
import ActiveFilters from "../../../components/site/activeFilters";
import CustomPagination from "../../../components/site/pagination";
import Loading from "./loading";

interface LocalProductPrice {
  Price1?: number | string;
  MinQt1?: number | string;
  [key: `Price${number}`]: number | string | undefined;
  [key: `MinQt${number}`]: number | string | undefined;
}

interface LocalProduct {
  id?: string;
  Name: string;
  slug: string;
  MainImage: string;
  ProdReference: string;
  Type?: string;
  Colors?: string;
  fornecedor_id: number;
  Price1?: number | string;
  MinQt1?: number | string;
  prices?: LocalProductPrice[];
}

interface MenuWithCollection {
  slug: string;
  name: string;
  collection: {
    id: string;
    name?: string;
  };
}

interface Menu {
  slug: string;
  name: string;
  collection?: {
    id: string;
    name?: string;
  };
}

function toNumber(v: unknown): number {
  if (typeof v === "number") return isFinite(v) ? v : 0;
  if (typeof v === "string") {
    const cleaned = v.replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
    const n = parseFloat(cleaned);
    return isFinite(n) ? n : 0;
  }
  return 0;
}

function priceOf(p: LocalProduct): number {
  return toNumber(p.Price1 ?? p.prices?.[0]?.Price1 ?? 0);
}

export default function CollectionPage() {
  const { slug } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const pageParam = Number(searchParams.get("page")) || 1;

  const [loading, setLoading] = useState(true);
  const [allCollectionProducts, setAllCollectionProducts] = useState<LocalProduct[]>([]);
  const [collectionName, setCollectionName] = useState("");

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [orderBy, setOrderBy] = useState("default");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1024px)");
  const pageSize = 32;

  const loadingMiniMobile = useMediaQuery("(max-width:640px)");
  const loadingMobile = useMediaQuery("(max-width:768px)");
  const loadingTablet = useMediaQuery("(max-width:1024px)");

  let loadingCards = 4;
  if (loadingMiniMobile) loadingCards = 1;
  if (loadingMobile) loadingCards = 1;
  if (loadingTablet) loadingCards = 3;

  // --------------------------------------------------
  // Fecha drawer quando filtro muda (mobile)
  // --------------------------------------------------
  useEffect(() => {
    if (isMobile) {
      setDrawerOpen(false);
    }
  }, [selectedCategories, selectedColors, isMobile]);

  // --------------------------------------------------
  // Busca coleção
  // --------------------------------------------------
  useEffect(() => {
    async function fetchCollection() {
      try {
        setLoading(true);
        const content = await getSiteContent();
        const menus: Menu[] = content.menus ?? [];
        const menu = menus.find(
          (m): m is MenuWithCollection =>
            m.collection !== undefined && m.slug === `/${slug}`
        );
        if (!menu) return;

        const collection = await getCollectionById(menu.collection.id);
        setCollectionName(collection.name || "Coleção sem nome");

        const productsFromCollection = Array.isArray(collection.products)
          ? (collection.products as LocalProduct[])
          : [];

        const normalized: LocalProduct[] = productsFromCollection
          .filter((p) => p && p.Name && (p.MainImage || p.MainImage === null))
          .map((p) => {
            const p1 = priceOf(p);
            const q1 = Math.max(
              1,
              Math.floor(toNumber(p.MinQt1 ?? p.prices?.[0]?.MinQt1 ?? 1))
            );
            const base: LocalProductPrice = { Price1: p1, MinQt1: q1 };
            const rest = Array.isArray(p.prices) ? p.prices.slice(1) : [];
            return {
              ...p,
              Price1: p1,
              MinQt1: q1,
              prices: [base, ...rest],
            };
          });

        setAllCollectionProducts(normalized);
      } catch {
        setAllCollectionProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchCollection();
  }, [slug]);

  // --------------------------------------------------
  // 1) INICIALIZA selectedCategories a partir da URL (?category=...)
  //    Ex: /todos-os-produtos?category=Escrita
  // --------------------------------------------------
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      const values = categoryParam
        .split(",")
        .map((v) => decodeURIComponent(v.trim()))
        .filter(Boolean);
      setSelectedCategories(values);
    } else {
      setSelectedCategories([]);
    }
    // roda só ao montar a página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --------------------------------------------------
  // 2) SINCRONIZA selectedCategories -> URL
  //    Quando usuário marca/desmarca filtros, atualiza ?category=
  // --------------------------------------------------
  useEffect(() => {
    // monta query string só com category (page pode ser resetado para 1)
    const qs =
      selectedCategories.length > 0
        ? `?category=${encodeURIComponent(selectedCategories.join(","))}`
        : "";

    router.replace(`/${slug}${qs}`, { scroll: false });
  }, [selectedCategories, slug, router]);

  // --------------------------------------------------
  // FILTROS E ORDENAÇÃO
  // --------------------------------------------------
  const filteredProductsAll = useMemo(() => {
    let products = [...allCollectionProducts];

    if (selectedCategories.length > 0) {
      products = products.filter((p) => selectedCategories.includes(p.Type ?? ""));
    }

    if (selectedColors.length > 0) {
      products = products.filter((p) =>
        p.Colors?.split(",")
          .map((c) => c.trim())
          .some((c) => selectedColors.includes(c))
      );
    }

    switch (orderBy) {
      case "priceAsc":
        products.sort((a, b) => {
          const pa = priceOf(a);
          const pb = priceOf(b);
          const na = Number.isFinite(pa) && pa > 0 ? pa : Number.MAX_SAFE_INTEGER;
          const nb = Number.isFinite(pb) && pb > 0 ? pb : Number.MAX_SAFE_INTEGER;
          if (na !== nb) return na - nb;
          return a.Name.localeCompare(b.Name);
        });
        break;

      case "priceDesc":
        products.sort((a, b) => {
          const pa = priceOf(a);
          const pb = priceOf(b);
          const na = Number.isFinite(pa) ? pa : -Infinity;
          const nb = Number.isFinite(pb) ? pb : -Infinity;
          if (nb !== na) return nb - na;
          return a.Name.localeCompare(b.Name);
        });
        break;

      case "az":
        products.sort((a, b) => a.Name.localeCompare(b.Name));
        break;

      case "za":
        products.sort((a, b) => b.Name.localeCompare(a.Name));
        break;
    }

    return products;
  }, [allCollectionProducts, selectedCategories, selectedColors, orderBy]);

  const totalFilteredPages = Math.ceil(filteredProductsAll.length / pageSize);

  const pageProducts = useMemo(() => {
    const startIndex = (pageParam - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredProductsAll.slice(startIndex, endIndex);
  }, [filteredProductsAll, pageParam, pageSize]);

  // categorias vindas dos produtos (Type)
  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          allCollectionProducts
            .map((p) => p.Type)
            .filter((type): type is string => Boolean(type))
        )
      ),
    [allCollectionProducts]
  );

  const availableColors = useMemo(
    () =>
      Array.from(
        new Set(
          allCollectionProducts.flatMap((p) =>
            p.Colors ? p.Colors.split(",").map((c) => c.trim()) : []
          )
        )
      ),
    [allCollectionProducts]
  );

  if (loading) {
    return <Loading isMobile={isMobile} loadingCards={loadingCards} />;
  }

  return (
    <div className={styles.plp}>
      <div className={styles.container}>
        <div className={styles.filterContainer}>
          {!isMobile && (
            <div className={styles.filterDesktop}>
              <ActiveFilters
                selectedCategories={selectedCategories}
                selectedColors={selectedColors}
                setSelectedCategories={setSelectedCategories}
                setSelectedColors={setSelectedColors}
              />
              <FiltersSidebar
                categories={categories}
                availableColors={availableColors}
                selectedCategories={selectedCategories}
                selectedColors={selectedColors}
                setSelectedCategories={setSelectedCategories}
                setSelectedColors={setSelectedColors}
                loading={loading}
              />
            </div>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <div className={styles.headerRow}>
            <h1 className={styles.title}>{collectionName}</h1>
          </div>

          {isMobile && (
            <div className={styles.filterMobile}>
              <Button
                variant="contained"
                onClick={() => setDrawerOpen(true)}
                sx={{ mb: 2 }}
                className={styles.filterButton}
              >
                Filtros
              </Button>

              <ActiveFilters
                selectedCategories={selectedCategories}
                selectedColors={selectedColors}
                setSelectedCategories={setSelectedCategories}
                setSelectedColors={setSelectedColors}
              />

              <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{ sx: { width: "100vw", height: "100vh" } }}
              >
                <div style={{ padding: "1rem" }}>
                  <div className={styles.drawerHeader}>
                    <p className={styles.text}>Filtros</p>
                    <Button
                      variant="text"
                      onClick={() => setDrawerOpen(false)}
                      sx={{ mb: 2 }}
                      className={styles.closeButton}
                    >
                      X
                    </Button>
                  </div>

                  <FiltersSidebar
                    categories={categories}
                    availableColors={availableColors}
                    selectedCategories={selectedCategories}
                    selectedColors={selectedColors}
                    setSelectedCategories={setSelectedCategories}
                    setSelectedColors={setSelectedColors}
                    loading={loading}
                  />
                </div>
              </Drawer>
            </div>
          )}

          <div className={styles.orderByRow}>
            <p className={styles.totalItems}>
              {filteredProductsAll.length > 1
                ? `${filteredProductsAll.length} Produtos`
                : `${filteredProductsAll.length} Produto`}
            </p>

            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Ordenar por</InputLabel>
              <Select
                value={orderBy}
                label="Ordenar por"
                onChange={(e) => setOrderBy(e.target.value)}
              >
                <MenuItem value="default">Padrão</MenuItem>
                <MenuItem value="priceAsc">Preço: menor ao maior</MenuItem>
                <MenuItem value="priceDesc">Preço: maior ao menor</MenuItem>
                <MenuItem value="az">De A a Z</MenuItem>
                <MenuItem value="za">De Z a A</MenuItem>
              </Select>
            </FormControl>
          </div>

          <div className={styles.grid}>
            {pageProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>

          <div className={styles.paginationWrapper}>
            <CustomPagination
              totalPages={totalFilteredPages}
              currentPage={pageParam}
              slug={slug as string}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
