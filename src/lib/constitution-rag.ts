import { fileManager } from './gemini';
import path from 'path';

let cachedFileUri: string | null = null;

export async function getConstitutionFileUri(): Promise<string> {
    if (cachedFileUri) {
        return cachedFileUri;
    }

    try {
        const filePath = path.join(process.cwd(), 'public', 'constitution.pdf');

        console.log('Uploading Constitution PDF to Gemini...');
        const uploadResult = await fileManager.uploadFile(filePath, {
            mimeType: 'application/pdf',
            displayName: 'Constitution of Bangladesh',
        });

        console.log(`Uploaded file ${uploadResult.file.displayName} as: ${uploadResult.file.uri}`);
        cachedFileUri = uploadResult.file.uri;
        return cachedFileUri;
    } catch (error) {
        console.error('Error uploading constitution:', error);
        throw error;
    }
}
