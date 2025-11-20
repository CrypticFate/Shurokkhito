import { NextResponse } from 'next/server';
import { getBlockchain } from '@/lib/store';

export async function POST(request: Request) {
    try {
        const { hash, filePath, fileName, mimeType, description, rights } = await request.json();

        if (!hash || !filePath) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Add to Blockchain
        const chain = getBlockchain();
        const newBlock = chain.addBlock(hash, filePath, fileName, mimeType, description, rights);

        return NextResponse.json({
            success: true,
            block: newBlock,
            message: 'Evidence anchored successfully.'
        });

    } catch (error) {
        console.error('Anchor error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
