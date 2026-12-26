import { useMobile } from "@/utils/useMobile";
import DefaultViev from "./DefaultViev";
import MobileViev from "./MobileViev";
import styles from "./lessonInfo.module.css";

const LessonInfo = () => {
    const isMobile = useMobile(1024);

    // The server doesn't know the screen size: it sends both headers, and CSS shows the right one
    if (isMobile === undefined) {
        return (
            <>
                <div className={styles.desktopOnly}>
                    <DefaultViev />
                </div>
                <div className={styles.mobileOnly}>
                    <MobileViev />
                </div>
            </>
        );
    }

    return isMobile ? <MobileViev /> : <DefaultViev />;
};

export default LessonInfo;
