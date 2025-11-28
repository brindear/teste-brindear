"use client";

import styles from "./styles.module.scss";

interface Product {
  id: string;
  Name: string;
  MainImage?: string;
  AllImageList?: string;
  ProdReference: string;
  Type?: string;
  Colors?: string;
  Description?: string;
  CustomizationTypes?: string;
  CountryOfOrigin?: string;
}

interface Props {
  product: Product | null;
}

export function ProductDescription({ product }: Props) {
  if (!product) return null;

  const hasAdditionalInfo =
    product.Colors ||
    product.Type ||
    product.CustomizationTypes ||
    product.CountryOfOrigin;    

  return (
    <div className={styles.descriptionContainer}>
      <div className={styles.container}>
        <h2 className={styles.title}>Descrição</h2>
        <p className={styles.description}>{product.Description}</p>

        {hasAdditionalInfo && (
          <div className={styles.additionalInfo}>
            <h2 className={styles.title}>Informações adicionais</h2>

            {product.ProdReference && (
              <div className={styles.info}>
                <p className={styles.infoType}>ID do Produto</p>
                <p className={styles.infoText}>{product.ProdReference}</p>
              </div>
            )}

            {product.Colors && (
              <div className={styles.info}>
                <p className={styles.infoType}>Cor</p>
                <p className={styles.infoText}>{product.Colors}</p>
              </div>
            )}

            {product.Type && (
              <div className={styles.info}>
                <p className={styles.infoType}>Categorias</p>
                <p className={styles.infoText}>{product.Type}</p>
              </div>
            )}

            {product.CustomizationTypes && (
              <div className={styles.info}>
                <p className={styles.infoType}>Customizações</p>
                <p className={styles.infoText}>{product.CustomizationTypes}</p>
              </div>
            )}

            {product.CountryOfOrigin && (
              <div className={styles.info}>
                <p className={styles.infoType}>País de Origem</p>
                <p className={styles.infoText}>{product.CountryOfOrigin}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}