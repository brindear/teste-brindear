"use client";

import { useEffect, useState, useMemo } from "react";
import styles from "./styles.module.scss";
import { useSearchParams } from "next/navigation";
import {
    Skeleton,
    Button,
    Drawer,
    useMediaQuery,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
} from "@mui/material";

import { getAllProducts, getPricesByProdReference } from "../../../utils/products";
import ProductCard from "../../../components/site/productCard";
import FiltersSidebar from "../../../components/site/filtersSidebar";
import ActiveFilters from "../../../components/site/activeFilters";
import CustomPagination from "../../../components/site/pagination";

interface ProductPrice {
    Price1: number;
    MinQt1: number;
}

interface Product {
    id: string;
    Name: string;
    slug: string;
    MainImage: string;
    Prices?: ProductPrice[];
    ProdReference: string;
    Type: string;
    Colors: string;
    fornecedor_id: number;
}

export default function SearchResults() {
    const searchParams = useSearchParams();
    const [query, setQuery] = useState<string>("");
    const pageParam = Number(searchParams.get("page")) || 1;

    useEffect(() => {
        setQuery(searchParams.get("query")?.toLowerCase() || "");
    }, [searchParams]);

    const [loading, setLoading] = useState<boolean>(true);
    const [allResults, setAllResults] = useState<Product[]>([]);
    const [pageResults, setPageResults] = useState<Product[]>([]);
    const [orderBy, setOrderBy] = useState<string>("default");

    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);

    const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
    const isMobile = useMediaQuery("(max-width: 1024px)");
    const pageSize = 32;

    useEffect(() => {
        if (!query) return;

        async function fetchSearchResults() {
            try {
                setLoading(true);

                const allProducts = await getAllProducts();

                const filtered = allProducts.filter((p) =>
                    (p.Name && p.Name.toLowerCase().includes(query)) ||
                    (p.ProdReference && p.ProdReference.toLowerCase().includes(query))
                );

                const enriched = await Promise.all(
                    filtered.map(async (p) => {
                        try {
                            const prices = await getPricesByProdReference(p.ProdReference);
                            const price1 = prices?.[0]?.Price1 ?? 0;
                            const minQt1 = prices?.[0]?.MinQt1 ?? 1;

                            if (price1 <= 0) return null;

                            return {
                                ...p,
                                Prices: [{ Price1: price1, MinQt1: minQt1 }],
                                MainImage: p.MainImage || "/placeholder.jpg",
                                Type: p.Type || "Outros",
                                Colors: p.Colors || "",
                            };
                        } catch (err) {
                            console.error("Erro ao obter preços", err);
                            return null;
                        }
                    })
                );

                const validResults = enriched.filter(Boolean) as Product[];
                setAllResults(validResults);
            } catch (err) {
                console.error("Erro na busca:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchSearchResults();
    }, [query]);

    // Pagination logic
    useEffect(() => {
        const start = (pageParam - 1) * pageSize;
        const end = start + pageSize;
        setPageResults(allResults.slice(start, end));
    }, [allResults, pageParam]);

    // Sorting logic
    const sortedProducts = useMemo(() => {
        const products = [...pageResults];
        switch (orderBy) {
            case "priceAsc":
                return products.sort((a, b) => (a.Prices?.[0]?.Price1 ?? 0) - (b.Prices?.[0]?.Price1 ?? 0));
            case "priceDesc":
                return products.sort((a, b) => (b.Prices?.[0]?.Price1 ?? 0) - (a.Prices?.[0]?.Price1 ?? 0));
            case "az":
                return products.sort((a, b) => a.Name.localeCompare(b.Name));
            case "za":
                return products.sort((a, b) => b.Name.localeCompare(a.Name));
            default:
                return products;
        }
    }, [pageResults, orderBy]);

    // Filters logic
    const productsAfterCategoryFilter = useMemo(
        () =>
            sortedProducts.filter(
                (p) => selectedCategories.length === 0 || selectedCategories.includes(p.Type)
            ),
        [sortedProducts, selectedCategories]
    );

    const filteredProducts = useMemo(
        () =>
            productsAfterCategoryFilter.filter(
                (p) => selectedColors.length === 0 || p.Colors.split(", ").some((c) => selectedColors.includes(c))
            ),
        [productsAfterCategoryFilter, selectedColors]
    );

    const totalFilteredPages = Math.ceil(allResults.length / pageSize);

    const categories = useMemo(() => Array.from(new Set(allResults.map((p) => p.Type))), [allResults]);

    const availableColors = useMemo(
        () => Array.from(new Set(allResults.flatMap((p) => p.Colors.split(", ")))),
        [allResults]
    );

    if (loading) {
        return (
            <div className={styles.plp}>
                <div className={styles.container}>
                    <h1 className={styles.title}>Buscando produtos...</h1>
                    <div className={styles.grid}>
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className={styles.cardSkeleton}>
                                <Skeleton variant="rectangular" width="100%" height={300} animation="wave" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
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
                        <h1 className={styles.title}>
                            {query ? `Resultados para "${query}"` : "Busca de produtos"}
                        </h1>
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
                            {filteredProducts.length > 1
                                ? `${filteredProducts.length} Produtos encontrados`
                                : `${filteredProducts.length} Produto encontrado`}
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
                        {filteredProducts.length === 0 ? (
                            <p className={styles.noResults}>Nenhum produto encontrado.</p>
                        ) : (
                            filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        )}
                    </div>

                    <div className={styles.pagination}>
                        <CustomPagination slug="/busca" currentPage={pageParam} totalPages={totalFilteredPages} />
                    </div>
                </div>
            </div>
        </div>
    );
}