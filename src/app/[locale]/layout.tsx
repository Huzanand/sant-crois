import { notFound } from "next/navigation";
import { findLocale, locales } from "@/i18n/resources";

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
    children,
    params: { locale },
}: Readonly<{
    children: React.ReactNode;
    params: { locale: string };
}>) {
    if (!findLocale(locale)) notFound();

    return children;
}
