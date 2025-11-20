import { NextResponse } from 'next/server';
import { getBlockchain } from '@/lib/store';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // 1. Save file locally
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Create unique filename to avoid collisions
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const filename = file.name.replace(/\.[^/.]+$/, "") + '-' + uniqueSuffix + path.extname(file.name);
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        const filePath = path.join(uploadDir, filename);

        await writeFile(filePath, buffer);
        const publicPath = `/uploads/${filename}`;

        // 2. Calculate Hash
        const hashBuffer = await crypto.subtle.digest('SHA-256', bytes);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

        // 3. Check mode
        const url = new URL(request.url);
        const checkOnly = url.searchParams.get('checkOnly') === 'true';

        if (checkOnly) {
            return NextResponse.json({
                success: true,
                hash: hashHex,
                filePath: publicPath,
                fileName: file.name,
                mimeType: file.type,
                message: 'File uploaded for analysis.'
            });
        }

        // 4. Add to Blockchain (Default behavior)
        const chain = getBlockchain();
        const newBlock = chain.addBlock(hashHex, publicPath, file.name, file.type);

        return NextResponse.json({
            success: true,
            hash: hashHex,
            block: newBlock,
            message: 'Evidence secured, stored, and anchored.'
        });

    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
