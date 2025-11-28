import React from 'react';
import styles from './styles.module.scss';
import {
    Skeleton,
} from "@mui/material";

interface LoadingProps {
    isMobile: boolean;
    loadingCards: number;
}

const Loading = ({ isMobile, loadingCards }: LoadingProps) => {

    return (
        <div className={styles.plp}>
            <div className={styles.container}>
                <div className={styles.filterContainer}>
                    {!isMobile && (
                        <div className={styles.filterDesktop}>
                            <Skeleton variant="rectangular" width={300} height={80} animation="wave" />
                            <Skeleton variant="rectangular" width={300} height={300} animation="wave" />
                            <Skeleton variant="rectangular" width={300} height={60} animation="wave" />
                        </div>
                    )}
                </div>

                <div style={{ flex: 1 }}>
                    <div className={styles.headerRow}>
                        <Skeleton variant="rectangular" width={300} height={40} animation="wave" />
                    </div>

                    {isMobile && (
                        <div className={styles.filterMobile}>
                            <Skeleton variant="rectangular" width="100%" height={40} animation="wave" />
                            <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
                        </div>
                    )}

                    <div className={styles.orderByRow}>
                        <Skeleton variant="rectangular" width={50} height={15} animation="wave" />
                        <Skeleton variant="rectangular" width={100} height={40} animation="wave" />
                    </div>
                    {Array.from({ length: 8 }).map((_, idx) => (
                        <div key={idx} className={styles.carouselLoading} style={{ marginTop: '15px' }}>
                            {Array.from({ length: loadingCards }).map((_, i) => (
                                <div key={i} className={styles.loadingCard}>
                                    <Skeleton variant="rectangular" width={300} height={300} animation="wave" />
                                    <Skeleton variant="rounded" width={300} height={15} animation="wave" />
                                    <Skeleton variant="rounded" width={100} height={15} animation="wave" />
                                    <Skeleton variant="rounded" width={150} height={15} animation="wave" />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Loading;