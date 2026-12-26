import "../styles/globals.css";
import ServerLayout from "./server-layout";
import ClientLayout from "./client-layout";
import { StrictMode } from "react";
import { cookies } from "next/headers";
import { LANGUAGE_COOKIE, parseLanguage } from "@/i18n/languageCookie";
import type { Metadata } from "next";

const title = "Sant Crois";
const description =
    "Sant Crois is a free library of interactive language lessons for students and teachers.";

// Next.js reads metadata only from layout and page files
export const metadata: Metadata = {
    title,
    description,
    icons: { icon: "/favicon.ico" },
    openGraph: { title, description, siteName: title, type: "website" },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const language = parseLanguage(cookies().get(LANGUAGE_COOKIE)?.value);

    return (
        <StrictMode>
            <ServerLayout>
                <ClientLayout language={language}>{children}</ClientLayout>
            </ServerLayout>
        </StrictMode>
    );
}
