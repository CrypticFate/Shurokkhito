import { NextResponse } from 'next/server';
import { getBlockchain } from '@/lib/store';

export async function GET() {
    const chain = getBlockchain();
    return NextResponse.json({
        chain: chain.chain,
        isValid: chain.isValid()
    });
}
