import { useTranslation } from "react-i18next";
import { Heart } from "lucide-react";
import style from "../styles/Destacado.module.css";

const BARBER_APP_URL = "https://www.barberappbycodex.com";

function Destacado() {
  const { t } = useTranslation();

  return (
    <section className={style.card}>
      <div className={style.text}>
        <Heart className={style.heart} fill="currentColor" aria-hidden="true" />
        <p className={style.eyebrow}>{t("featured.eyebrow")}</p>
        <h2 className={style.title}>{t("featured.title")}</h2>
        <p className={style.description}>{t("featured.text")}</p>
        <a
          className={style.cta}
          href={BARBER_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("featured.cta")}
          <svg
            className={style.ctaArrow}
            viewBox="0 0 28 12"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M0 6h26M21 1l5 5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      <a
        className={style.shot}
        href={BARBER_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("featured.shotLabel")}
      >
        <img
          className={style.shotImg}
          src="/barberLanding.webp"
          alt="Barber App"
          loading="lazy"
        />
      </a>

      <p className={style.tagline}>{t("featured.tagline")}</p>
    </section>
  );
}

export default Destacado;
