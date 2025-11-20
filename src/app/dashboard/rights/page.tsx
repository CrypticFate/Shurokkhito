'use client';
import { useState } from 'react';
import { constitutionArticles, mapRights, Article } from '@/lib/constitution';
import styles from './page.module.css';

// Define the Article interface locally with the specified properties
interface Article {
    id: string; // Added 'id' based on usage (key={article.id})
    number: string;
    title: string;
    explanation: string;
    keywords: string[];
    page_number: number;
}

export default function RightsPage() {
    const [description, setDescription] = useState('');
    const [matchedArticles, setMatchedArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!description.trim()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/rights', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description }),
            });
            const data = await res.json();

            if (data.articles) {
                setMatchedArticles(data.articles);
            }
        } catch (error) {
            console.error("Error fetching rights:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Know Your Rights</h1>
                <p className={styles.subtitle}>Understand the legal basis of your evidence. Describe the incident to find relevant constitutional protections.</p>
            </header>

            <div className={styles.grid}>
                <div className={`glass-panel ${styles.inputSection}`}>
                    <h3>Describe the Incident</h3>
                    <textarea
                        className={styles.textarea}
                        placeholder="E.g., I was stopped by police and detained without being told why..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button
                        className="primary-button"
                        onClick={handleSearch}
                        disabled={loading || !description}
                    >
                        {loading ? 'Analyzing Legal Context...' : 'Identify Rights'}
                    </button>
                </div>

                <div className={styles.resultsSection}>
                    {matchedArticles.length > 0 ? (
                        <div className={styles.resultsList}>
                            <h3 className={styles.resultsTitle}>Relevant Constitutional Articles</h3>
                            {matchedArticles.map((article) => (
                                <div
                                    key={article.id}
                                    className={`glass-panel ${styles.articleCard}`}
                                    onClick={() => window.open(`/constitution.pdf#page=${article.page_number || 1}`, '_blank')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className={styles.cardHeader}>
                                        <span className={styles.articleNumber}>{article.number}</span>
                                        <span className={styles.icon}>↗</span>
                                    </div>
                                    <h4 className={styles.articleTitle}>{article.title}</h4>
                                    <p className={styles.articleDesc}>{article.explanation}</p>
                                    <div className={styles.tags}>
                                        {article.keywords && article.keywords.map((k: string) => (
                                            <span key={k} className={styles.tag}>#{k}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className={styles.resultsArea}>
                            {loading ? (
                                <div className={styles.loading}>
                                    <div className="animate-float">⚖️</div> Analyzing...</div>
                            ) : (
                                <>
                                    <span className={styles.emptyIcon}>📖</span>
                                    <p>Enter a description to see which constitutional rights apply.</p>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
