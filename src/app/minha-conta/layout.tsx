"use client";

import React, { useState } from "react";
import styles from "./styles.module.scss";
import SidebarMenu from "./SidebarMenu";

import { Drawer, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function MyAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.mobileHeader}>
        <IconButton onClick={() => setOpen(true)}>
          <MenuIcon />
        </IconButton>
      </div>

      <aside className={styles.sidebarDesktop}>
        <SidebarMenu />
      </aside>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <div className={styles.drawerContent}>
          <SidebarMenu />
        </div>
      </Drawer>

      <main className={styles.content}>{children}</main>
    </div>
  );
}