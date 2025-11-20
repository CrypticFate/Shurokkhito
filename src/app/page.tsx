import Navbar from '@/components/ui/Navbar';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={`container ${styles.heroContent}`}>
          <h1 className={styles.title}>
            Protecting Truth with <br />
            <span className="gradient-text">Immutable Evidence</span>
          </h1>
          <p className={styles.subtitle}>
            Shurokkha empowers civic actors with secure, blockchain-verified documentation tools.
            Capture, encrypt, and prove rights violations with legal defensibility.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/dashboard" className="primary-button">
              Start Documenting
            </Link>
            <Link href="#how-it-works" className="glass-button">
              How it Works
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Core Technologies</h2>
          <div className={styles.grid}>
            <div className="glass-panel">
              <div className={styles.cardContent}>
                <div className={styles.icon}>🔒</div>
                <h3>Secure Capture</h3>
                <p>Instant client-side encryption and hashing ensures your evidence is tamper-proof from the moment of capture.</p>
              </div>
            </div>
            <div className="glass-panel">
              <div className={styles.cardContent}>
                <div className={styles.icon}>⛓️</div>
                <h3>Trust Anchor</h3>
                <p>Blockchain integration provides an immutable timestamp and integrity proof for every file you upload.</p>
              </div>
            </div>
            <div className="glass-panel">
              <div className={styles.cardContent}>
                <div className={styles.icon}>⚖️</div>
                <h3>Rights Clarification</h3>
                <p>AI-powered mapping connects your evidence directly to relevant articles of the Bangladesh Constitution.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className="container">
          <div className={styles.aboutContent}>
            <h2 className={styles.sectionTitle}>About Shurokkhito</h2>
            <p className={styles.aboutText}>
              In an era of digital misinformation and coordinated harassment, civic actors need more than just protection—they need <strong>proof</strong>.
            </p>
            <p className={styles.aboutText}>
              Shurokkhito ("Protection" in Bengali) is a decentralized evidence locker designed for journalists, activists, and human rights defenders. We combine <strong>blockchain immutability</strong> with <strong>AI forensics</strong> to create a verifiable chain of custody for digital evidence.
            </p>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>SHA-256</span>
                <span className={styles.statLabel}>Military-Grade Encryption</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>100%</span>
                <span className={styles.statLabel}>Immutable Ledger</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>24/7</span>
                <span className={styles.statLabel}>AI Threat Monitoring</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
