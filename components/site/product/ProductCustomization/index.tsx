"use client";

import { useEffect, useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./styles.module.scss";
import { Customization } from "../../../../utils/products";

interface ProductCustomizationProps {
  customizations?: Customization[];
  defaultType?: string | null;
  onChange?: (customization: Customization | null) => void;
}

export function ProductCustomization({
  customizations = [],
  defaultType,
  onChange,
}: ProductCustomizationProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [noCustomization, setNoCustomization] = useState<boolean>(true);
  const [initialized, setInitialized] = useState<boolean>(false);

  const typesMap: Record<string, Customization[]> = {};
  customizations.forEach((c) => {
    if (!typesMap[c.CustomizationTypeName]) typesMap[c.CustomizationTypeName] = [];
    typesMap[c.CustomizationTypeName].push(c);
  });

  const types = Object.keys(typesMap);

  // const locations = selectedType
  //   ? Array.from(new Set(typesMap[selectedType].map((c) => c.Location).filter(Boolean)))
  //   : [];

  // const areas =
  //   selectedType && selectedLocation
  //     ? Array.from(
  //         new Set(
  //           typesMap[selectedType]
  //             .filter((c) => c.Location === selectedLocation)
  //             .map((c) => c.LocationMaxPrintingAreaMM)
  //             .filter(Boolean)
  //         )
  //       )
  //     : [];

  useEffect(() => {
    if (initialized || !customizations.length) return;

    if (!defaultType) {
      setNoCustomization(true);
      onChange?.(null);
    } else {
      const normalizedDefault = defaultType?.trim().toLowerCase() || null;
      const typeToSelect =
        normalizedDefault && types.find((t) => t.trim().toLowerCase() === normalizedDefault)
          ? types.find((t) => t.trim().toLowerCase() === normalizedDefault)!
          : types[0] || null;

      if (typeToSelect) {
        setNoCustomization(false);
        setSelectedType(typeToSelect);

        const firstLocation =
          Array.from(new Set(typesMap[typeToSelect].map((c) => c.Location).filter(Boolean)))[0] ||
          null;
        setSelectedLocation(firstLocation);

        const firstAreaRaw =
          Array.from(
            new Set(
              typesMap[typeToSelect]
                .filter((c) => c.Location === firstLocation)
                .map((c) => c.LocationMaxPrintingAreaMM)
                .filter(Boolean)
            )
          )[0] || null;

        const firstArea = firstAreaRaw !== null ? String(firstAreaRaw) : null;
        setSelectedArea(firstArea);
      }
    }

    setInitialized(true);
  }, [customizations, defaultType, types, typesMap, initialized, onChange]);

  useEffect(() => {
    if (noCustomization) {
      onChange?.(null);
      return;
    }

    if (selectedType && selectedLocation && selectedArea) {
      const selected = customizations.find(
        (c) =>
          c.CustomizationTypeName === selectedType &&
          c.Location === selectedLocation &&
          c.LocationMaxPrintingAreaMM === selectedArea
      );
      onChange?.(selected || null);
    }
  }, [noCustomization, selectedType, selectedLocation, selectedArea, customizations, onChange]);

  if (!customizations.length) return null;

  return (
    <Accordion className={styles.accordion}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography component="span" className={styles.accordionTitle}>
          Escolha a personalização:
        </Typography>
      </AccordionSummary>
      <AccordionDetails className={styles.details}>
        <p className={styles.title}>Customização:</p>
        <div className={styles.typesContainer}>
          <button
            onClick={() => {
              setNoCustomization(true);
              setSelectedType(null);
              setSelectedLocation(null);
              setSelectedArea(null);
            }}
            className={noCustomization ? styles.selectedColor : styles.color}
          >
            Sem customização
          </button>

          {types.map((type) => (
            <button
              key={type}
              onClick={() => {
                setNoCustomization(false);
                setSelectedType(type);

                const firstLocation =
                  Array.from(new Set(typesMap[type].map((c) => c.Location).filter(Boolean)))[0] ||
                  null;
                setSelectedLocation(firstLocation);

                const firstAreaRaw =
                  Array.from(
                    new Set(
                      typesMap[type]
                        .filter((c) => c.Location === firstLocation)
                        .map((c) => c.LocationMaxPrintingAreaMM)
                        .filter(Boolean)
                    )
                  )[0] || null;

                const firstArea = firstAreaRaw !== null ? String(firstAreaRaw) : null;
                setSelectedArea(firstArea);
              }}
              className={!noCustomization && selectedType === type ? styles.selectedColor : styles.color}
            >
              {type}
            </button>
          ))}
        </div>

        {/* {!noCustomization && selectedType && (
          <>
            <p className={styles.title}>Localização da customização:</p>
            <div className={styles.locationsContainer}>
              {locations.map((loc) => (
                <button
                  key={loc}
                  onClick={() => {
                    setSelectedLocation(loc);
                    const firstArea =
                      Array.from(
                        new Set(
                          typesMap[selectedType]
                            .filter((c) => c.Location === loc)
                            .map((c) => c.LocationMaxPrintingAreaMM)
                            .filter(Boolean)
                        )
                      )[0] || null;
                    setSelectedArea(firstArea);
                  }}
                  className={selectedLocation === loc ? styles.selectedColor : styles.color}
                >
                  {loc}
                </button>
              ))}
            </div>

            <p className={styles.title}>Tamanho:</p>
            {areas.length > 0 && (
              <div className={styles.areasContainer}>
                {areas.map((area) => (
                  <button
                    key={area}
                    onClick={() => setSelectedArea(area)}
                    className={selectedArea === area ? styles.selectedColor : styles.color}
                  >
                    {area}
                  </button>
                ))}
              </div>
            )}
          </>
        )} */}
      </AccordionDetails>
    </Accordion>
  );
}