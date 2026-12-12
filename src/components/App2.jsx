import style from "../styles/App2.module.css";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Starfield from "./Starfield";

function App2() {
  const { t } = useTranslation();
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      const nearBottom = scrollTop + windowHeight > documentHeight - 150;
      setShowArrow(scrollTop > 200 && !nearBottom);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const titleNavTop = t("diagrama.titleNavTop");
  const repeatedText = Array(6).fill(titleNavTop);
  const rawList = t("app.heroList", { returnObjects: true });
  const heroList = Array.isArray(rawList) ? rawList : [];

  return (
    <section className={style.container}>
      {/* Fondo galaxia: estrellas, estrellas fugaces y cohete */}
      <Starfield className={style.starfield} />
      <svg
        className={style.heroRocket}
        viewBox="0 0 64 100"
        aria-hidden="true"
        focusable="false"
      >
        <g className={style.heroRocketFlame}>
          <path
            d="M32 68 C39 77 39 86 32 95 C25 86 25 77 32 68 Z"
            fill="#fff"
          />
          <path
            d="M32 74 C35.5 79 35.5 84 32 88.5 C28.5 84 28.5 79 32 74 Z"
            fill="#FF1493"
          />
        </g>
        <path d="M18 50 L7 70 L18 65 Z" fill="#FF1493" />
        <path d="M46 50 L57 70 L46 65 Z" fill="#FF1493" />
        <path
          d="M32 3 C42 15 46 29 46 43 L46 63 L18 63 L18 43 C18 29 22 15 32 3 Z"
          fill="#fff"
        />
        <path d="M26 63 L38 63 L36 70 L28 70 Z" fill="#FF1493" />
        <circle cx="32" cy="35" r="8" fill="#0d0d0d" stroke="#FF1493" strokeWidth="3" />
      </svg>

      {/* NAV superior / marquee: se mantiene */}
      <div className={style.marqueeWrapper}>
        <div className={style.marqueeMove}>
          {repeatedText.map((text, i) => (
            <span key={`a-${i}`} className={style.titleMoveTOP}>
              {text}
            </span>
          ))}
          {repeatedText.map((text, i) => (
            <span key={`b-${i}`} className={style.titleMoveTOP}>
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className={style.heroWrap}>
        <div className={style.heroMain}>
          <div className={style.heroText}>
            <p className={style.eyebrow}>{t("app.heroEyebrow")}</p>

            <h1 className={style.heroTitle}>
              {t("app.heroTitle1")}
              <br />
              {t("app.heroTitle2")}{" "}
              <span className={style.accent}>
                {t("app.heroTitle3")}
                <br />
                {t("app.heroTitle4")}
              </span>
            </h1>

            <p className={style.heroDescription}>{t("app.heroText")}</p>

            <Link to="/porfolio" className={style.ctaBtn}>
              {t("app.heroCta")}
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
            </Link>
          </div>

          <ul className={style.heroList}>
            {heroList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <p className={style.heroTagline}>{t("app.heroTagline")}</p>
      </div>

      {/* Flechas flotantes */}
      <button
        type="button"
        className={`${style.containerArrowSubir} ${
          showArrow ? style.showArrow : ""
        }`}
        onClick={scrollToTop}
        aria-label="Subir"
        title="Subir"
      >
        <img
          className={style.arrowSubirImg}
          src="/arrowup.webp"
          alt="flecha-subir"
          loading="lazy"
        />
      </button>

      <a
        href="https://wa.me/543435136669"
        target="_blank"
        rel="noopener noreferrer"
        className={`${style.containerWpSubir} ${
          showArrow ? style.showArrow : ""
        }`}
        aria-label="Abrir WhatsApp"
        title="Abrir WhatsApp"
      >
        <img
          className={style.arrowSubirImg}
          src="/whatsappArrow.png"
          alt="whatsapp"
          loading="lazy"
        />
      </a>
    </section>
  );
}

export default App2;
