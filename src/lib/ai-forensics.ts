export interface ForensicReport {
    score: number;
    isManipulated: boolean;
    details: string[];
    timestamp: string;
}

export async function analyzeEvidence(fileHash: string): Promise<ForensicReport> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Deterministic "random" based on hash length for demo consistency
    const isClean = fileHash.length % 2 === 0;

    if (isClean) {
        return {
            score: 98.5,
            isManipulated: false,
            details: [
                "No metadata inconsistencies found.",
                "Compression artifacts match camera signature.",
                "Audio waveform consistent with visual track."
            ],
            timestamp: new Date().toISOString()
        };
    } else {
        return {
            score: 45.2,
            isManipulated: true,
            details: [
                "Metadata timestamp mismatch.",
                "Frame interpolation detected in segments 0:04-0:09.",
                "Audio noise floor inconsistency."
            ],
            timestamp: new Date().toISOString()
        };
    }
}
