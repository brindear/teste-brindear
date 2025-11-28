"use client";
import React, { useState, useEffect } from "react";
import styles from "./styles.module.scss";
import Image from "next/image";
import Link from "next/link";
import { getPricesByProdReference } from "../../../utils/products";

interface Price {
  [key: `Price${number}`]: number | string | undefined;
  [key: `MinQt${number}`]: number | string | undefined;
}

interface Product {
  id?: string;
  ProdReference: string;
  slug: string;
  Name: string;
  MainImage?: string;
  prices?: Price[];
  fornecedor_id: number;
}

interface ProductCardProps {
  product: Product;
  theme?: "light" | "dark";
}

const ProductCard: React.FC<ProductCardProps> = ({ product, theme = "light" }) => {
  const [prices, setPrices] = useState<Price[] | null>(null);  

  const productId = product.ProdReference;

  useEffect(() => {
    async function fetchProduct() {
      try {
        const priceData = await getPricesByProdReference(productId);
        setPrices(priceData);
      } catch (error) {
        console.error("Erro ao carregar produto e preços:", error);
      }
    }

    fetchProduct();
  }, [productId]);

  const baseUrl = (() => {
    switch (product.fornecedor_id) {
      case 1:
        return "https://www.spotgifts.com.br/fotos/produtos";
      case 2:
        return "https://outro-dominio.com.br/imagens/produtos";
      case 3:
        return "https://terceiro-dominio.com/produtos";
      default:
        return "";
    }
  })();

  const imageUrl =
    product.MainImage && baseUrl
      ? `${baseUrl}/${product.MainImage.replace(/^\/+/, "")}`
      : "/placeholder.jpg";

  const rawPrice = prices?.[0]?.Price1;
  const rawMinQt = prices?.[0]?.MinQt1;

  const price = rawPrice != null ? Number(rawPrice) : 0;
  const minQuantity = rawMinQt != null ? Number(rawMinQt) : 1;

  const formatPrice = (value?: number) => {
    if (value === undefined || value === null) return "0,00";
    return new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  };

  const formatQuantity = (value?: number) => {
    if (value === undefined || value === null) return "0";
    return new Intl.NumberFormat("pt-BR").format(value);
  };
  // TODO: Tabela de marckup de valores para multiplicar
  // if (minQuantity > 300) {
  //   price = price * 1.2;
  // } else if (minQuantity > 200) {
  //   price = price * 1.5;
  // } else if (minQuantity > 100) {
  //   price = price * 1.7;
  // } else {
  //   price = price * 2;
  // }

  return (
    <Link href={`/produto/${product.slug}`} className={`${styles.productCard} ${theme === "dark" ? styles.dark : ""}`}>
      <div className={styles.productImage}>
        <Image src={imageUrl} alt={product.Name || "Imagem do produto"} fill />
        {/* <button className={styles.productButton}>+</button> */}
      </div>
      <div className={styles.productInfo}>
        <h2 className={styles.productName}>{product.Name}</h2>
        <p className={styles.priceText}>A partir de:</p>
        <div className={styles.priceContainer}>
          <p className={styles.price}>R$ {formatPrice(price)}</p>
          <p className={styles.priceText}>a cada {minQuantity > 1 ? formatQuantity(minQuantity) : ""} {minQuantity > 1 ? "unidades" : "unidade"}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;