"use client";

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Skeleton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./styles.module.scss";

interface FiltersSidebarProps {
  categories: string[];
  availableColors: string[];
  selectedCategories: string[];
  selectedColors: string[];
  setSelectedCategories: (categories: string[]) => void;
  setSelectedColors: (colors: string[]) => void;
  loading: boolean;
}

export default function FiltersSidebar({
  categories,
  availableColors,
  selectedCategories,
  selectedColors,
  setSelectedCategories,
  setSelectedColors,
  loading,
}: FiltersSidebarProps) {

  // 🟦 Mapa de substituição de textos
  const categoryNameMap: Record<string, string> = {
    SUCO: "Camiseta",
  };

  return (
    <div className={styles.filters} style={{ minWidth: "220px" }}>
      <Accordion defaultExpanded className={styles.accordion}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography className={styles.filterTitle}>Categoria</Typography>
        </AccordionSummary>

        <AccordionDetails className={styles.filterContent}>
          <FormGroup>
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} variant="text" width="80%" height={32} />
                ))
              : categories.map((c) => {
                  const displayName = categoryNameMap[c] || c;

                  return (
                    <FormControlLabel
                      key={c}
                      className={styles.formControl}
                      control={
                        <Checkbox
                          checked={selectedCategories.includes(c)}
                          className={styles.checkbox}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedCategories([...selectedCategories, c]);
                            } else {
                              setSelectedCategories(
                                selectedCategories.filter((cat) => cat !== c)
                              );
                            }
                          }}
                        />
                      }
                      label={displayName}
                    />
                  );
                })}
          </FormGroup>
        </AccordionDetails>
      </Accordion>

      {/* Cores */}
      <Accordion className={styles.accordion}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography className={styles.filterTitle}>Cores</Typography>
        </AccordionSummary>

        <AccordionDetails className={styles.filterContent}>
          <FormGroup>
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} variant="text" width="80%" height={32} />
                ))
              : availableColors.map((c) => (
                  <FormControlLabel
                    key={c}
                    control={
                      <Checkbox
                        checked={selectedColors.includes(c)}
                        className={styles.checkbox}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedColors([...selectedColors, c]);
                          } else {
                            setSelectedColors(
                              selectedColors.filter((col) => col !== c)
                            );
                          }
                        }}
                      />
                    }
                    label={c}
                  />
                ))}
          </FormGroup>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
