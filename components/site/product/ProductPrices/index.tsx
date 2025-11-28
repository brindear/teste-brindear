"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from './styles.module.scss';

interface PriceStep {
  price: number;
  minQt: number;
}

interface Props {
  priceSteps: PriceStep[];
  quantity: number;
  setQuantity: (qty: number) => void;
  formatPrice: (value: number) => string;
}

export function ProductPrices({ priceSteps, quantity, setQuantity, formatPrice }: Props) {

  const formatQuantity = (value?: number) => {
    if (value === undefined || value === null) return "0";
    return new Intl.NumberFormat("pt-BR").format(value);
  };

  // Seleciona apenas se a quantidade for exatamente igual
  const selectedPriceIndex = priceSteps.findIndex(step => step.minQt === quantity);

  return (
    <Accordion defaultExpanded className={styles.accordion}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography component="span" className={styles.accordionTitle}>
          Selecione uma de nossas melhores ofertas:
        </Typography>
      </AccordionSummary>
      <AccordionDetails className={styles.details}>
        {priceSteps.map((step, index) => (
          <button
            key={index}
            onClick={() => setQuantity(step.minQt)}
            className={selectedPriceIndex === index ? styles.selectedPrice : styles.price}
          >
            <span className={styles.quantity}>
              {formatQuantity(step.minQt)} {step.minQt === 1 ? 'unidade' : 'unidades'}
            </span>
            <span className={styles.unityPrice}>
              R$ {formatPrice(step.price)} valor unitário
            </span>
          </button>
        ))}
      </AccordionDetails>
    </Accordion>
  );
}