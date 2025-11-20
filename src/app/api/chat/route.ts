import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai'; // Added import for GoogleGenerativeAI

export async function POST(request: Request) {
    try {
        const { messages } = await request.json();

        // Initialize the Gemini model with system instruction
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!); // Assuming API key is in env
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",
            systemInstruction: "You are Shurokkhito AI, a helpful assistant for the Shurokkhito platform. Your goal is to help users verify digital evidence, understand their constitutional rights, and navigate the platform. Be concise, professional, and helpful."
        });

        // Construct chat history
        // Gemini requires the first message in history to be from 'user'.
        // We filter out the initial system greeting if it's present in the history array passed from frontend.
        const history = messages.slice(0, -1).filter((m: any, index: number) => {
            // Skip if it's the very first message and it's from AI (the greeting)
            if (index === 0 && m.role === 'ai') return false;
            return true;
        }).map((m: any) => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }],
        }));

        const chat = model.startChat({
            history: history,
        });

        const lastMessage = messages[messages.length - 1].content;

        // Add platform context to the prompt
        const contextPrompt = `
Context: User is on the Shurokkha platform.
    Features:
- Secure Upload: Client - side hashing and encryption.
      - Trust Anchor: Blockchain verification of evidence.
      - Rights Clarification: Mapping evidence to Bangladesh Constitution.
      - Safety: Harassment alerts and IVR training.
      
      User Query: ${lastMessage}
`;

        const result = await chat.sendMessage(contextPrompt);
        const response = result.response.text();

        return NextResponse.json({ response });

    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
