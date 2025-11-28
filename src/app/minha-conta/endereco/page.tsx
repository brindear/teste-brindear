"use client";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@mui/material";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import styles from "./styles.module.scss";

interface Cliente {
  id: string;
  street?: string;
  number?: string;
  complement?: string;
  zip_code?: string;
  city?: string;
  state?: string;
  neighborhood?: string;
  country?: string;
}

const Address = () => {
  const { client, loading } = useAuth();
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [loadingCliente, setLoadingCliente] = useState(true);
  const router = useRouter();

  // 🔹 Pega o ID do cliente logado (do contexto ou do localStorage)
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

  // 🔹 Busca os dados do cliente logado
  useEffect(() => {
    if (!clientId) return;

    const fetchCliente = async () => {
      try {
        const res = await fetch(`https://brindear-backend.onrender.com/clientes/${clientId}`);
        if (!res.ok) throw new Error("Erro ao buscar cliente");
        const data = await res.json();
        setCliente(data);
      } catch (error) {
        console.error("Erro ao carregar dados do cliente:", error);
      } finally {
        setLoadingCliente(false);
      }
    };

    fetchCliente();
  }, [clientId]);

  // --- LOADING ---
  if (loading || loadingCliente)
    return (
      <div className={styles.myAccount}>
        <div className={styles.row}>
          <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
          <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
        </div>
        <div className={styles.row}>
          <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
          <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
        </div>
        <div className={styles.row}>
          <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
          <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
        </div>
      </div>
    );

  if (!cliente) return null;

  // --- CONTEÚDO ---
  return (
    <div className={styles.myAccount}>
      <div className={styles.row}>
        <div className={styles.item}>
          <p className={styles.title}>Logradouro</p>
          <p className={styles.text}>
            {cliente.street || "—"}, {cliente.number || "—"}
          </p>
        </div>
        <div className={styles.item}>
          <p className={styles.title}>Complemento</p>
          <p className={styles.text}>{cliente.complement || "—"}</p>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.item}>
          <p className={styles.title}>CEP</p>
          <p className={styles.text}>{cliente.zip_code || "—"}</p>
        </div>
        <div className={styles.item}>
          <p className={styles.title}>Cidade</p>
          <p className={styles.text}>
            {cliente.city || "—"}, {cliente.state || "—"}
          </p>
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.item}>
          <p className={styles.title}>Bairro</p>
          <p className={styles.text}>{cliente.neighborhood || "—"}</p>
        </div>
        <div className={styles.item}>
          <p className={styles.title}>País</p>
          <p className={styles.text}>{cliente.country || "—"}</p>
        </div>
      </div>
    </div>
  );
};

export default Address;