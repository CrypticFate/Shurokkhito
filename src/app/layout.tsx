import { Outfit } from "next/font/google";
import Chatbot from "@/components/features/Chatbot";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Shurokkhito - AI-Powered Evidence Verification',
  description: 'Secure, verify, and anchor your digital evidence with blockchain technology.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
