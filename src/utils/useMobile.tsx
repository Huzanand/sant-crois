"use client";

import { useCallback, useSyncExternalStore } from "react";

// undefined: the screen size is not known yet (HTML from the server and its first render in the browser)
export const useMobile = (width: number): boolean | undefined => {
    const query = `(max-width: ${width}px)`;

    const subscribe = useCallback(
        (onChange: () => void) => {
            const mediaQuery = window.matchMedia(query);
            mediaQuery.addEventListener("change", onChange);

            return () => mediaQuery.removeEventListener("change", onChange);
        },
        [query]
    );

    return useSyncExternalStore<boolean | undefined>(
        subscribe,
        () => window.matchMedia(query).matches,
        () => undefined
    );
};
