import { shurokkhaChain } from './blockchain';

// Global declaration for TypeScript
declare global {
    var _blockchainStore: typeof shurokkhaChain | undefined;
}

// Singleton pattern to persist data across hot reloads in dev
export const getBlockchain = () => {
    if (!global._blockchainStore) {
        global._blockchainStore = shurokkhaChain;
    }
    return global._blockchainStore;
};
