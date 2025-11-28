import React, { useState, ChangeEvent, FormEvent } from "react";
import { TextField, Button, Snackbar, Alert } from "@mui/material";
import styles from "./styles.module.scss";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://brindear-backend.onrender.com";

interface FormData {
  nome: string;
  sobrenome: string;
  email: string;
  phone: string;
  document: string;
  company: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  zip_code: string;
  country: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  nome?: string;
  sobrenome?: string;
  email?: string;
  phone?: string;
  document?: string;
  company?: string;
  zip_code?: string;
  password?: string;
  confirmPassword?: string;
}

interface RegisterProps {
  onRegisterSuccess?: (email: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegisterSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    sobrenome: "",
    email: "",
    phone: "",
    document: "",
    company: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
    zip_code: "",
    country: "Brasil",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  // =================== HANDLERS =================== //
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "zip_code" && value.replace(/\D/g, "").length === 8) {
      fetchAddress(value);
    }
  };

  const fetchAddress = async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, "");
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();
      if (!data.erro) {
        setFormData((prev) => ({
          ...prev,
          street: data.logradouro || "",
          neighborhood: data.bairro || "",
          city: data.localidade || "",
          state: data.uf || "",
        }));
      }
    } catch (err) {
      console.error("Erro ao buscar endereço:", err);
    }
  };

  // =================== VALIDAÇÃO =================== //
  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.nome) newErrors.nome = "Campo obrigatório";
    if (!formData.sobrenome) newErrors.sobrenome = "Campo obrigatório";
    if (!formData.email) newErrors.email = "Campo obrigatório";
    if (!formData.phone) newErrors.phone = "Campo obrigatório";
    if (!formData.document) newErrors.document = "Campo obrigatório";
    if (!formData.zip_code) newErrors.zip_code = "Campo obrigatório";
    if (!formData.password) newErrors.password = "Informe uma senha";
    else if (formData.password.length < 6)
      newErrors.password = "A senha deve ter no mínimo 6 caracteres";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "As senhas não coincidem";
    return newErrors;
  };

  // =================== SUBMISSÃO =================== //
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length === 0) {
      setLoading(true);
      try {
        const response = await fetch(`${API_BASE}/clientes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            Name: formData.nome,
            last_name: formData.sobrenome,
            Email: formData.email,
            phone: formData.phone,
            document: formData.document,
            company_name: formData.company,
            street: formData.street,
            number: formData.number,
            complement: formData.complement,
            neighborhood: formData.neighborhood,
            city: formData.city,
            state: formData.state,
            zip_code: formData.zip_code,
            country: formData.country,
            password: formData.password,
            is_active: true,
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          setSnackbar({
            open: true,
            message: result.error || "Erro ao cadastrar cliente.",
            severity: "error",
          });
          return;
        }

        // ✅ Exibe status Tiny se disponível
        const tinyStatus =
          result?.tinyResponse?.retorno?.status || "Sem retorno do Tiny";
        const messageTiny =
          tinyStatus === "OK"
            ? "Cliente cadastrado e sincronizado com sucesso no Tiny ERP (Olist)."
            : `Cadastro realizado, mas houve um alerta: ${tinyStatus}`;

        setSnackbar({
          open: true,
          message: messageTiny,
          severity: "success",
        });

        if (onRegisterSuccess) onRegisterSuccess(formData.email);

        // Limpar formulário
        setFormData({
          nome: "",
          sobrenome: "",
          email: "",
          phone: "",
          document: "",
          company: "",
          street: "",
          number: "",
          complement: "",
          neighborhood: "",
          city: "",
          state: "",
          zip_code: "",
          country: "Brasil",
          password: "",
          confirmPassword: "",
        });
      } catch (err) {
        console.error(err);
        setSnackbar({
          open: true,
          message: "Erro ao enviar o formulário. Tente novamente.",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  // =================== RENDER =================== //
  return (
    <>
      <form className={styles.register} onSubmit={handleSubmit}>
        <div className={styles.containerContent}>
          <p className={styles.sectionTitle}>Informações Pessoais</p>
          <div className={styles.clientInfo}>
            <TextField
              required
              fullWidth
              label="Nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              error={!!errors.nome}
              helperText={errors.nome}
              variant="standard"
            />
            <TextField
              required
              fullWidth
              label="Sobrenome"
              name="sobrenome"
              value={formData.sobrenome}
              onChange={handleChange}
              error={!!errors.sobrenome}
              helperText={errors.sobrenome}
              variant="standard"
            />
          </div>

          <div className={styles.row}>
            <TextField
              required
              fullWidth
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              variant="standard"
            />
            <TextField
              required
              fullWidth
              label="Whatsapp"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              error={!!errors.phone}
              helperText={errors.phone}
              variant="standard"
            />
          </div>

          <p className={styles.sectionTitle}>Dados da empresa</p>
          <div className={styles.row}>
            <TextField
              required
              fullWidth
              label="CPF/CNPJ"
              name="document"
              value={formData.document}
              onChange={handleChange}
              error={!!errors.document}
              helperText={errors.document}
              variant="standard"
            />
            <TextField
              fullWidth
              label="Empresa"
              name="company"
              value={formData.company}
              onChange={handleChange}
              error={!!errors.company}
              helperText={errors.company}
              variant="standard"
            />
          </div>

          <p className={styles.sectionTitle}>Endereço</p>
          <div className={styles.zipCode}>
            <TextField
              required
              fullWidth
              label="CEP"
              name="zip_code"
              value={formData.zip_code}
              onChange={handleChange}
              error={!!errors.zip_code}
              helperText={errors.zip_code}
              variant="standard"
            />
            <TextField
              fullWidth
              label="Cidade"
              name="city"
              value={formData.city}
              onChange={handleChange}
              variant="standard"
            />
            <TextField
              fullWidth
              label="Estado"
              name="state"
              value={formData.state}
              onChange={handleChange}
              variant="standard"
            />
          </div>
          <div className={styles.street}>
            <TextField
              fullWidth
              label="Rua"
              name="street"
              value={formData.street}
              onChange={handleChange}
              variant="standard"
            />
            <TextField
              fullWidth
              label="Nº"
              name="number"
              value={formData.number}
              onChange={handleChange}
              variant="standard"
            />
          </div>
          <div className={styles.row}>
            <TextField
              fullWidth
              label="Bairro"
              name="neighborhood"
              value={formData.neighborhood}
              onChange={handleChange}
              variant="standard"
            />
            <TextField
              fullWidth
              label="País"
              name="country"
              value={formData.country}
              onChange={handleChange}
              variant="standard"
            />
          </div>
          <TextField
            fullWidth
            label="Complemento"
            name="complement"
            value={formData.complement}
            onChange={handleChange}
            variant="standard"
          />

          <p className={styles.sectionTitle}>Acesso</p>
          <div className={styles.row}>
            <TextField
              required
              fullWidth
              label="Senha"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              variant="standard"
            />
            <TextField
              required
              fullWidth
              label="Confirmar senha"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              variant="standard"
            />
          </div>
        </div>

        <Button
          type="submit"
          fullWidth
          variant="contained"
          color="primary"
          disabled={loading}
          className={styles.button}
        >
          {loading ? "Enviando..." : "Cadastrar"}
        </Button>
      </form>

      {/* Snackbar Feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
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

export default Register;
