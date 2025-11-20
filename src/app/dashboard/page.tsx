import styles from './page.module.css';

export default function Dashboard() {
    return (
        <div className={styles.dashboard}>
            <header className={styles.header}>
                <h1 className={styles.title}>Dashboard Overview</h1>
                <p className={styles.subtitle}>Welcome back, secure your evidence today.</p>
            </header>

            <div className={styles.statsGrid}>
                <div className="glass-panel">
                    <div className={styles.statCard}>
                        <h3>Total Uploads</h3>
                        <p className={styles.statValue}>12</p>
                        <span className={styles.statLabel}>Secured Evidence</span>
                    </div>
                </div>
                <div className="glass-panel">
                    <div className={styles.statCard}>
                        <h3>Verified</h3>
                        <p className={styles.statValue}>100%</p>
                        <span className={styles.statLabel}>Blockchain Anchored</span>
                    </div>
                </div>
                <div className="glass-panel">
                    <div className={styles.statCard}>
                        <h3>Pending Review</h3>
                        <p className={styles.statValue}>0</p>
                        <span className={styles.statLabel}>All Clear</span>
                    </div>
                </div>
            </div>

            <div className={styles.recentActivity}>
                <h2 className={styles.sectionTitle}>Recent Activity</h2>
                <div className={`glass-panel ${styles.activityList}`}>
                    <div className={styles.activityItem}>
                        <div className={styles.activityIcon}>🔒</div>
                        <div className={styles.activityInfo}>
                            <h4>Evidence Uploaded</h4>
                            <p>Video_20231119.mp4 was secured and hashed.</p>
                        </div>
                        <span className={styles.time}>2 mins ago</span>
                    </div>
                    {/* More items can be added here */}
                </div>
            </div>
        </div>
    );
}
