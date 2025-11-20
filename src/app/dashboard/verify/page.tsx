'use client';
import { useState, useEffect } from 'react';
import { shurokkhaChain, Block } from '@/lib/blockchain';
import { analyzeEvidence, ForensicReport } from '@/lib/ai-forensics';
import styles from './page.module.css';

export default function VerifyPage() {
    const [blocks, setBlocks] = useState<Block[]>([]);
    const [selectedBlock, setSelectedBlock] = useState<Block | null>(null);
    const [report, setReport] = useState<ForensicReport | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchChain = async () => {
            try {
                const res = await fetch('/api/verify');
                const data = await res.json();
                if (data.chain) {
                    setBlocks([...data.chain].reverse());
                }
            } catch (error) {
                console.error('Failed to fetch blockchain:', error);
            }
        };

        fetchChain();
    }, []);

    const handleVerify = async (block: Block) => {
        setSelectedBlock(block);
        setReport(null);
        // In a real app, we'd fetch the file associated with the block.
        // For this demo, we'll ask the user to re-upload the file for analysis
        // or just show a placeholder if they don't have it.
    };

    const handleAnalyze = async () => {
        if (!selectedBlock?.filePath) return;

        setLoading(true);
        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    filePath: selectedBlock.filePath,
                    mimeType: selectedBlock.mimeType
                }),
            });
            const data = await res.json();
            setReport(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Get All Secured Evidence</h1>
                <p className={styles.subtitle}>Inspect the immutable ledger and run AI forensic analysis.</p>
            </header>

            <div className={styles.grid}>
                {/* Blockchain Ledger */}
                <div className={styles.ledgerSection}>
                    <h2 className={styles.sectionTitle}>Immutable Ledger</h2>
                    <div className={styles.chainContainer}>
                        {blocks.map((block) => (
                            <div
                                key={block.index}
                                className={`glass-panel ${styles.block} ${selectedBlock?.index === block.index ? styles.activeBlock : ''}`}
                                onClick={() => handleVerify(block)}
                            >
                                <div className={styles.blockHeader}>
                                    <span className={styles.blockIndex}>Block #{block.index}</span>
                                    <span className={styles.timestamp}>{new Date(block.timestamp).toLocaleDateString()}</span>
                                </div>
                                <div className={styles.hashRow}>
                                    <span className={styles.label}>Hash:</span>
                                    <code className={styles.hash}>{block.blockHash.substring(0, 20)}...</code>
                                </div>
                                <div className={styles.hashRow}>
                                    <span className={styles.label}>Evidence:</span>
                                    <code className={styles.hash}>{block.evidenceHash.substring(0, 20)}...</code>
                                </div>
                                <div className={styles.statusBadge}>
                                    Verified on Chain
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Analysis Panel */}
                <div className={styles.analysisSection}>
                    {selectedBlock ? (
                        <div className={`glass-panel ${styles.reportCard}`}>
                            <h2 className={styles.reportTitle}>Forensic Analysis Report</h2>
                            <div className={styles.evidenceInfo}>
                                <p><strong>Target Block:</strong> #{selectedBlock.index}</p>
                                <p><strong>Evidence Hash:</strong> {selectedBlock.evidenceHash.substring(0, 16)}...</p>
                                {selectedBlock.fileName && <p><strong>File:</strong> {selectedBlock.fileName}</p>}

                                {selectedBlock.filePath && (
                                    <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                        {selectedBlock.mimeType?.startsWith('image/') && (
                                            <img src={selectedBlock.filePath} alt="Evidence" style={{ maxWidth: '100%', borderRadius: '4px', marginBottom: '12px' }} />
                                        )}
                                        <button
                                            onClick={handleAnalyze}
                                            disabled={loading}
                                            style={{
                                                background: 'var(--primary)',
                                                color: 'black',
                                                border: 'none',
                                                padding: '8px 16px',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontWeight: 'bold',
                                                width: '100%'
                                            }}
                                        >
                                            {loading ? 'Analyzing...' : 'Run AI Forensic Analysis'}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {loading ? (
                                <div className={styles.loadingState}>
                                    <div className="animate-float">🔍</div>
                                    <p>AI Analyzing Patterns...</p>
                                </div>
                            ) : report ? (
                                <div className={styles.reportContent}>
                                    <div className={styles.scoreContainer}>
                                        <div
                                            className={styles.scoreCircle}
                                            style={{ borderColor: report.isManipulated ? 'var(--error)' : 'var(--success)' }}
                                        >
                                            <span className={styles.scoreValue}>{report.score}%</span>
                                            <span className={styles.scoreLabel}>Confidence</span>
                                        </div>
                                        <div className={styles.verdict}>
                                            <h3>{report.isManipulated ? 'Potential Manipulation' : 'Authenticity Verified'}</h3>
                                            <p>{report.isManipulated ? 'Digital artifacts detected.' : 'No signs of tampering.'}</p>
                                        </div>
                                    </div>

                                    <div className={styles.detailsList}>
                                        <h4>Analysis Details:</h4>
                                        <ul>
                                            {report.details && Array.isArray(report.details) ? report.details.map((detail: string, idx: number) => (
                                                <li key={idx}>{detail}</li>
                                            )) : <li>No specific details provided.</li>}
                                        </ul>
                                    </div>
                                </div>
                            ) : null}
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <p>Select a block from the ledger to verify its integrity.</p>
                        </div>
                    )}
                </div>
            </div>
        </div >
    );
}
