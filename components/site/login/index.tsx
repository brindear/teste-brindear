"use client";
import React, { useState } from "react";
import styles from "./styles.module.scss";
import Register from "./register";
import {
  Box,
  Button,
  Modal,
  Tabs,
  Tab,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://brindear-backend.onrender.com";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
}

interface LoginResponse {
  message: string;
  token: string;
  cliente: {
    id: string;
    name: string;
    email: string;
  };
  error?: string;
}

const LoginModal: React.FC<LoginModalProps> = ({
  open,
  onClose,
  onLoginSuccess,
}) => {
  const { login } = useAuth();
  const router = useRouter();

  const [tabIndex, setTabIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
    setEmail("");
    setPassword("");
    setErrors({});
  };

  // ===================== LOGIN ===================== //
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = "Informe seu e-mail";
    if (!password) newErrors.password = "Informe sua senha";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});
    try {
      const response = await fetch(`${API_BASE}/clientes/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result: LoginResponse = await response.json();

      if (!response.ok) {
        const msg =
          result.error === "Cliente não encontrado."
            ? "E-mail não encontrado"
            : "E-mail ou senha incorretos";
        setSnackbar({ open: true, message: msg, severity: "error" });
        setErrors({ email: msg });
        throw new Error(msg);
      }

      login({ token: result.token, cliente: result.cliente });
      onClose();

      if (onLoginSuccess) onLoginSuccess();
      else router.push("/minha-conta");

      setSnackbar({
        open: true,
        message: "Login realizado com sucesso!",
        severity: "success",
      });
    } catch (err) {
      console.error("Erro no login:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal open={open} onClose={onClose} className={styles.modal}>
        <Box className={styles.modalContent}>
          <Tabs value={tabIndex} onChange={handleTabChange} centered>
            <Tab label="Cadastro" />
            <Tab label="Login" />
          </Tabs>

          {/* ======== CADASTRO ======== */}
          {tabIndex === 0 && (
            <Register
              onRegisterSuccess={(newEmail) => {
                setEmail(newEmail);
                setTabIndex(0);
                setSnackbar({
                  open: true,
                  message: "Cadastro realizado com sucesso! Faça login.",
                  severity: "success",
                });
              }}
            />
          )}

          {/* ======== LOGIN ======== */}
          {tabIndex === 1 && (
            <Box
              component="form"
              onSubmit={handleLogin}
              className={styles.loginForm}
            >
              <TextField
                required
                fullWidth
                label="E-mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                variant="standard"
                error={!!errors.email}
                helperText={errors.email}
              />

              <TextField
                required
                fullWidth
                label="Senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                variant="standard"
                error={!!errors.password}
                helperText={errors.password}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                sx={{ mt: 2 }}
                className={styles.loginButton}
              >
                {loading ? "Aguarde..." : "Entrar"}
              </Button>
            </Box>
          )}
        </Box>
      </Modal>

      {/* Snackbar para feedbacks */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default LoginModal;