import { notFound } from "next/navigation";
import { locales } from "@/i18n/resources";

// Any other language in the address is a 404.
// "dynamicParams = false" doesn't work here: the root layout reads a cookie, so these pages are dynamic
export default function LocaleLayout({
    children,
    params: { locale },
}: Readonly<{ children: React.ReactNode; params: { locale: string } }>) {
    if (!locales.some((known) => known === locale)) notFound();

    return children;
}
