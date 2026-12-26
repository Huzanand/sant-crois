import { locales } from "@/i18n/resources";

// Any other language in the address is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return children;
}
