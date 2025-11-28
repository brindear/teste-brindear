"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { getSiteContent } from "../../../utils/siteContent";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./styles.module.scss";
import Banner from "../banner";

import { Skeleton } from "@mui/material";

function Carousel() {
  const [banners, setBanners] = useState<{ url: string; link: string }[]>([]);
  const [mobileBanners, setMobileBanners] = useState<{ url: string; link: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const siteContent = await getSiteContent();       

        setBanners(siteContent.banners || []);
        setMobileBanners(siteContent.banners_mobile || []);
      } catch (error) {
        console.error("Erro ao carregar banners:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    // Detecta se é desktop
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Escolhe lista correta
  const activeBanners = isDesktop ? banners : mobileBanners;

  return (
    <div className={styles.carousel}>
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={activeBanners.length > 1}
        autoplay={{ delay: 8000, disableOnInteraction: true }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            // Só mostra thumbnails no desktop
            if (isDesktop && banners[index]) {
              return `
                <span class="${className}">
                  <img src="${banners[index].url}" class="${styles.thumb}" />
                </span>
              `;
            }
            return `<span class="${className}"></span>`;
          },
        }}
      >
        {loading
          ? Array.from({ length: 1 }).map((_, index) => (
            <SwiperSlide key={index}>
              <Skeleton
                variant="rectangular"
                width="100%"
                height={400}
                animation="wave"
              />
            </SwiperSlide>
          ))
          : activeBanners.map((banner, index) => (
            <SwiperSlide key={index}>
              <Banner image={banner.url} link={banner.link} />
            </SwiperSlide>
          ))}
      </Swiper>
    </div>
  );
}

export default Carousel;
