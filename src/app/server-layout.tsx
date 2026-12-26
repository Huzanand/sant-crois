import eUkraine from "@/assets/fonts";

export default function ServerLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={eUkraine.variable}>{children}</body>
        </html>
    );
}
