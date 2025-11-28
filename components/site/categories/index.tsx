"use client";

import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { getSiteContent } from "../../../utils/siteContent";

type Category = {
    categoryName: string;
    image: string;
    link: string;
};

export default function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function load() {
            try {
                const siteContent = await getSiteContent();
                setCategories(siteContent.categories || []);
            } catch (err) {
                console.error("Erro ao carregar categorias:", err);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    return (
        <div className={styles.categories}>
            <div className={styles.container}>
                <div className={styles.Carrossel}>
                    <Swiper
                        modules={[Pagination]}
                        spaceBetween={20}
                        loop={false}
                        autoplay={false}
                        pagination={{ clickable: true }}
                        allowTouchMove={true}
                        centeredSlides={true}
                        breakpoints={{
                            0: { slidesPerView: 3, slidesPerGroup: 3 },
                            640: { slidesPerView: 3, slidesPerGroup: 3 },
                            768: { slidesPerView: 3, slidesPerGroup: 3 },
                            1024: { slidesPerView: 5, slidesPerGroup: 5 },
                            1440: { slidesPerView: 5, slidesPerGroup: 5 },
                        }}
                    >
                        {loading ? (
                            <>
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <SwiperSlide key={i}>
                                        <div className={styles.category}>
                                            <div
                                                style={{
                                                    width: 200,
                                                    height: 200,
                                                    background: "#eee",
                                                    borderRadius: 10,
                                                }}
                                            ></div>
                                            <span className={styles.name}>Carregando...</span>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </>
                        ) : (
                            categories.map((category, index) => (
                                <SwiperSlide key={index}>
                                    <a href={category.link} className={styles.category}>
                                        <img
                                            src={category.image}
                                            alt={category.categoryName}
                                            className={styles.categoryImage}
                                        />
                                        <span className={styles.name}>
                                            {category.categoryName}
                                        </span>
                                    </a>
                                </SwiperSlide>
                            ))
                        )}
                    </Swiper>
                </div>
            </div>
        </div>
    );
}
