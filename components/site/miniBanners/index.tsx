"use client";
import React, { useState, useEffect } from "react";
import styles from "./styles.module.scss";
import Image from "next/image";

import { getSiteContent } from "../../../utils/siteContent";
import { Skeleton } from "@mui/material";

const MiniBanners: React.FC = () => {
  const [miniBanners, setMiniBanners] = useState<{ url: string; link: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const siteContent = await getSiteContent();
        setMiniBanners(siteContent.mini_banners || []);
      } catch (error) {
        console.error("Erro ao carregar banners:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (!miniBanners) return null;

  return (
    <div className={styles.miniBanners}>
      <div className={styles.container}>
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className={styles.bannerWrapper}>
              <Skeleton
                variant="rectangular"
                width="500px"
                height="100%"
                animation="wave"
                sx={{ borderRadius: "12px" }}
              />
            </div>
          ))
        ) : (
          miniBanners.map((banner, index) => (
            <a
              key={index}
              href={banner.link || "#"}
              className={styles.bannerWrapper}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={banner.url}
                alt={`banner-${index}`}
                className={styles.banner}
                loading="lazy"
                fill
                sizes="(max-width: 768px) 100vw,
                    (max-width: 1200px) 50vw,
                    33vw"
                quality={100}
              />
            </a>
          ))
        )}
      </div>
    </div>
  );
};

export default MiniBanners;
