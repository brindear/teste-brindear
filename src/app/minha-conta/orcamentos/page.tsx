"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import { Skeleton } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

type Customizations = {
  type: string;
  location: string;
  area: string;
};

type Product = {
  product_name: string;
  image_url: string;
  quantity: number;
  total_value: number;
  selected_color: string;
  observations: string;
  customizations: Customizations;
};

type Orcamento = {
  id: string;
  created_at: string;
  expires_at: string;
  total_value: number;
  products: Product[];
  client_id: string;
  status: "Pendente" | "Expirado";
};

const Quote = () => {
  const { client, loading } = useAuth();
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>([]);
  const [loadingOrcamentos, setLoadingOrcamentos] = useState(true);
  const router = useRouter();

  // 🔹 Recupera o ID do cliente logado (do contexto ou do localStorage)
  const clientId =
    client?.id ||
    (() => {
      try {
        const saved = JSON.parse(localStorage.getItem("client_data") || "null");
        return saved?.id || null;
      } catch {
        return null;
      }
    })();

  // 🔸 Se não houver cliente logado, redireciona para home
  useEffect(() => {
    if (!loading && !clientId) {
      router.push("/");
    }
  }, [loading, clientId, router]);

  // 🔹 Busca orçamentos do cliente logado
  useEffect(() => {
    if (!clientId) return;

    const fetchOrcamentos = async () => {
      try {
        const res = await fetch(
          `https://brindear-backend.onrender.com/orcamentos?client_id=${clientId}`
        );
        if (!res.ok) throw new Error("Erro ao buscar orçamentos");
        const data = await res.json();
        setOrcamentos(data);
      } catch (error) {
        console.error("Erro ao buscar orçamentos:", error);
      } finally {
        setLoadingOrcamentos(false);
      }
    };

    fetchOrcamentos();
  }, [clientId]);

  // 🔧 Formata preço
  const formatarPreco = (valor: number): string => {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    });
  };

  // --- ESTADO DE LOADING ---
  if (loading || loadingOrcamentos)
    return (
      <div className={styles.quotes}>
        <h1>Orçamentos</h1>
        <Skeleton variant="rectangular" width="100%" height={400} animation="wave" />
      </div>
    );

  // --- SEM ORÇAMENTOS ---
  if (!orcamentos.length)
    return (
      <div className={styles.quotes}>
        <h1>Orçamentos</h1>
        <p>Nenhum orçamento encontrado.</p>
      </div>
    );

  // --- CONTEÚDO ---
  return (
    <div className={styles.quotes}>
      <h1>Orçamentos</h1>
      {orcamentos.map((orcamento) => (
        <div key={orcamento.id} className={styles.quote}>
          <div className={styles.header}>
            <div className={styles.info}>
              <div className={styles.item}>
                <p className={styles.title}>Data do Orçamento</p>
                <p className={styles.text}>
                  {new Date(orcamento.created_at).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <div className={styles.item}>
                <p className={styles.title}>Total</p>
                <p className={styles.text}>{formatarPreco(orcamento.total_value)}</p>
              </div>
              <div className={styles.item}>
                <p className={`${styles.title} ${styles.orderId}`}>{orcamento.id}</p>
                <p
                  className={`${styles.status} ${
                    orcamento.status === "Expirado" ? styles.expired : styles.pending
                  }`}
                >
                  {orcamento.status}
                </p>
              </div>
            </div>
          </div>

          <div className={styles.order}>
            <div className={styles.products}>
              {orcamento.products.map((product, index) => (
                <div key={index} className={styles.product}>
                  <Image
                    src={product.image_url}
                    alt={product.product_name}
                    width={80}
                    height={80}
                  />
                  <div>
                    <p className={styles.productName}>{product.product_name}</p>
                    <p className={styles.color}>
                      {product.selected_color}
                      {product.customizations && (
                        <>
                          {" "}
                          - <b>Customização:</b> {product.customizations.type}
                        </>
                      )}
                    </p>
                    <p className={styles.quantity}>
                      {product.quantity} unidade{product.quantity > 1 ? "s" : ""} -{" "}
                      <b>{formatarPreco(product.total_value)}</b>
                    </p>
                    {product.observations && (
                      <p className={styles.observations}>{product.observations}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Quote;