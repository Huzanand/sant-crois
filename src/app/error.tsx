"use client";

import { useEffect } from "react";
import styles from "./status.module.css";
import Error404 from "@/components/error404/Error404";

// Shown instead of a white screen when a page crashes
export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className={styles.wrapper}>
            <Error404 page="crash" onRetry={reset} />
        </div>
    );
}
