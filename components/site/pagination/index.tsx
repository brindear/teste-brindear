"use client";

import { Pagination } from "@mui/material";
import styles from './styles.module.scss'

interface CustomPaginationProps {
  totalPages: number;
  currentPage: number;
  slug?: string;
}

export default function CustomPagination({
  totalPages,
  currentPage,
  slug,
}: CustomPaginationProps) {
  return (
    <div className={styles.pagination}>
      <Pagination
        count={totalPages}
        page={currentPage}
        shape="rounded"
        onChange={(_, value) => {
          const params = new URLSearchParams(window.location.search);
          params.set("page", value.toString());
          window.history.pushState(null, "", `/${slug}?${params.toString()}`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}