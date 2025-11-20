'use client';
import { useState } from 'react';
import styles from './page.module.css';

const audioGuides = [
    { id: 1, title: "Digital Safety Basics", lang: "Sylheti", duration: "3:45", url: "#" },
    { id: 2, title: "Reporting Harassment", lang: "Chittagonian", duration: "4:20", url: "#" },
    { id: 3, title: "Securing Your Device", lang: "Bangla", duration: "5:10", url: "#" },
];

export default function SafetyPage() {
    const [activeAlert, setActiveAlert] = useState(true);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Safety & Inclusion</h1>
                <p className={styles.subtitle}>Tools for your protection and accessible resources for everyone.</p>
            </header>

            <div className={styles.grid}>
                {/* Harassment Alert Section */}
                <div className={styles.alertSection}>
                    <h2 className={styles.sectionTitle}>Active Monitoring</h2>

                    {activeAlert ? (
                        <div className={`glass-panel ${styles.alertCard} ${styles.danger}`}>
                            <div className={styles.alertHeader}>
                                <span className={styles.alertIcon}>⚠️</span>
                                <h3>Harassment Alert Detected</h3>
                            </div>
                            <p className={styles.alertMsg}>
                                We detected a spike in abusive comments on your connected social profile.
                                Our AI recommends enabling "Shield Mode" immediately.
                            </p>
                            <div className={styles.actionButtons}>
                                <button className={`primary-button ${styles.shieldBtn}`}>
                                    🛡️ Enable Shield Mode
                                </button>
                                <button
                                    className="glass-button"
                                    onClick={() => setActiveAlert(false)}
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className={`glass-panel ${styles.alertCard} ${styles.safe}`}>
                            <div className={styles.alertHeader}>
                                <span className={styles.alertIcon}>✅</span>
                                <h3>All Clear</h3>
                            </div>
                            <p className={styles.alertMsg}>
                                No threats detected. Your digital footprint is currently stable.
                            </p>
                        </div>
                    )}

                    <div className={`glass-panel ${styles.featureCard}`}>
                        <h3>Emergency Contacts</h3>
                        <p>Quick access to legal aid and support networks.</p>
                        <button className="glass-button" style={{ marginTop: '16px', width: '100%' }}>
                            View Contacts
                        </button>
                    </div>
                </div>

                {/* Audio Resources Section */}
                <div className={styles.resourceSection}>
                    <h2 className={styles.sectionTitle}>Audio Training (IVR)</h2>
                    <p className={styles.sectionDesc}>
                        Accessible guides in local dialects for communities with lower literacy.
                    </p>

                    <div className={styles.audioList}>
                        {audioGuides.map((guide) => (
                            <div key={guide.id} className={`glass-panel ${styles.audioCard}`}>
                                <div className={styles.playButton}>▶</div>
                                <div className={styles.audioInfo}>
                                    <h4>{guide.title}</h4>
                                    <div className={styles.meta}>
                                        <span className={styles.langBadge}>{guide.lang}</span>
                                        <span className={styles.duration}>{guide.duration}</span>
                                    </div>
                                </div>
                                <button className={styles.downloadBtn}>⬇</button>
                            </div>
                        ))}
                    </div>

                    <div className={`glass-panel ${styles.ivrInfo}`}>
                        <h3>Offline Access</h3>
                        <p>Call <strong>16789</strong> (Toll-Free) to listen to these guides on any mobile phone.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
