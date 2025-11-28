"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./styles.module.scss";
import ReviewCard from "./Card";

const reviews = [
    {
        url: "https://maps.app.goo.gl/HWMJ8Z2fb4VCQRCs6",
        author: "Francisco Garcia",
        review: [
            "O trabalho foi excelente, desde o contato inicial até a atenção aos detalhes da produção. A equipe sempre manteve contato, compartilhando atualizações e foi especialmente atenciosa à nossa necessidade de agilidade. O produto final atendeu às nossas expectativas de qualidade."
        ]
    },
    {
        url: "https://maps.app.goo.gl/uTcR79a8v1FQ1uMJA",
        author: "Ju Elias",
        review: [
            "Alexandre me prestou um excelente atendimento. Do início ao fim. O material das camisetas é de alta qualidade. Estava trabalhando com um prazo curto, ainda assim a Brindear me atendeu muito bem e com excelência. Recomendo de olhos fechados!"
        ]
    },
    {
        url: "https://maps.app.goo.gl/aPXu5rvAAdUsTb9z5",
        author: "Aline Alff",
        review: [
            "Atendimento excelente, super prestativo e diferenciado! Foram muito educados e atenciosos. A confecção e a entrega dos produtos foi super rápida e ágil, chegaram muito bem embalados e em perfeito estado. Recomendo!!"
        ]
    },
    {
        url: "https://maps.app.goo.gl/35KyrGGu7Q54D2Zg9",
        author: "Rafaella Blat",
        review: [
            "Muito bom! Recomendo a todos, as impressões são de extrema qualidade e o produto final mais ainda! Fizemos as canecas!"
        ]
    },
    {
        url: "https://maps.app.goo.gl/kJ67njW4L5SocLDS7",
        author: "Rosiane Schulman",
        review: [
            "Eficientes e prestativos, entregam material de qualidade em ótimo prazo.",
            "Recomendo fortemente!"
        ]
    },
    {
        url: "https://maps.app.goo.gl/XaH14bcFfRCpxqKDA",
        author: "Debora Andrade",
        review: [
            "Gostaria de parabenizar o atendimento impecável do Alexandre, que foi atencioso, prestativo e extremamente profissional durante todo o processo. A empresa também está de parabéns pela qualidade dos brindes e pela agilidade na entrega."
        ]
    },
    {
        url: "https://maps.app.goo.gl/P5Mnff6fhEnQ6KtC9",
        author: "Naia Paloma",
        review: [
            "O Alexandre é sempre muito atencioso, entrega os trabalhos com ótima qualidade e dentro do prazo combinado. Já realizamos diversos pedidos e sempre tivemos uma ótima experiência."
        ]
    },
    {
        url: "https://maps.app.goo.gl/hV5F7pKcTuKz7MpEA",
        author: "Be Crepaldi",
        review: [
            "Atendimento excelente! Muito rápido e prestativo.",
            "Fiz uma compra de brindes urgentes e o Alexandre me ajudou o tempo todo!",
            "Indico demais!"
        ]
    },
    {
        url: "https://maps.app.goo.gl/X5U3okoKswdjs4UQ7",
        author: "Muza Marketing Digital",
        review: [
            "O atendimento é excelente e os brindes de alta qualidade. Eles foram atenciosos e me deram toda a assistência para que eu fizesse a melhor escolha para o que estava buscando. Recomendo!!!"
        ]
    },
    {
        url: "https://maps.app.goo.gl/i592H8YWnKrc9FW2A",
        author: "Láislla de Gouveia",
        review: [
            "Encontrei a Brindear pelo Google mesmo, fiquei um pouco insegura no começo, mas me surpreendi positivamente com o atendimento e com a eficiência.",
            "Produtos de qualidade e entregues no prazo.",
        ]
    },
];

export default function Ratings() {
    return (
        <div className={styles.ratings}>
            <div className={styles.container}>
                <h3 className={styles.title}>
                    <span>Confira o que nossos clientes dizem</span>
                </h3>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={10}
                    loop={false}
                    autoplay={false}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        0: { slidesPerView: 2, slidesPerGroup: 2 },
                        640: { slidesPerView: 2, slidesPerGroup: 2 },
                        768: { slidesPerView: 2, slidesPerGroup: 2 },
                        1024: { slidesPerView: 3, slidesPerGroup: 3 },
                        1440: { slidesPerView: 4, slidesPerGroup: 4 },
                    }}
                    className={styles.Carrossel}
                >
                    {reviews.map((item, index) => (
                        <SwiperSlide key={index}>
                            <ReviewCard {...item} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
