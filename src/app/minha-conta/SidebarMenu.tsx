"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./styles.module.scss";

const menuItems = [
  { name: "Dados Pessoais", href: "/minha-conta/dados-pessoais" },
  { name: "Endereço", href: "/minha-conta/endereco" },
  { name: "Pedidos", href: "/minha-conta/pedidos" },
  { name: "Orçamentos", href: "/minha-conta/orcamentos" },
  { name: "Sair", href: "/" },
];

export default function SidebarMenu() {
  const pathname = usePathname();

  return (
    <nav>
      <ul>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={isActive ? styles.active : ""}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}