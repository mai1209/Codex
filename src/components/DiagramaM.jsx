import { useEffect, useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  MessageCircle,
  Monitor,
  Palette,
  Smartphone,
  Target,
  TrendingUp,
} from "lucide-react";
import style from "../styles/DiagramaM.module.css";
import Destacado from "./Destacado";

// Mismo orden que diagrama.services en los archivos de idioma
const SERVICE_ICONS = [
  Monitor,
  MessageCircle,
  TrendingUp,
  Palette,
  Target,
  Smartphone,
];

const DiagramaM = () => {
  const { t } = useTranslation();
  const services = t("diagrama.services", { returnObjects: true }) || [];

  const hScrollRef = useRef(null);
  const trackRef = useRef(null);
  const maxShiftRef = useRef(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      if (window.innerWidth < 900) {
        maxShiftRef.current = 0;
        return;
      }
      const shift = trackRef.current.scrollWidth - window.innerWidth;
      maxShiftRef.current = shift > 0 ? shift : 0;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: hScrollRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (v) => -v * maxShiftRef.current);
  const titleMove = t(
    "diagrama.titleMove",
    "INNOVATION • CREATIVITY • FUTURE •",
  );

  return (
    <div id="consulta-nuestros-servicios" className={style.container}>
      <div className={style.problemSection}>
        <h3 className={style.problemTitle}>
          {t("diagrama.problemHeader")}
          <span className={style.simbol}>[!]</span>{" "}
        </h3>
        <p className={style.problemText}>{t("diagrama.problemDescription")}</p>
      </div>
      <h2 className={style.title}>{t("diagrama.title")}</h2>
      <p className={style.subtitle}>
        {t("wedo.textFirst")} <br /> {t("wedo.textSecond")}
      </p>
      {/* Carrusel horizontal manejado por el scroll vertical */}
      <section ref={hScrollRef} className={style.hScrollSection}>
        <div className={style.hSticky}>
          <Motion.div ref={trackRef} style={{ x }} className={style.hTrack}>
            {services.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? Monitor;
              return (
                <div key={index} className={style.serviceCard}>
                  <Icon
                    className={style.serviceIcon}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <h3 className={style.serviceTitleDescription}>
                    {service.title}
                  </h3>
                  <p className={style.serviceDescription}>
                    {service.description}
                  </p>
                  <ArrowRight
                    className={style.cardArrow}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </Motion.div>
        </div>
      </section>

      <Destacado />

      {/* Marquee */}
      <div className={style.marqueeWrapper}>
        <div className={style.marqueeMove}>
          {Array(8)
            .fill(0)
            .map((_, i) => (
              <span key={i} className={style.titleMove}>
                {titleMove}
              </span>
            ))}
        </div>
      </div>

      {/* Video con bordes redondeados profundos */}
      <section className={style.videoSection}>
        <div className={style.videoContainer}>
          <iframe
            className={style.videoIframe}
            src="https://www.youtube.com/embed/B8VV75AdHco?autoplay=1&mute=1&loop=1&playlist=B8VV75AdHco&controls=0"
            title="Video Reel"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default DiagramaM;
