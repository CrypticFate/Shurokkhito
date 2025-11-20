import { NextResponse } from 'next/server';
import { model } from '@/lib/gemini';
import { getConstitutionFileUri } from '@/lib/constitution-rag';

export async function POST(request: Request) {
    try {
        const { description } = await request.json();

        if (!description) {
            return NextResponse.json({ error: 'Description is required' }, { status: 400 });
        }

        const fileUri = await getConstitutionFileUri();

        const result = await model.generateContent([
            {
                fileData: {
                    mimeType: 'application/pdf',
                    fileUri: fileUri,
                },
            },
            `You are a legal expert on the Constitution of Bangladesh.
      User Incident: "${description}"
      
      Task: Identify the specific Articles of the Constitution that protect the user in this situation or are relevant to the incident.
      
      Output Format: Provide a JSON object with a key "articles" containing an array of objects. Each object must have:
      - "number": The Article number (e.g., "Article 36").
      - "title": The title of the Article.
      - "explanation": A brief explanation of how this article applies to the user's specific situation.
      - "keywords": An array of 3-5 relevant keywords (strings).
      - "page_number": The page number in the PDF where this article begins (integer).
      
      If no articles are relevant, return an empty array.`
        ]);

        const responseText = result.response.text();

        // Parse JSON from response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        const data = jsonMatch ? JSON.parse(jsonMatch[0]) : { articles: [] };

        return NextResponse.json(data);

    } catch (error) {
        console.error('Rights analysis error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
