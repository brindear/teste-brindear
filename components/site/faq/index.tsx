'use client'
import React, { useState } from "react";
import styles from './styles.module.scss';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function FAQ() {

    const [expanded, setExpanded] = useState<number | false>(false);

    const handleChange = (panel: number) => {
        setExpanded(expanded === panel ? false : panel);
    };

    return (
        <div className={styles.faq}>
            <div className={styles.container}>

                <Accordion
                    expanded={expanded === 1}
                    onChange={() => handleChange(1)}
                    className={styles.accordion}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={styles.question}>Lorem ipsum dolor sit amet?</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className={styles.answer}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                            Vestibulum id ligula porta felis euismod semper.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    expanded={expanded === 2}
                    onChange={() => handleChange(2)}
                    className={styles.accordion}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={styles.question}>Lorem ipsum dolor sit amet?</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className={styles.answer}>
                            Cras mattis consectetur purus sit amet fermentum. Aenean 
                            lacinia bibendum nulla sed consectetur.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    expanded={expanded === 3}
                    onChange={() => handleChange(3)}
                    className={styles.accordion}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={styles.question}>Lorem ipsum dolor sit amet?</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className={styles.answer}>
                            Nullam id dolor id nibh ultricies vehicula ut id elit. Etiam 
                            porta sem malesuada magna mollis euismod.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    expanded={expanded === 4}
                    onChange={() => handleChange(4)}
                    className={styles.accordion}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={styles.question}>Lorem ipsum dolor sit amet?</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className={styles.answer}>
                            Sed posuere consectetur est at lobortis. Vestibulum id ligula 
                            porta felis euismod semper.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    expanded={expanded === 5}
                    onChange={() => handleChange(5)}
                    className={styles.accordion}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={styles.question}>Lorem ipsum dolor sit amet?</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className={styles.answer}>
                            Sed posuere consectetur est at lobortis. Vestibulum id ligula 
                            porta felis euismod semper.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Accordion
                    expanded={expanded === 6}
                    onChange={() => handleChange(6)}
                    className={styles.accordion}
                >
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={styles.question}>Lorem ipsum dolor sit amet?</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography className={styles.answer}>
                            Sed posuere consectetur est at lobortis. Vestibulum id ligula 
                            porta felis euismod semper.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            </div>
        </div>
    );
}
