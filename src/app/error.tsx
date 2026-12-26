"use client";

import { useEffect } from "react";
import styles from "./status.module.css";
import { useOwnStore } from "@/store/storeProvider";
import Error404 from "@/components/error404/Error404";

// Shown instead of a white screen when a page crashes
export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const clearLoadedData = useOwnStore((state) => state.clearLoadedData);

    useEffect(() => {
        console.error(error);
    }, [error]);

    // The store may hold the data that broke the page, so load it again
    const handleRetry = () => {
        clearLoadedData();
        reset();
    };

    return (
        <div className={styles.wrapper}>
            <Error404 page="crash" onRetry={handleRetry} />
        </div>
    );
}
