"use client";
import React, { useState, useEffect } from 'react';
import styles from './styles.module.scss';
import { getSiteContent } from "../../../utils/siteContent";
import { SiteContent } from "../../../utils/types/site";
import { FooterIcon, FooterSubmenu, FooterMenu } from './types';
import Image from 'next/image';
import Link from 'next/link';

const Footer: React.FC = () => {
    const [siteContent, setSiteContent] = useState<SiteContent | null>(null);

    useEffect(() => {
        async function fetchContent() {
            try {
                const content = await getSiteContent();
                setSiteContent({
                    ...content,
                    footer_icons: content.footer_icons ?? [],
                    footer_menus: content.footer_menus ?? [],
                    contact_info: content.contact_info ?? { hours: "", whatsapp: "", phone: "", email: "" },
                    company_info: content.company_info ?? { copyright: "", address: "" },
                });
            } catch (error) {
                console.error("Erro ao carregar conteúdo do site:", error);
            }
        }
        fetchContent();
    }, []);

    if (!siteContent) return null;

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.menusContainer}>
                    <div className={styles.logoContainer}>
                        <Image src='/white-logo.png' alt='Brindear Brindes' width={160} height={34} />
                        <p className={styles.text}>{siteContent.footer_text ?? ""}</p>
                        <div className={styles.socialMedia}>
                            {siteContent.footer_icons?.map((icon: FooterIcon, index: number) => (
                                <Link key={index} href={icon.link}>
                                    <Image src={icon.icon_url} alt='social-media' width={30} height={30} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className={styles.menus}>
                        {siteContent.footer_menus?.map((menu: FooterMenu, index: number) => (
                            <div key={index} className={styles.menuContainer}>
                                <p className={styles.menuTitle}>{menu.title}</p>
                                <div className={styles.submenus}>
                                    {menu.submenus?.map((submenu: FooterSubmenu, i: number) => (
                                        <Link key={i} href={submenu.link} className={styles.menuLink}>
                                            {submenu.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.contact}>
                        <p className={styles.menuTitle}>Atendimento</p>
                        <div className={styles.content}>
                            <p className={styles.infoText}>{siteContent.contact_info?.hours ?? ""}</p>

                            <div className={styles.itemContainer}>
                                <p className={styles.itemTitle}>Converse pelo WhatsApp</p>
                                <p className={styles.infoText}>{siteContent.contact_info?.whatsapp ?? ""}</p>
                            </div>

                            <div className={styles.itemContainer}>
                                <p className={styles.itemTitle}>Compre por Telefone</p>
                                <p className={styles.infoText}>{siteContent.contact_info?.phone ?? ""}</p>
                            </div>

                            <div className={styles.itemContainer}>
                                <p className={styles.itemTitle}>Envie e-mail</p>
                                <p className={styles.infoText}>{siteContent.contact_info?.email ?? ""}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.companyInfo}>
                    <p className={styles.text}>{siteContent.company_info?.copyright ?? ""}</p>
                    <p className={styles.text}>{siteContent.company_info?.address ?? ""}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
