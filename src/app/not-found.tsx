import styles from "./status.module.css";
import Error404 from "@/components/error404/Error404";

export default function NotFound() {
    return (
        <div className={styles.wrapper}>
            <Error404 page="lesson" />
        </div>
    );
}
