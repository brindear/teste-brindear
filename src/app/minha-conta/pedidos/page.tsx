"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.scss";
import { Button, Skeleton, Snackbar, Alert } from "@mui/material";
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

type Venda = {
  id: string;
  created_at: string;
  delivery_time?: string;
  shipping_value?: number;
  total_value: number;
  products: Product[];
  client_id: string;
  status: string;
};

const Orders = () => {
  const { client, loading } = useAuth();
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [loadingVendas, setLoadingVendas] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<
    "success" | "error" | "warning" | "info"
  >("success");
  const [loadingBoleto, setLoadingBoleto] = useState(false);
  const router = useRouter();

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

  useEffect(() => {
    if (!loading && !clientId) {
      router.push("/");
    }
  }, [loading, clientId, router]);

  useEffect(() => {
    if (!clientId) return;

    const fetchVendas = async () => {
      try {
        const res = await fetch(
          `https://brindear-backend.onrender.com/vendas?client_id=${clientId}`
        );
        if (!res.ok) throw new Error("Erro ao buscar vendas");
        const data = await res.json();
        setVendas(data);
      } catch (error) {
        console.error("Erro ao buscar vendas:", error);
      } finally {
        setLoadingVendas(false);
      }
    };

    fetchVendas();
  }, [clientId]);

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openModal]);

  const handleCloseSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  const formatarPreco = (valor: number): string => {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    });
  };

  const handleOpenModal = () => {
    setOpenModal(!openModal);
  };

  const handleSolicitarBoleto = async (vendaId: string) => {
    setLoadingBoleto(true);
    try {
      const response = await fetch(
        `https://brindear-backend.onrender.com/vendas/${vendaId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "Boleto solicitado" }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setVendas((prev) =>
          prev.map((v) =>
            v.id === vendaId ? { ...v, status: "Boleto solicitado" } : v
          )
        );
        setSnackbarMessage("Boleto solicitado com sucesso!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setOpenModal(false);
      } else {
        console.error("Erro ao atualizar status:", data);
        setSnackbarMessage("Falha ao solicitar boleto.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error("Erro de rede:", error);
      setSnackbarMessage("Erro de conexão com o servidor.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoadingBoleto(false);
    }
  };

  if (loading || loadingVendas)
    return (
      <div className={styles.quotes}>
        <h1>Pedidos</h1>
        <Skeleton
          variant="rectangular"
          width="100%"
          height={400}
          animation="wave"
        />
      </div>
    );

  if (!vendas.length)
    return (
      <div className={styles.quotes}>
        <h1>Pedidos</h1>
        <p>Nenhuma venda encontrada.</p>
      </div>
    );

  return (
    <div className={styles.quotes}>
      <h1>Pedidos</h1>
      {vendas.map((venda) => (
        <button
          key={venda.id}
          className={styles.quote}
          onClick={handleOpenModal}
        >
          <div className={styles.header}>
            <div className={styles.info}>
              <div className={styles.item}>
                <p className={styles.title}>Prazo de entrega</p>
                <p className={styles.text}>{venda.delivery_time}</p>
              </div>
              <div className={styles.totalContainer}>
                <div className={styles.item}>
                  <p className={styles.title}>Subtotal</p>
                  <p className={styles.text}>
                    {formatarPreco(venda.total_value)}
                  </p>
                </div>
                {venda.shipping_value !== undefined && (
                  <>
                    <div className={styles.item}>
                      <p className={styles.title}>Frete</p>
                      <p className={styles.text}>
                        {venda.shipping_value === 0
                          ? "Grátis"
                          : formatarPreco(venda.shipping_value || 0)}
                      </p>
                    </div>
                    <div className={styles.item}>
                      <p className={styles.title}>Total</p>
                      <p className={styles.text}>
                        {formatarPreco(
                          venda.total_value + (venda.shipping_value || 0)
                        )}
                      </p>
                    </div>
                  </>
                )}
              </div>
              <div className={styles.item}>
                <p className={styles.title}>Status</p>
                <p
                  className={`${styles.status} ${
                    venda.status === "Concluida"
                      ? styles.expired
                      : styles.pending
                  }`}
                >
                  {venda.status === "Aprovada"
                    ? "Solicitar boleto"
                    : venda.status}
                </p>
              </div>
            </div>
          </div>
          <div className={styles.order}>
            <div className={styles.products}>
              {venda.products.map((product, index) => (
                <div key={index} className={styles.product}>
                  <Image
                    src={product.image_url || "/placeholder.png"}
                    alt={product.product_name}
                    width={80}
                    height={80}
                  />
                  <div>
                    <p className={styles.productName}>
                      {product.product_name}
                    </p>
                    <p className={styles.color}>
                      {product.selected_color}
                      {product.customizations && (
                        <>
                          {" "}
                          - <b>Customização:</b> {product.customizations.type} /{" "}
                          {product.customizations.location} /{" "}
                          {product.customizations.area}
                        </>
                      )}
                    </p>
                    <p className={styles.quantity}>
                      {product.quantity} unidade
                      {product.quantity > 1 ? "s" : ""} -{" "}
                      <b>{formatarPreco(product.total_value)}</b>
                    </p>
                    {product.observations && (
                      <p className={styles.observations}>
                        {product.observations}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </button>
      ))}
      {openModal && (
        <div className={styles.salesModal}>
          <div className={styles.modal}>
            <Button
              variant="contained"
              className={styles.cancelButton}
              onClick={handleOpenModal}
            >
              Fechar modal
            </Button>
            <Button
              variant="contained"
              className={styles.submitButton}
              onClick={() => handleSolicitarBoleto(vendas[0]?.id)}
              disabled={loadingBoleto}
            >
              {loadingBoleto ? "Solicitando..." : "Solicitar boleto"}
            </Button>
          </div>
        </div>
      )}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Orders;