"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "./styles.module.scss";
import { SiteContent } from "../../../utils/types/site";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getSiteContent } from "../../../utils/siteContent";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { Skeleton } from "@mui/material";
import MiniCart from "../miniCart";
import LoginModal from "../login";
import { useAuth } from "@/app/context/AuthContext";

interface Submenu {
  name: string;
  link: string;
}

interface Menu {
  name: string;
  slug: string;
  submenus?: Submenu[];
}

export default function Header() {
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loadingSite, setLoadingSite] = useState(true);
  const [cartCount, setCartCount] = useState<number>(0);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { client } = useAuth();

  const fetchCartCountFromLocalStorage = () => {
    try {
      const orderForm = JSON.parse(localStorage.getItem("orderForm") || "[]");
      const count = Array.isArray(orderForm) ? orderForm.length : 0;
      setCartCount(count);
      localStorage.setItem("cartCount", String(count));
    } catch {
      setCartCount(0);
      localStorage.removeItem("orderForm");
    }
  };

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        const content = (await getSiteContent()) as SiteContent;
        if (!mounted) return;
        setSiteContent(content);
        setMenus(content.menus || []);
      } finally {
        if (mounted) setLoadingSite(false);
      }
    }

    init();
    fetchCartCountFromLocalStorage();

    const onCartUpdated = (e: Event) => {
      const ce = e as CustomEvent<{ count?: number }>;
      if (ce?.detail && typeof ce.detail.count === "number") {
        setCartCount(ce.detail.count);
        localStorage.setItem("cartCount", String(ce.detail.count));
      } else {
        fetchCartCountFromLocalStorage();
      }
    };

    window.addEventListener("cartUpdated", onCartUpdated);
    return () => {
      mounted = false;
      window.removeEventListener("cartUpdated", onCartUpdated);
    };
  }, []);

  useEffect(() => {
    if (cartOpen) fetchCartCountFromLocalStorage();
  }, [cartOpen]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/busca?query=${encodeURIComponent(searchTerm.trim())}`);
      setSearchOpen(false);
      setMenuOpen(false);
      setOpenAccordion(null);
    }
  };

  const handleMyAccountClick = () => {
    try {
      const savedClient = JSON.parse(localStorage.getItem("client_data") || "null");
      if (client || savedClient) {
        router.push("/minha-conta");
        return;
      }
      setLoginOpen(true);
    } catch {
      setLoginOpen(true);
    }
  };

  if (loadingSite)
    return (
      <header className={styles.header}>
        <div className={styles.leftSide}>
          <Skeleton variant="rounded" width={160} height={40} animation="wave" />
          <nav className={`${styles.menus} ${menuOpen ? styles.open : ""}`}>
            <Skeleton variant="rounded" width={200} height={30} animation="wave" />
            <Skeleton variant="rounded" width={200} height={30} animation="wave" />
            <Skeleton variant="rounded" width={200} height={30} animation="wave" />
          </nav>
        </div>
        <div className={styles.actions} ref={searchRef}>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="circular" width={40} height={40} />
        </div>
      </header>
    );

  return (
    <header className={styles.header}>
      <button
        className={styles.menuToggle}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menu"
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div className={styles.leftSide}>
        {siteContent?.logo_url && (
          <Link href="/">
            <Image
              src={siteContent.logo_url}
              alt="Logo"
              className={styles.logo}
              width={160}
              height={100}
            />
          </Link>
        )}

        <nav className={`${styles.menus} ${menuOpen ? styles.open : ""}`}>
          
          {menuOpen && (
            <form onSubmit={handleSearch} className={styles.mobileSearch}>
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              <button type="submit">
                <SearchIcon />
              </button>
            </form>
          )}

          {menus.map((menu, index) => (
            <div
              key={index}
              className={styles.menuItem}
              onClick={() =>
                window.innerWidth <= 768
                  ? setOpenAccordion(openAccordion === index ? null : index)
                  : null
              }
            >
              {window.innerWidth > 768 || !menu.submenus?.length ? (
                <Link
                  href={menu.slug}
                  onClick={() => {
                    if (window.innerWidth <= 768) {
                      setMenuOpen(false);
                      setOpenAccordion(null);
                    }
                  }}
                >
                  {menu.name}
                </Link>
              ) : (
                <span className={styles.mobileMenuParent}>{menu.name}</span>
              )}

              {menu.submenus && menu.submenus.length > 0 && (
                <>
                  <div className={styles.dropdown}>
                    {menu.submenus.map((sub, i) => (
                      <Link href={sub.link} key={i} className={styles.dropdownItem}>
                        {sub.name}
                      </Link>
                    ))}
                  </div>

                  <div
                    className={`${styles.mobileDropdown} ${
                      openAccordion === index ? styles.show : ""
                    }`}
                  >
                    {menu.submenus.map((sub, i) => (
                      <Link
                        href={sub.link}
                        key={i}
                        className={styles.mobileDropdownItem}
                        onClick={() => {
                          if (window.innerWidth <= 768) {
                            setMenuOpen(false);
                            setOpenAccordion(null);
                          }
                        }}
                      >
                        {sub.name}
                      </Link>
                    ))}

                    <Link
                      href={menu.slug}
                      className={styles.mobileDropdownItem}
                      onClick={() => {
                        if (window.innerWidth <= 768) {
                          setMenuOpen(false);
                          setOpenAccordion(null);
                        }
                      }}
                    >
                      Ver tudo
                    </Link>
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className={styles.actions} ref={searchRef}>
        <button
          className={styles.actionLink}
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Buscar produtos"
        >
          <SearchIcon className={styles.desktopOnly} />
        </button>

        {searchOpen && (
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          </form>
        )}

        <button
          className={styles.actionLink}
          onClick={handleMyAccountClick}
          aria-label="Minha conta"
          type="button"
        >
          <div className={styles.userInfo}>
            <PersonOutlineOutlinedIcon className={styles.desktopOnly} />
          </div>
        </button>

        <button
          className={styles.actionLink}
          onClick={() => setCartOpen(true)}
          style={{ position: "relative" }}
          aria-label="Abrir carrinho"
        >
          <ShoppingCartOutlinedIcon />
          {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
        </button>
      </div>

      <MiniCart cartOpen={cartOpen} setCartOpen={setCartOpen} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </header>
  );
}
