"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useMediaQuery, Skeleton } from "@mui/material";
import Image from "next/image";

import { getSiteContent } from "../../../utils/siteContent";
import { getCollectionById } from "../../../utils/collections";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./styles.module.scss";
import ProductCard from "../productCard";

interface Product {
  Name: string;
  MainImage?: string;
  MinQt1?: number | null;
  Price1?: number | null;
  ProdReference: string;
  fornecedor_id: number;
  slug: string;
  id: string;
}

interface Shelf {
  title: string;
  image_url?: string;
  variant?: string;
  collection: {
    id: string;
  };
}

/* 🔀 Função de embaralhamento Fisher-Yates */
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function ProductShelf() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [shelfTitle, setShelfTitle] = useState<string>("");
  const [shelfImage, setShelfImage] = useState<string | null>(null);
  const [shelfVariant, setShelfVariant] = useState<string>("Carrossel");

  const loadingMiniMobile = useMediaQuery("(max-width:640px)");
  const loadingMobile = useMediaQuery("(max-width:768px)");
  const loadingTablet = useMediaQuery("(max-width:1024px)");

  let loadingCards = 4;
  if (loadingMiniMobile) loadingCards = 1;
  else if (loadingMobile) loadingCards = 1;
  else if (loadingTablet) loadingCards = 3;

  useEffect(() => {
    let isMounted = true;

    async function fetchShelf() {
      try {
        const siteContent = await getSiteContent();

        const shelf: Shelf | undefined = siteContent.shelfs?.[0];
        if (!shelf || !isMounted) return;

        setShelfTitle(shelf.title);
        setShelfImage(shelf.image_url || null);
        setShelfVariant(shelf.variant || "Carrossel");

        const collection = await getCollectionById(shelf.collection.id);
        if (!isMounted) return;

        const productsList = collection.products || [];
        const limit = 12;

        /* 🔀 Se tiver mais de 12 produtos, embaralha e pega 12 aleatórios */
        const randomized =
          productsList.length > limit
            ? shuffleArray(productsList).slice(0, limit)
            : productsList;

        setProducts(randomized as Product[]);
      } catch (error) {
        console.error("❌ Erro ao carregar prateleira:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchShelf();

    return () => {
      isMounted = false;
    };
  }, []); // 🚀 busca só uma vez, não refaz em resize

  if (loading) {
    return (
      <div className={styles.shelf}>
        <div className={styles.container}>
          <h2 className={styles.shelfTitle}>
            <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
          </h2>

          <div className={styles.carouselLoading}>
            {Array.from({ length: loadingCards }).map((_, i) => (
              <div key={i} className={styles.loadingCard}>
                <Skeleton variant="rectangular" width={300} height={300} animation="wave" />
                <Skeleton variant="rounded" width={300} height={15} animation="wave" />
                <Skeleton variant="rounded" width={100} height={15} animation="wave" />
                <Skeleton variant="rounded" width={150} height={15} animation="wave" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.shelf}>
      <div className={styles.container}>
        <h2 className={styles.shelfTitle}>
          <span>{shelfTitle}</span>
        </h2>

        {shelfVariant === "Carrossel" && (
          <div className={styles.Carrossel}>
            {shelfImage && (
              <div className={styles.shelfImage}>
                <Image src={shelfImage} alt={shelfTitle} fill />
              </div>
            )}

            <Swiper
              key={shelfImage ? "with-image" : "no-image"}
              modules={[Autoplay, Pagination]}
              spaceBetween={20}
              loop={false}
              autoplay={false}
              pagination={{ clickable: true }}
              breakpoints={{
                0: { slidesPerView: 2, slidesPerGroup: 2 },
                640: { slidesPerView: 2, slidesPerGroup: 2 },
                768: { slidesPerView: 2, slidesPerGroup: 2 },
                1024: { slidesPerView: shelfImage ? 2 : 3, slidesPerGroup: shelfImage ? 2 : 3, },
                1440: { slidesPerView: shelfImage ? 3 : 4, slidesPerGroup: shelfImage ? 3 : 4, },
              }}
            >
              {products.map((product, index) => (
                <SwiperSlide key={index}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {shelfVariant === "Listagem" && (
          <div className={styles.Listagem}>
            {products.map((product, index) => (
              <div key={index}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductShelf;
