"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper"; // 👈 importa o tipo correto
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/navigation";
import { Thumbs, Navigation } from "swiper/modules";
import styles from "./styles.module.scss";

interface Props {
  images: string[];
  productName: string;
  thumbsSwiper: SwiperClass | null;
  setThumbsSwiper: (swiper: SwiperClass) => void;
}

export function ProductGallery({ images, productName, thumbsSwiper, setThumbsSwiper }: Props) {
  return (
    <div className={styles.productGallery}>
      <Swiper
        modules={[Thumbs]}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        slidesPerView={1}
        className={styles.mainSwiper}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <Image
              src={`https://www.spotgifts.com.br/fotos/produtos/${img}`}
              alt={productName}
              width={700}
              height={700}
              className={styles.mainImage}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.thumbsWrapper}>
        <button className="swiper-button-prev" />
        <Swiper
          modules={[Thumbs, Navigation]}
          onSwiper={setThumbsSwiper}
          slidesPerView="auto"
          spaceBetween={10}
          watchSlidesProgress
          slideToClickedSlide
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
          className={styles.thumbsSwiper}
        >
          {images.map((img, index) => (
            <SwiperSlide
              key={index}
              className={styles.slide}
              style={{ width: "100px" }}
            >
              <Image
                src={`https://www.spotgifts.com.br/fotos/produtos/${img}`}
                alt={`${productName} - ${index}`}
                width={100}
                height={100}
                className={styles.thumbImage}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <button className="swiper-button-next" />
      </div>
    </div>
  );
}