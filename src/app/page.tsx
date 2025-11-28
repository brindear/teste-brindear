import React from 'react'
import styles from "./page.module.scss";

import Carousel from '../../components/site/carrossel';
import Categories from '../../components/site/categories';
import ProductShelf from '../../components/site/productShelf';
import ProductShelf2 from '../../components/site/productShelf2';
import Ratings from '../../components/site/ratings';
import ProductShelf3 from '../../components/site/productShelf3';
import MiniBanners from '../../components/site/miniBanners';
import ClientsCarousel from '../../components/site/clientsCarousel';
import FAQ from '../../components/site/faq';

export default function Home() {
  return (
    <div className={styles.home}>
      <main className={styles.main}>
        <Carousel />
        <Categories />
        <ProductShelf />
        <MiniBanners />
        <ProductShelf2 />
        <Ratings />
        <ProductShelf3 />
        <ClientsCarousel />
        <FAQ />
      </main>
    </div>
  );
}
