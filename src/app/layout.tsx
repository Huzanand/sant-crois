import "../styles/globals.css";
import ServerLayout from "./server-layout";
import ClientLayout from "./client-layout";
import { StrictMode } from "react";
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
    return (
        <StrictMode>
            <ServerLayout>
                <ClientLayout>{children}</ClientLayout>
            </ServerLayout>
        </StrictMode>
    );
}
