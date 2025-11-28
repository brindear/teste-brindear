"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TextField from "@mui/material/TextField";
import styles from "./styles.module.scss";

interface ObservationsProps {
  value: string;
  onChange: (value: string) => void;
}

export function Observations({ value, onChange }: ObservationsProps) {
  return (
    <Accordion className={styles.accordion}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography component="span" className={styles.accordionTitle}>
          Observações:
        </Typography>
      </AccordionSummary>
      <AccordionDetails className={styles.details}>
        <TextField
          value={value}
          onChange={(e) => onChange(e.target.value)}
          label="Adicione observações sobre o produto"
          multiline
          rows={4}
          fullWidth
          variant="outlined"
        />
      </AccordionDetails>
    </Accordion>
  );
}