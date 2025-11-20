import { NextResponse } from 'next/server';
import { fileManager, model } from '@/lib/gemini';
import path from 'path';
import os from 'os';

export async function POST(request: Request) {
    try {
        const { filePath, mimeType } = await request.json();

        if (!filePath) {
            return NextResponse.json({ error: 'No file path provided' }, { status: 400 });
        }

        // Resolve absolute path from public URL
        // filePath comes as "/uploads/filename.ext"
        const absolutePath = path.join(process.cwd(), 'public', filePath);

        // 1. Upload to Gemini
        // GoogleAIFileManager requires a path to the file.
        const uploadResult = await fileManager.uploadFile(absolutePath, {
            mimeType: mimeType || 'application/octet-stream',
            displayName: path.basename(absolutePath),
        });

        // 2. Analyze with Gemini
        const result = await model.generateContent([
            `Perform a deep forensic analysis on this image/document acting as a Fraud Analyser AI. 
            Check for the following specific indicators of tampering:
            1. Noise Check (Inconsistent noise patterns)
            2. Error Level Analysis (ELA) anomalies
            3. Compression Analysis (Double compression artifacts)
            4. Metadata Check (Inconsistent EXIF data or software traces)
            5. Template Validation (If it looks like an official doc)
            
            Provide a JSON response with:
            - 'score': (0-100 integer, where 100 is perfectly authentic)
            - 'isManipulated': (boolean)
            - 'details': (Array of strings, e.g., "Passed Noise Check", "Failed ELA: High variance detected")
            - 'checks': (Object with boolean keys: noise_check, ela_check, metadata_check, compression_check)`,
            {
                fileData: {
                    fileUri: uploadResult.file.uri,
                    mimeType: uploadResult.file.mimeType,
                },
            },
        ]);

        const responseText = result.response.text();

        // Parse JSON from response (handling potential markdown code blocks)
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        const analysis = jsonMatch ? JSON.parse(jsonMatch[0]) : { error: "Failed to parse AI response", raw: responseText };

        return NextResponse.json(analysis);

    } catch (error) {
        console.error('Analysis error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
