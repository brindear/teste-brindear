"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from './styles.module.scss'

interface Props {
  colors: string[];
  selectedColor: string | null;
  setSelectedColor: (color: string) => void;
  setSelectedPriceIndex: (index: number) => void;
}

export function ProductColors({ colors, selectedColor, setSelectedColor, setSelectedPriceIndex }: Props) {
  return (
    <Accordion className={styles.accordion}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography component="span" className={styles.accordionTitle}>Escolha a cor do produto:</Typography>
      </AccordionSummary>
      <AccordionDetails className={styles.details}>
        {colors.map((color, index) => {
          const trimmed = color.trim();
          return (
            <button
              key={index}
              onClick={() => {
                setSelectedColor(trimmed);
                setSelectedPriceIndex(1);
              }}
              className={selectedColor === trimmed ? styles.selectedColor : styles.color}
            >
              {trimmed}
            </button>
          );
        })}
      </AccordionDetails>
    </Accordion>
  );
}