"use client"
import React from 'react';
import styles from './styles.module.scss';

import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';

const Header = () => {

    return (
        <div className={styles.header}>
            <img src="https://gqfnsxnoorulrrmnokld.supabase.co/storage/v…-images/logo/1756438207081_brindear-logo-2560.png" />
            <div className={styles.menus}>
                <a href='/'>Todos os produtos</a>
                <a href='/'>Todos os produtos</a>
                <a href='/'>Todos os produtos</a>
            </div>
            <div className={styles.actions}>
                <SearchOutlinedIcon />
                <PersonOutlineOutlinedIcon />
                <LocalMallOutlinedIcon />
            </div>
        </div>
    );
}

export default Header;