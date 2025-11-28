"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./styles.module.scss";
import { useAuth } from "@/app/context/AuthContext"; // 👈 importa o contexto

const menuItems = [
  { name: "Dados Pessoais", href: "/minha-conta" },
  { name: "Endereço", href: "/minha-conta/endereco" },
  { name: "Pedidos", href: "/minha-conta/pedidos" },
  { name: "Orçamentos", href: "/minha-conta/orcamentos" },
  { name: "Sair", href: "/" }, // o link será tratado manualmente
];

export default function SidebarMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth(); // 👈 pega a função de logout do contexto

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    logout(); // limpa contexto + localStorage
    router.push("/"); // redireciona para home
  };

  return (
    <nav className={styles.sidebar}>
      <ul>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          // 🔹 botão especial para "Sair"
          if (item.name === "Sair") {
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLogout}
                  className={`${styles.logoutButton} ${isActive ? styles.active : ""}`}
                >
                  {item.name}
                </a>
              </li>
            );
          }

          // 🔹 links normais
          return (
            <li key={item.href}>
              <Link href={item.href} className={isActive ? styles.active : ""}>
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}