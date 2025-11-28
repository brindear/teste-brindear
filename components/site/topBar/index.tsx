"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import { getSiteContent } from "../../../utils/siteContent";

import "swiper/css";
import styles from "./styles.module.scss";

function TopBar() {
  const [texts, setTexts] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const siteContent = await getSiteContent();
        setTexts(siteContent.topbar ?? []);
      } catch (error) {
        console.error("Erro ao carregar top bar:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className={styles.topBar}>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
      >
        {loading
          ? <SwiperSlide>Carregando...</SwiperSlide>
          : texts.map((text, index) => (
              <SwiperSlide key={index}>
                <p className={styles.text}>{text}</p>
              </SwiperSlide>
            ))}
      </Swiper>
    </div>
  );
}

export default TopBar;