import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Shurokkhito<span className={styles.dot}>.</span>
                </Link>

                <div className={styles.links}>
                    <Link href="/#features" className={styles.link}>Features</Link>
                    <Link href="/#about" className={styles.link}>About</Link>
                    <Link href="/dashboard" className="glass-button">
                        Launch App
                    </Link>
                </div>
            </div>
        </nav>
    );
}
