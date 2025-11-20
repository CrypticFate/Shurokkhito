export interface Block {
    index: number;
    timestamp: string;
    evidenceHash: string;
    previousHash: string;
    blockHash: string;
    filePath?: string;
    fileName?: string;
    mimeType?: string;
    description?: string;
    rights?: any[];
}

class Blockchain {
    public chain: Block[];

    constructor() {
        this.chain = [this.createGenesisBlock()];
    }

    private createGenesisBlock(): Block {
        return {
            index: 0,
            timestamp: new Date().toISOString(),
            evidenceHash: "0",
            previousHash: "0",
            blockHash: "0xGENESIS_BLOCK_HASH",
        };
    }

    public getLatestBlock(): Block {
        return this.chain[this.chain.length - 1];
    }

    public addBlock(evidenceHash: string, filePath?: string, fileName?: string, mimeType?: string, description?: string, rights?: any[]): Block {
        const previousBlock = this.getLatestBlock();
        const newBlock: Block = {
            index: this.chain.length,
            timestamp: new Date().toISOString(),
            evidenceHash,
            previousHash: previousBlock.blockHash,
            blockHash: `0x${Math.random().toString(16).substr(2, 64).toUpperCase()}`, // Simulating a hash
            filePath,
            fileName,
            mimeType,
            description,
            rights,
        };
        this.chain.push(newBlock);
        return newBlock;
    }

    public isValid(): boolean {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if (currentBlock.previousHash !== previousBlock.blockHash) {
                return false;
            }
        }
        return true;
    }
}

// Singleton instance for the demo
export const shurokkhaChain = new Blockchain();

// Add some dummy data
shurokkhaChain.addBlock("a1b2c3d4e5f67890...");
shurokkhaChain.addBlock("f1e2d3c4b5a60987...");
