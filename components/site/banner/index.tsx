import React from "react";
import styles from './styles.module.scss';
import Image from "next/image";
import Link from "next/link";

interface BannerProps {
    image: string;
    link: string;
}

const Banner = ({ image, link }: BannerProps) => {

    return (
        <Link href={link} className={styles.banner}>
            <Image
                src={image}
                alt=""
                width={1}
                height={1}
                sizes="100vw"
                className={styles.banner}
            />
        </Link>
    );
}

export default Banner;