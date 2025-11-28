"use client";

import React, { useEffect, useState, useMemo } from "react";
import styles from "../../../../src/app/produto/[slug]/styles.module.scss";

import { ProductGallery } from "../ProductGallery";
import MiniCart from "../../miniCart";
import { ProductDescription } from "../ProductDescription";
import Actions from "./Actions";
import BuyButton from "./BuyButton";
import { Skeleton, Stack } from "@mui/material";

import { useParams } from "next/navigation";
import type { Swiper as SwiperClass } from "swiper";

import {
  getProductBySlug,
  getPricesByProdReference,
  getCustomizationsByProdReference,
  Customization,
} from "../../../../utils/products";

type PriceSource = Price | Customization;

interface Price {
  ColorDesc1: string;
  [key: `Price${number}`]: number | undefined;
  [key: `MinQt${number}`]: number | undefined;
}

interface LightProduct {
  ProdReference: string;
  slug: string;
  Name: string;
  MainImage?: string;
  Colors: string;
  CustomizationDefaultType?: string;
}

interface Product extends LightProduct {
  id: string;
  AllImageList?: string;
  Type: string;
  Description?: string;
  Prices?: Price[];
}

interface PriceStep {
  price: number;
  minQt: number;
}

interface ContentProductPageProps {
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

/* ---------------------------------------------------------
   UTIL: Pega produto leve do cache warmup
----------------------------------------------------------*/

function getCachedLightProduct(slug: string): LightProduct | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem("all_products_light");
  if (!raw) return null;

  let list: unknown = null;

  try {
    list = JSON.parse(raw);
  } catch {
    console.warn("CACHE CORROMPIDO: limpando all_products_light");
    localStorage.removeItem("all_products_light");
    return null;
  }

  // ❗ Garantir que é array
  if (!Array.isArray(list)) {
    console.warn("CACHE INVALIDO: não é array → limpando");
    localStorage.removeItem("all_products_light");
    return null;
  }

  return (
    list.find(
      (p) =>
        typeof p.slug === "string" &&
        p.slug.replace(/^\/+/, "") === slug.replace(/^\/+/, "")
    ) || null
  );
}


/* ---------------------------------------------------------
   COMPONENTE PRINCIPAL
----------------------------------------------------------*/

