'use client';

import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
    window.addEventListener("resize", onChange);

    return () => window.removeEventListener("resize", onChange);
};

// The server doesn't know the width, so it renders the desktop version
export const useWindowWidth = () =>
    useSyncExternalStore(
        subscribe,
        () => window.innerWidth,
        () => Infinity
    );
