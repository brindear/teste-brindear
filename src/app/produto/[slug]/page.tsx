"use client";

import { useState } from "react";
import styles from "./styles.module.scss";

import Loading from "../../../../components/site/product/Loading";
import ContentProductPage from "../../../../components/site/product/Content";

export default function ProductPage() {
  const [loading, setLoading] = useState(true);

  return (
    <div className={styles.productPage}>
      <ContentProductPage setLoading={setLoading} />
      {loading && <Loading />}
    </div>
  );
}