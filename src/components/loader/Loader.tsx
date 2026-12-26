import dynamic from "next/dynamic";
import styles from "./loader.module.css";
import animationData from "../../assets/animations/loader.json";
import { useLanguageSync } from "@/utils/useLanguage";

// lottie-react needs "document" on import, so on the server it broke the whole page (error 500)
const Lottie = dynamic(() => import("lottie-react"), {
    ssr: false,
    loading: () => <div style={{ width: 280, height: 280 }} />,
});

const Loader = () => {
    const { t } = useLanguageSync();
    return (
        <div className={`${styles.wrapper} pos-center`}>
            <div className={styles.container}>
                <h2 className="headlines-m">Урок закончен</h2>
                <h3 className="headlines-s">{t("loaderText")}</h3>
                <div className={styles.loader__gif}>
                    <Lottie
                        animationData={animationData}
                        autoplay={true}
                        loop={true}
                        style={{
                            maxWidth: 280,
                            width: "100%",
                            maxHeight: 280,
                            height: "100%",
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Loader;
