'use client';
import { useState } from 'react';
import { generateHash } from '@/lib/crypto';
import styles from './page.module.css';

export default function UploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [description, setDescription] = useState('');
    const [step, setStep] = useState<'idle' | 'uploading' | 'analyzing' | 'review' | 'anchoring' | 'success'>('idle');
    const [progress, setProgress] = useState(0);
    const [analysisReport, setAnalysisReport] = useState<any>(null);
    const [legalContext, setLegalContext] = useState<any[]>([]);
    const [uploadData, setUploadData] = useState<any>(null);
    const [isVerifiedByHuman, setIsVerifiedByHuman] = useState(false);
    const [verificationStatus, setVerificationStatus] = useState<'idle' | 'pending' | 'verified'>('idle');
    const [showModal, setShowModal] = useState(false);

    const handleHumanVerification = () => {
        setVerificationStatus('pending');
        setShowModal(true);

        // Simulate verification delay
        setTimeout(() => {
            setVerificationStatus('verified');
            setIsVerifiedByHuman(true);
            setShowModal(false);
        }, 3000);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setStep('idle');
            setProgress(0);
            setAnalysisReport(null);
            setLegalContext([]);
            setIsVerifiedByHuman(false);
            setVerificationStatus('idle');
        }
    };

    const simulateProgress = () => {
        return new Promise<void>((resolve) => {
            let p = 0;
            const interval = setInterval(() => {
                p += 5;
                setProgress(p);
                if (p >= 100) {
                    clearInterval(interval);
                    resolve();
                }
            }, 100);
        });
    };

    const startAnalysis = async () => {
        if (!file || !description) {
            alert("Please upload a file and provide a description.");
            return;
        }
        setStep('uploading');

        try {
            // 1. Upload & Progress
            await simulateProgress();

            const formData = new FormData();
            formData.append('file', file);

            const uploadRes = await fetch('/api/upload?checkOnly=true', {
                method: 'POST',
                body: formData,
            });
            const uData = await uploadRes.json();
            setUploadData(uData);

            // 2. Parallel Analysis (Forensics + RAG)
            setStep('analyzing');

            const [analyzeRes, rightsRes] = await Promise.all([
                fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ filePath: uData.filePath, mimeType: uData.mimeType }),
                }),
                fetch('/api/rights', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ description }),
                })
            ]);

            const report = await analyzeRes.json();
            const rightsData = await rightsRes.json();

            setAnalysisReport(report);
            setLegalContext(rightsData.articles || []);
            setStep('review');

        } catch (error) {
            console.error(error);
            alert('Analysis failed');
            setStep('idle');
        }
    };

    const finalizeUpload = async () => {
        if (!uploadData) return;
        setStep('anchoring');

        try {
            const anchorRes = await fetch('/api/anchor', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    hash: uploadData.hash,
                    filePath: uploadData.filePath,
                    fileName: uploadData.fileName,
                    mimeType: uploadData.mimeType,
                    description,
                    rights: legalContext
                }),
            });
            const result = await anchorRes.json();
            if (result.success) {
                setStep('success');
            }
        } catch (error) {
            console.error(error);
            alert('Anchoring failed');
        }
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Evidence Capture & Trust Anchor Verification</h1>
                <p className={styles.subtitle}>Upload media and describe the incident for AI-powered verification.</p>
            </header>

            <div className={styles.grid}>
                <div className={`glass-panel ${styles.uploadCard}`}>
                    {/* Input Section */}
                    {step === 'idle' && (
                        <>
                            <div className={styles.dropzone}>
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    className={styles.fileInput}
                                    accept="image/*,video/*,audio/*"
                                />
                                <div className={styles.dropzoneContent}>
                                    <span className={styles.uploadIcon}>☁️</span>
                                    <h3>{file ? file.name : 'Drop evidence here or click to upload'}</h3>
                                    <p>Supports Images, Video, and Audio</p>
                                </div>
                            </div>

                            <div className={styles.inputGroup}>
                                <label className={styles.label}>Incident Description</label>
                                <textarea
                                    className={styles.textarea}
                                    placeholder="Describe what happened... (e.g., 'I was denied entry to the polling station...')"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={4}
                                />
                            </div>

                            <button
                                onClick={startAnalysis}
                                className="primary-button"
                                style={{ marginTop: '24px', width: '100%' }}
                                disabled={!file || !description}
                            >
                                Analyze Evidence & Rights
                            </button>
                        </>
                    )}

                    {/* Progress Bar */}
                    {(step === 'uploading' || step === 'analyzing') && (
                        <div className={styles.progressContainer}>
                            <div className={styles.progressBar}>
                                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                            </div>
                            <span className={styles.progressText}>
                                {step === 'uploading' ? 'Uploading to Secure Sandbox...' : 'Running AI Forensics & Legal RAG...'}
                            </span>
                        </div>
                    )}

                    {/* Analysis Report */}
                    {step === 'review' && analysisReport && (
                        <div className={styles.reportContainer}>
                            {/* Forensic Report */}
                            <div className={styles.reportCard}>
                                <div className={styles.reportHeader}>
                                    <div>
                                        <h3>Forensic Analysis</h3>
                                        <p className={styles.metaText}>AI Fraud Detection</p>
                                    </div>
                                    <div className={`${styles.scoreBadge} ${analysisReport.score >= 80 ? styles.scoreHigh : styles.scoreLow}`}>
                                        {analysisReport.score}% Auth.
                                    </div>
                                </div>
                                <div className={styles.reportDetails}>
                                    <ul>
                                        {analysisReport.details?.map((detail: string, i: number) => (
                                            <li key={i}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Legal Context */}
                            <div className={styles.reportCard}>
                                <div className={styles.reportHeader}>
                                    <div>
                                        <h3>Legal Context</h3>
                                        <p className={styles.metaText}>Constitutional Rights</p>
                                    </div>
                                    <div className={styles.iconBadge}>⚖️</div>
                                </div>
                                <div className={styles.legalList}>
                                    {legalContext.length > 0 ? (
                                        legalContext.map((article: any, i: number) => (
                                            <div key={i} className={styles.legalItem}>
                                                <strong>Article {article.number || article.title}</strong>
                                                <p>{article.explanation}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className={styles.noRights}>No specific articles matched.</p>
                                    )}
                                </div>
                            </div>

                            <div className={styles.actionGroup}>
                                {analysisReport.score >= 80 ? (
                                    !isVerifiedByHuman ? (
                                        <button
                                            onClick={handleHumanVerification}
                                            className="primary-button"
                                            style={{ width: '100%', backgroundColor: verificationStatus === 'pending' ? '#64748b' : '#eab308' }}
                                            disabled={verificationStatus === 'pending'}
                                        >
                                            {verificationStatus === 'pending' ? 'Pending...' : '👤 Human Verification'}
                                        </button>
                                    ) : (
                                        <button onClick={finalizeUpload} className="primary-button" style={{ width: '100%' }}>
                                            🔒 Secure & Anchor to Blockchain
                                        </button>
                                    )
                                ) : (
                                    <div className={styles.rejectedMessage} style={{ width: '100%' }}>
                                        <p>⚠️ Evidence rejected due to low authenticity score.</p>
                                    </div>
                                )}
                                <button onClick={() => setStep('idle')} className={styles.secondaryBtn}>
                                    Discard
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Success State */}
                    {step === 'success' && (
                        <div className={styles.successMessage}>
                            <div className={styles.successIcon}>✅</div>
                            <h3>Evidence Secured!</h3>
                            <p>Your file, description, and legal context have been permanently anchored.</p>
                            <div className={styles.hashContainer} style={{ marginTop: '16px' }}>
                                <span className={styles.hashLabel}>Transaction Hash:</span>
                                <code className={styles.hashValue}>{uploadData?.hash}</code>
                            </div>
                            <button onClick={() => setStep('idle')} className="glass-button" style={{ marginTop: '24px' }}>
                                Upload Another
                            </button>
                        </div>
                    )}
                </div>

                <div className={styles.infoPanel}>
                    <div className="glass-panel" style={{ padding: '24px' }}>
                        <h3>AI Engine Frame</h3>
                        <ul className={styles.securityList}>
                            <li><strong>1. Document Upload:</strong> Secure ingestion.</li>
                            <li><strong>2. Forensic Analysis:</strong> Noise, ELA, Metadata, & Compression checks.</li>
                            <li><strong>3. Content Analyzer:</strong> Semantic consistency check.</li>
                            <li><strong>4. Rights Mapping:</strong> RAG-based constitutional retrieval.</li>
                            <li><strong>5. Verified Score:</strong> Pass/Reject decision.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Verification Modal */}
            {showModal && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modalContent}>
                        <span className={styles.modalIcon}>⏳</span>
                        <h3 className={styles.modalTitle}>Verification in Progress</h3>
                        <p className={styles.modalText}>Your evidence is currently being reviewed by our verification protocols. Please wait...</p>
                    </div>
                </div>
            )}
        </div>
    );
}
