"use client";
import React, { useEffect, useState } from "react";
import { Skeleton } from "@mui/material";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import styles from "./styles.module.scss";

interface Cliente {
    id: string;
    Name: string;
    last_name?: string;
    Email: string;
    phone?: string;
    document?: string;
    company_name?: string;
}

const MyAccount = () => {
    const { client, loading } = useAuth();
    const [cliente, setCliente] = useState<Cliente | null>(null);
    const [loadingCliente, setLoadingCliente] = useState(true);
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

    const formatarData = (dataISO?: string): string => {
        if (!dataISO) return "—";
        const data = new Date(dataISO);
        return data.toLocaleDateString("pt-BR", {
            timeZone: "UTC",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });
    };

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
                </div>
            </div>
        );

    if (!cliente) return null;

    return (
        <div className={styles.myAccount}>
            <div className={styles.row}>
                <div className={styles.item}>
                    <p className={styles.title}>Nome</p>
                    <p className={styles.text}>
                        {cliente.Name} {cliente.last_name}
                    </p>
                </div>
                <div className={styles.item}>
                    <p className={styles.title}>E-mail</p>
                    <p className={styles.text}>{cliente.Email}</p>
                </div>
            </div>

            <div className={styles.row}>
                <div className={styles.item}>
                    <p className={styles.title}>Documento</p>
                    <p className={styles.text}>{cliente.document || "—"}</p>
                </div>
                <div className={styles.item}>
                    <p className={styles.title}>Empresa</p>
                    <p className={styles.text}>{cliente.company_name || "Não informado"}</p>
                </div>
            </div>

            <div className={styles.row}>
                <div className={styles.item}>
                    <p className={styles.title}>Telefone</p>
                    <p className={styles.text}>{cliente.phone || "—"}</p>
                </div>
            </div>
        </div>
    );
};

export default MyAccount;