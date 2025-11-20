export interface Article {
    id: string;
    title: string;
    description: string;
    keywords: string[];
}

export const constitutionArticles: Article[] = [
    {
        id: "33",
        title: "Article 33: Safeguards as to Arrest and Detention",
        description: "No person who is arrested shall be detained in custody without being informed, as soon as may be, of the grounds for such arrest, nor shall he be denied the right to consult and be defended by a legal practitioner of his choice.",
        keywords: ["arrest", "detention", "police", "custody", "lawyer", "legal aid"],
    },
    {
        id: "35",
        title: "Article 35: Protection in Respect of Trial and Punishment",
        description: "No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the act charged as an offence.",
        keywords: ["trial", "punishment", "court", "conviction", "torture"],
    },
    {
        id: "36",
        title: "Article 36: Freedom of Movement",
        description: "Subject to any reasonable restrictions imposed by law in the public interest, every citizen shall have the right to move freely throughout Bangladesh, to reside and settle in any place therein and to leave and re-enter Bangladesh.",
        keywords: ["movement", "travel", "blockade", "restriction", "eviction"],
    },
    {
        id: "39",
        title: "Article 39: Freedom of Thought and Conscience, and of Speech",
        description: "Freedom of thought and conscience is guaranteed. Subject to any reasonable restrictions imposed by law... the right of every citizen to freedom of speech and expression, and freedom of the press, are guaranteed.",
        keywords: ["speech", "press", "journalism", "expression", "censorship", "media"],
    },
];

export function mapRights(description: string): Article[] {
    const lowerDesc = description.toLowerCase();
    return constitutionArticles.filter(article =>
        article.keywords.some(keyword => lowerDesc.includes(keyword))
    );
}