const ContentProductPage: React.FC<ContentProductPageProps> = ({ setLoading }) => {
  const { slug } = useParams<{ slug: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [customizations, setCustomizations] = useState<Customization[]>([]);
  const [selectedCustomization, setSelectedCustomization] = useState<Customization | null>(null);
  const [prices, setPrices] = useState<Price[]>([]);
  const [observations, setObservations] = useState<string>("");

  const [cartOpen, setCartOpen] = useState(false);
  const [quantity, setQuantity] = useState(500);

  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedPriceIndex, setSelectedPriceIndex] = useState<number | null>(null);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  const [actionsLoading, setActionsLoading] = useState(true);

  /* -------------------------------------------------------
     EFFECT PRINCIPAL - LOAD INSTANTÂNEO COM CACHE
  --------------------------------------------------------*/
  useEffect(() => {
    if (!slug) return;

    let mounted = true;
    setLoading(true);

    async function loadProduct() {
      /* -------------------------------------
         1) TENTA CACHE LEVE DO WARMUP
      --------------------------------------*/
      const lightCached = getCachedLightProduct(slug);

      if (lightCached && mounted) {
        const firstColor = lightCached.Colors?.split(",")[0]?.trim() || null;

        // Monta shape básico do produto
        const partialProduct: Product = {
          ...lightCached,
          id: "",
          Type: "",
          AllImageList: "",
          Description: "",
        };

        setProduct(partialProduct);
        setSelectedColor(firstColor);
        setLoading(false);

        /* Agora carrega preços + customizações + detalhes completos */
        loadFullData(lightCached);
        return;
      }

      /* -------------------------------------
         2) SE NÃO TIVER NO CACHE → FALLBACK
      --------------------------------------*/
      try {
        const productData = await getProductBySlug(slug);
        if (!mounted || !productData) throw new Error("Produto não encontrado");

        const firstColor = productData.Colors?.split(",")[0]?.trim() || null;

        setProduct(productData);
        setSelectedColor(firstColor);
        setLoading(false);

        await loadFullData(productData);
      } catch (error) {
        console.error("Erro ao carregar produto:", error);
        if (mounted) setLoading(false);
      }
    }

    async function loadFullData(prodRefSource: { ProdReference: string }) {
      const prodRef = prodRefSource.ProdReference;

      try {
        const [priceRaw, customizationRaw] = await Promise.all([
          getPricesByProdReference(prodRef),
          getCustomizationsByProdReference(prodRef),
        ]);

        const formattedPrices: Price[] = (priceRaw || []).map((p) => ({
          ColorDesc1: p.ColorDesc1 || "",
          ...Object.fromEntries(
            Array.from({ length: 15 }, (_, i) => [`Price${i + 1}`, p[`Price${i + 1}`]])
          ),
          ...Object.fromEntries(
            Array.from({ length: 15 }, (_, i) => [`MinQt${i + 1}`, p[`MinQt${i + 1}`]])
          ),
        }));

        if (!mounted) return;

        setPrices(formattedPrices);
        setCustomizations(customizationRaw);
        setActionsLoading(false);
      } catch (err) {
        console.error("Erro carregando detalhes:", err);
      }
    }

    loadProduct();

    return () => {
      mounted = false;
    };
  }, [slug, setLoading]);

  /* -------------------------------------------------------
     Monta steps de preços
  --------------------------------------------------------*/
  const getPriceSteps = (source: PriceSource): PriceStep[] => {
    const steps: PriceStep[] = [];
    for (let i = 1; i <= 15; i++) {
      const price = source[`Price${i}`];
      const minQt = source[`MinQt${i}`];
      if (price != null && minQt != null) steps.push({ price, minQt });
    }
    return steps;
  };

  const priceSteps = useMemo(() => {
    if (selectedCustomization) return getPriceSteps(selectedCustomization);
    const priceObj = prices.find((p) => p.ColorDesc1 === selectedColor);
    return priceObj ? getPriceSteps(priceObj) : [];
  }, [selectedCustomization, prices, selectedColor]);

  /* -------------------------------------------------------
     Seleciona Step pelo quantity
  --------------------------------------------------------*/
  useEffect(() => {
    const index = priceSteps.findIndex((s) => s.minQt === quantity);
    setSelectedPriceIndex(index >= 0 ? index : null);
  }, [quantity, priceSteps]);

  if (!product) return null;

  const getStepForQuantity = (steps: PriceStep[], qty: number) => {
    let selected = steps[0];
    for (const s of steps) {
      if (qty >= s.minQt) selected = s;
      else break;
    }
    return selected;
  };

  const step = getStepForQuantity(priceSteps, quantity);
  const unitPrice = step?.price ?? 0;
  const minQuantity = step?.minQt ?? 0;

  const formatPrice = (value?: number) =>
    new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value || 0);

  const images = product.AllImageList
    ? product.AllImageList.split(",").map((i) => i.trim())
    : product.MainImage
    ? [product.MainImage]
    : [];

  /* -------------------------------------------------------
     RENDER
  --------------------------------------------------------*/
  return (
    <div className={styles.ContentProductPage}>
      <div className={styles.galleryContainer}>
        <div className={styles.gallery}>
          <ProductGallery
            images={images}
            productName={product.Name}
            thumbsSwiper={thumbsSwiper}
            setThumbsSwiper={setThumbsSwiper}
          />
        </div>

        <div className={styles.productInfo}>
          <h1 className={styles.productName}>{product.Name}</h1>

          {step && (
            <div>
              <p className={styles.totalPrice}>R$ {formatPrice(unitPrice * quantity)}</p>
              <p className={styles.priceInfo}>
                <b className={styles.price}>R$ {formatPrice(unitPrice)}</b> cada a partir de{" "}
                {minQuantity} {minQuantity === 1 ? "unidade" : "unidades"}
              </p>
            </div>
          )}

          {actionsLoading ? (
            <Stack spacing={2} sx={{ mt: 2 }}>
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" width="60%" height={48} />
            </Stack>
          ) : (
            <Actions
              product={product}
              selectedColor={selectedColor}
              setSelectedColor={setSelectedColor}
              setSelectedPriceIndex={setSelectedPriceIndex}
              customizations={customizations}
              defaultType={product.CustomizationDefaultType}
              setSelectedCustomization={setSelectedCustomization}
              priceSteps={priceSteps}
              quantity={quantity}
              setQuantity={setQuantity}
              observations={observations}
              setObservations={setObservations}
            />
          )}

          <BuyButton
            product={product}
            setQuantity={setQuantity}
            quantity={quantity}
            selectedColor={selectedColor}
            selectedCustomization={selectedCustomization}
            observations={observations}
            price={unitPrice}
            minQuantity={minQuantity}
            setCartOpen={setCartOpen}
            formatPrice={formatPrice}
          />
        </div>
      </div>

      <ProductDescription product={product} />
      <MiniCart cartOpen={cartOpen} setCartOpen={setCartOpen} />
    </div>
  );
};

export default ContentProductPage;
