"use client";

import { Chip, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import styles from "./styles.module.scss";

interface ActiveFiltersProps {
  selectedCategories: string[];
  selectedColors: string[];
  setSelectedCategories: (categories: string[]) => void;
  setSelectedColors: (colors: string[]) => void;
}

export default function ActiveFilters({
  selectedCategories,
  selectedColors,
  setSelectedCategories,
  setSelectedColors,
}: ActiveFiltersProps) {
  
  // 🟦 Mapa de substituição dos textos das categorias
  const categoryNameMap: Record<string, string> = {
    SUCO: "Camiseta",
  };

  if (selectedCategories.length === 0 && selectedColors.length === 0) {
    return null;
  }

  return (
    <div className={styles.activeFilters}>
      <div className={styles.filters}>
        {selectedCategories.map((cat) => {
          const displayName = categoryNameMap[cat] || cat;

          return (
            <Chip
              key={cat}
              label={displayName}
              onDelete={() =>
                setSelectedCategories(selectedCategories.filter((c) => c !== cat))
              }
              deleteIcon={<CloseIcon />}
              color="primary"
              variant="outlined"
              className={styles.chip}
            />
          );
        })}

        {selectedColors.map((color) => (
          <Chip
            key={color}
            label={color}
            onDelete={() =>
              setSelectedColors(selectedColors.filter((c) => c !== color))
            }
            deleteIcon={<CloseIcon />}
            color="secondary"
            variant="outlined"
            className={styles.chip}
          />
        ))}
      </div>

      <div>
        <Button
          variant="text"
          color="error"
          size="small"
          className={styles.removeButton}
          onClick={() => {
            setSelectedCategories([]);
            setSelectedColors([]);
          }}
        >
          Limpar todos os filtros
        </Button>
      </div>
    </div>
  );
}
