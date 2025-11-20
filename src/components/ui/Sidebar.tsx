'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
    const pathname = usePathname();
    const [isEvidenceOpen, setIsEvidenceOpen] = useState(true);

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logoContainer}>
                <Link href="/" className={styles.logo}>
                    Shurokkhito<span className={styles.dot}>.</span>
                </Link>
            </div>

            <nav className={styles.nav}>
                <Link
                    href="/dashboard"
                    className={`${styles.navItem} ${pathname === '/dashboard' ? styles.active : ''}`}
                >
                    <span className={styles.icon}>📊</span>
                    Dashboard
                </Link>

                <div className={styles.menuGroup}>
                    <button
                        className={styles.menuHeader}
                        onClick={() => setIsEvidenceOpen(!isEvidenceOpen)}
                    >
                        <span className={styles.icon}>🗄️</span>
                        Secured Evidence
                        <span className={`${styles.arrow} ${isEvidenceOpen ? styles.open : ''}`}>▼</span>
                    </button>

                    {isEvidenceOpen && (
                        <div className={styles.subMenu}>
                            <Link
                                href="/dashboard/upload"
                                className={`${styles.navItem} ${styles.subItem} ${pathname === '/dashboard/upload' ? styles.active : ''}`}
                            >
                                <span className={styles.icon}>🔒</span>
                                Evidence Capture
                            </Link>
                            <Link
                                href="/dashboard/verify"
                                className={`${styles.navItem} ${styles.subItem} ${pathname === '/dashboard/verify' ? styles.active : ''}`}
                            >
                                <span className={styles.icon}>🛡️</span>
                                Show Evidence
                            </Link>
                        </div>
                    )}
                </div>

                <Link
                    href="/dashboard/rights"
                    className={`${styles.navItem} ${pathname === '/dashboard/rights' ? styles.active : ''}`}
                >
                    <span className={styles.icon}>⚖️</span>
                    Ask Constitution
                </Link>

                <Link
                    href="/dashboard/safety"
                    className={`${styles.navItem} ${pathname === '/dashboard/safety' ? styles.active : ''}`}
                >
                    <span className={styles.icon}>🚨</span>
                    Safety Tools
                </Link>
            </nav>

            <div className={styles.userProfile}>
                <div className={styles.avatar}>JD</div>
                <div className={styles.userInfo}>
                    <p className={styles.userName}>John Doe</p>
                    <p className={styles.userRole}>Journalist</p>
                </div>
            </div>
        </aside>
    );
}
