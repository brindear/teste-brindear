import React from 'react';
import styles from '../../../../src/app/produto/[slug]/styles.module.scss';
import { Skeleton } from "@mui/material";

const Loading = () => {

    return (
        <>
            <div className={styles.galleryContainer}>
                <div className={styles.gallery}>
                    <Skeleton variant="rectangular" width="100%" height={700} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={100} style={{ marginTop: '30px' }} animation="wave" />
                </div>

                <div className={styles.productInfo}>
                    <Skeleton variant="rectangular" width="100%" height={30} style={{ maxWidth: '600px' }} animation="wave" />

                    <Skeleton variant="rectangular" width={100} height={30} style={{ marginTop: '50px' }} animation="wave" />
                    <Skeleton variant="rectangular" width={200} height={30} animation="wave" />

                    <Skeleton variant="rectangular" width="100%" height={48} style={{ maxWidth: '600px' }} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={48} style={{ maxWidth: '600px' }} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={48} style={{ maxWidth: '600px' }} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={48} style={{ maxWidth: '600px' }} animation="wave" />

                    <div className={styles.actions}>
                        <Skeleton variant="rectangular" width="100%" height={35} style={{ maxWidth: '600px' }} animation="wave" />
                    </div>
                </div>
            </div>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', maxWidth: '1600px', padding: '60px 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '15px', marginBottom: '50px' }}>
                    <Skeleton variant="rectangular" width={50} height={30} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '15px' }}>
                    <Skeleton variant="rectangular" width={60} height={30} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
                    <Skeleton variant="rectangular" width="100%" height={30} animation="wave" />
                </div>
            </div>
        </>
    );
}

export default Loading;