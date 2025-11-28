"use client";

import React, { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type SwiperClass from "swiper"; // Tipagem oficial do Swiper
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

import { getSiteContent } from "../../../utils/siteContent";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./styles.module.scss";
import { Skeleton } from "@mui/material";

type Client = string; 

export default function ClientsCarousel() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const swiperRef = useRef<SwiperClass | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function fetchClients() {
      try {
        const siteContent = await getSiteContent();
        const allClients: Client[] = siteContent.clients || [];
        setClients(allClients);
      } catch (error) {
        console.error("Erro ao carregar clientes:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchClients();
  }, []);

  const onSwiper = (swiper: SwiperClass) => {
    swiperRef.current = swiper;
    try {
      const wrapper = swiper.el.querySelector(".swiper-wrapper") as HTMLElement | null;
      if (wrapper) wrapper.style.transitionTimingFunction = "linear";
    } catch {} 
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onEnter = () => swiperRef.current?.autoplay?.stop?.();
    const onLeave = () => swiperRef.current?.autoplay?.start?.();

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [loading]);

  const slidesToRender = loading ? [] : [...clients, ...clients];

  return (
    <div className={styles.clients} ref={containerRef}>
      <div className={styles.container}>
        <h2 className={styles.shelfTitle}>
          <span>Nossos Clientes</span>
        </h2>
        <div className={styles.Carrossel}>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={50}
            loop
            autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: true }}
            speed={2500}
            onSwiper={onSwiper}
            breakpoints={{
              640: { slidesPerView: 1, slidesPerGroup: 1 },
              768: { slidesPerView: 2, slidesPerGroup: 1 },
              1024: { slidesPerView: 3, slidesPerGroup: 1 },
              1440: { slidesPerView: 6, slidesPerGroup: 1 },
            }}
          >
            {loading
              ? Array.from({ length: 1 }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <Skeleton variant="rectangular" width="100%" height={200} animation="wave" />
                  </SwiperSlide>
                ))
              : slidesToRender.map((client, index) => (
                  <SwiperSlide key={index}>
                    <Image src={client} alt={`client-${index}`} width={150} height={100} className={styles.clientLogo} />
                  </SwiperSlide>
                ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}