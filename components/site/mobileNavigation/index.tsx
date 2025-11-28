"use client";
import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import styles from './styles.module.scss';
import {
    BottomNavigation,
    BottomNavigationAction,
    Paper,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Divider,
    CircularProgress,
    ListItemButton,
    IconButton
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

import { getSiteContent } from "../../../utils/siteContent";
import { SiteContent } from "../../../utils/types/site";
import MiniCart from "../miniCart";

interface MenuNavigationProps {
    name: string;
    slug: string;
}

export default function MobileNavigation() {
    const pathname = usePathname();
    const router = useRouter();
    const [value, setValue] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [menus, setMenus] = useState<MenuNavigationProps[]>([]);
    const [loading, setLoading] = useState(true);

    // Busca
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const content: SiteContent = await getSiteContent();
                setMenus(content.menus || []);
            } catch (error) {
                console.error("Erro ao carregar menus:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    useEffect(() => {
        if (pathname === "/") setValue(0);
        else if (pathname.startsWith("/minha-conta")) setValue(1);
        else setValue(-1);
    }, [pathname]);

    // Fecha a busca ao clicar fora
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setSearchOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            router.push(`/busca?query=${encodeURIComponent(searchTerm.trim())}`);
            setSearchOpen(false);
            setDrawerOpen(false);
            setSearchTerm("");
        }
    };

    return (
        <>
            <Paper
                sx={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    display: { xs: "block", md: "none" },
                    zIndex: 1000,
                }}
                elevation={3}
                className={styles.menuNavbar}
            >
                <BottomNavigation showLabels value={value}>
                    {/* Menu Drawer */}
                    <BottomNavigationAction
                        onClick={() => setDrawerOpen(true)}
                        icon={<MenuIcon sx={{ color: "#808080" }} />}
                    />

                    {/* Home */}
                    <BottomNavigationAction
                        icon={<HomeIcon />}
                        component={Link}
                        href="/"
                        value={0}
                        className={value === 0 ? styles.active : styles.navIcon}
                    />

                    {/* Minha Conta */}
                    <BottomNavigationAction
                        icon={<PersonOutlineOutlinedIcon />}
                        component={Link}
                        href="/minha-conta"
                        value={1}
                        className={value === 1 ? styles.active : styles.navIcon}
                    />

                    {/* Carrinho */}
                    <BottomNavigationAction
                        onClick={() => setCartOpen(true)}
                        icon={<ShoppingCartOutlinedIcon sx={{ color: "#808080" }} />}
                    />
                </BottomNavigation>
            </Paper>

            {/* Drawer de menu */}
            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            >
                <div
                    style={{
                        width: '80vw',
                        display: "flex",
                        flexDirection: "column",
                        padding: "16px",
                    }}
                    ref={searchRef}
                >
                    {loading ? (
                        <CircularProgress />
                    ) : (
                        <>
                            {/* Search */}
                            {searchOpen ? (
                                <form
                                    onSubmit={handleSearch}
                                    style={{ display: 'flex', marginBottom: '1rem' }}
                                >
                                    <input
                                        type="text"
                                        placeholder="Buscar produtos..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        autoFocus
                                        className={styles.drawerSearchInput}
                                    />
                                    <IconButton type="submit">
                                        <SearchIcon />
                                    </IconButton>
                                    <IconButton onClick={() => setSearchOpen(false)}>
                                        <CloseIcon />
                                    </IconButton>
                                </form>
                            ) : (
                                <List>
                                    {menus.map((menu, index) => (
                                        <ListItem
                                            key={index}
                                            component={Link}
                                            href={menu.slug}
                                            onClick={() => setDrawerOpen(false)}
                                            className={styles.link}
                                        >
                                            <ListItemText primary={menu.name} />
                                        </ListItem>
                                    ))}
                                </List>
                            )}

                            <Divider />

                            <ListItemButton
                                onClick={() => setSearchOpen(true)}
                                className={styles.search}
                            >
                                <SearchIcon sx={{ marginRight: 1 }} />
                                <ListItemText primary="Buscar" />
                            </ListItemButton>
                        </>
                    )}
                </div>
            </Drawer>

            {/* MiniCart */}
            <MiniCart cartOpen={cartOpen} setCartOpen={setCartOpen} />
        </>
    );
}
