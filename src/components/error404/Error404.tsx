"use client";

import styles from "./error404.module.css";
import Image from "next/image";
import maskot from "../../assets/maskot_not_found.png";
import { useLanguageSync } from "@/utils/useLanguage";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface errorProps {
  page: "home" | "lesson" | "check" | "crash";
  onRetry?: () => void;
}

const Error404: React.FC<errorProps> = ({ page, onRetry }) => {
  const router = useRouter();
  const pathname = usePathname();

  const { t } = useLanguageSync();

  return (
    <div
      className={styles.container}
      style={{
        justifyContent: page === "home" ? "space-between" : "space-around",
      }}
    >
      <div className={styles.text_content}>
        <h2 className="headlines-l">{t(page === "crash" ? "maskot404.crashHeader" : "maskot404.header")}</h2>
        {page === "home" ? (
          <p className="body-l">{t("maskot404.text")}</p>
        ) : undefined}

        {page === "home" ? (
          <button
            className={styles.btn}
            onClick={() => {
              router.replace(`${pathname}?`, {
                scroll: false,
              });
            }}
          >
            <span className="buttons-l">{t("maskot404.resetFilters")}</span>
          </button>
        ) : page === "crash" ? (
          <button className={styles.btn} onClick={onRetry}>
            <span className="buttons-l">{t("maskot404.tryAgain")}</span>
          </button>
        ) : (
          <Link href={"/"}>
            <button className={styles.btn}>
              <span className="buttons-l">{t("maskot404.homeButton")}</span>
            </button>
          </Link>
        )}
      </div>

      <Image src={maskot.src} width={272} height={282} alt="maskot" />
    </div>
  );
};

export default Error404;
