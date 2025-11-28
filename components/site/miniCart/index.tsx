"use client";
import React, { useEffect, useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  IconButton,
  Divider,
  Button,
  Skeleton,
  useMediaQuery,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import Image from "next/image";
import styles from "./styles.module.scss";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/app/produto/[slug]/productHelpers";
import { useAuth } from "@/app/context/AuthContext"; // 👈 importar o contexto
import LoginModal from "../login"; // 👈 importar o modal de login

interface CartItem {
  id: string;
  ProdReference: string;
  Name: string;
  MainImage?: string;
  selected_color?: string | null;
  customizations?: { type: string; location: string; area?: string } | null;
  observations?: string;
  quantity: number;
  total_value: number;
  status: "Pendente" | "Expirado";
}

interface MiniCartProps {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

const MiniCart = ({ cartOpen, setCartOpen }: MiniCartProps) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false); // 👈 controla o modal de login
  const router = useRouter();
  const { client, loading: authLoading } = useAuth();

  const isMobile = useMediaQuery("(max-width:1024px)");
  const width = isMobile ? "100vw" : "500px";

  // 🔹 Carrega o carrinho
  const fetchCart = () => {
    setLoading(true);
    const storedCart = localStorage.getItem("orderForm");
    if (storedCart) setCartItems(JSON.parse(storedCart));
    else setCartItems([]);
    setLoading(false);
  };

  useEffect(() => {
    if (cartOpen) fetchCart();
  }, [cartOpen]);

  // 🔹 Remove item do carrinho
  const handleRemove = (index: number) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);
    setCartItems(updatedCart);
    localStorage.setItem("orderForm", JSON.stringify(updatedCart));
    localStorage.setItem("cartCount", String(updatedCart.length));
    window.dispatchEvent(
      new CustomEvent("cartUpdated", { detail: { count: updatedCart.length } })
    );
  };

  const total = cartItems.reduce((sum, item) => sum + item.total_value, 0);

  const truncateText = (text: string, maxLength: number) =>
    text.length <= maxLength ? text : text.slice(0, maxLength) + "...";

  // 🔹 Cria orçamento (reutilizado após login)
  const criarOrcamento = async (clientId: string) => {
    if (!cartItems.length) return;

    try {
      const clienteRes = await fetch(
        `https://brindear-backend.onrender.com/clientes/${clientId}`
      );
      if (!clienteRes.ok)
        throw new Error("Erro ao buscar informações do cliente");
      const clienteData = await clienteRes.json();

      const customer_name = clienteData.Name;
      const customer_email = clienteData.Email;
      if (!customer_name || !customer_email)
        throw new Error("Dados do cliente não encontrados");

      const payload = {
        client_id: clientId,
        customer_name,
        customer_email,
        products: cartItems.map((p) => ({
          product_id: p.ProdReference,
          product_name: p.Name,
          quantity: p.quantity,
          unit_price: p.total_value / p.quantity,
          total_value: p.total_value,
          selected_color: p.selected_color || null,
          observations: p.observations || null,
          customizations: p.customizations || null,
          image_url: p.MainImage
            ? `https://www.spotgifts.com.br/fotos/produtos/${p.MainImage}`
            : null,
        })),
      };

      const res = await fetch(
        "https://brindear-backend.onrender.com/orcamentos",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) throw new Error("Erro ao criar orçamento");

      // Limpa carrinho
      localStorage.removeItem("orderForm");
      localStorage.setItem("cartCount", "0");
      window.dispatchEvent(new CustomEvent("cartUpdated", { detail: { count: 0 } }));

      setCartItems([]);
      setCartOpen(false);

      // Redireciona
      router.push("/minha-conta/orcamentos");
    } catch (err) {
      console.error(err);
      alert("Erro ao enviar orçamento");
    }
  };

  // 🔹 Clique no botão Fazer Orçamento
  const handleFazerOrcamento = async () => {
    if (!cartItems.length) return;

    // Se ainda carregando auth, evita ação prematura
    if (authLoading) return;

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

    if (!clientId) {
      // 👇 abre modal de login
      setLoginOpen(true);
      return;
    }

    // 👇 se já logado, envia orçamento normalmente
    await criarOrcamento(clientId);
  };

  // 🔹 Quando o login for concluído, cria orçamento automaticamente
  const handleLoginSuccess = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("client_data") || "null");
      if (saved?.id) {
        setLoginOpen(false);
        criarOrcamento(saved.id);
      }
    } catch (err) {
      console.error("Erro ao continuar após login:", err);
    }
  };

  return (
    <>
      <Drawer
        anchor="right"
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        className={styles.miniCart}
      >
        <div
          style={{
            width,
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            padding: 16,
          }}
        >
          <div className={styles.header}>
            <h2>Carrinho</h2>
            <button
              className={styles.closeButton}
              onClick={() => setCartOpen(false)}
            >
              <CloseOutlinedIcon />
            </button>
          </div>
          <Divider />
          <div className={styles.content}>
            {loading ? (
              <Skeleton
                variant="rectangular"
                width="100%"
                height={120}
                animation="wave"
              />
            ) : cartItems.length ? (
              <List
                style={{ overflowY: "auto", flex: 1 }}
                className={styles.products}
              >
                {cartItems.map((item, idx) => (
                  <ListItem
                    key={idx}
                    className={styles.listItem}
                    alignItems="flex-start"
                    secondaryAction={
                      <IconButton edge="end" onClick={() => handleRemove(idx)}>
                        <DeleteIcon />
                      </IconButton>
                    }
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 16,
                        alignItems: "flex-start",
                      }}
                    >
                      {item.MainImage && (
                        <Image
                          src={`https://www.spotgifts.com.br/fotos/produtos/${item.MainImage}`}
                          alt={item.Name}
                          width={80}
                          height={80}
                          style={{ borderRadius: 4 }}
                        />
                      )}
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontWeight: "bold" }}>{item.Name}</p>
                        <p style={{ margin: "10px 0 5px 0" }}>
                          <b>Cor:</b> {item.selected_color || "—"}
                        </p>
                        {item.customizations && (
                          <p style={{ margin: "0 0 15px 0" }}>
                            <b>Personalização:</b> {item.customizations.type}
                          </p>
                        )}
                        {item.observations && (
                          <p style={{ padding: "0 0 12px 0" }}>
                            <b>Observações:</b> {truncateText(item.observations, 50)}
                          </p>
                        )}
                        <p>
                          <b>R$ {formatPrice(item.total_value)}</b> - {item.quantity}{" "}
                          {item.quantity > 1 ? "unidades" : "unidade"}
                        </p>
                      </div>
                    </div>
                  </ListItem>
                ))}
              </List>
            ) : (
              <div className={styles.emptyCart}>
                <h2>Carrinho vazio!</h2>
              </div>
            )}
            <div className={styles.footer}>
              <div className={styles.total}>
                <p className={styles.text}>Total:</p>
                <p className={styles.text}>R$ {formatPrice(total)}</p>
              </div>
              <Button
                variant="contained"
                className={styles.addButton}
                onClick={handleFazerOrcamento}
                disabled={!cartItems.length}
              >
                Fazer Orçamento
              </Button>
            </div>
          </div>
        </div>
      </Drawer>

      {/* 🔹 Modal de Login (com callback) */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess} // 👈 executa orçamento após login
      />
    </>
  );
};

export default MiniCart;