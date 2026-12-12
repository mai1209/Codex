import style from "../styles/Team.module.css";
import { useTranslation } from 'react-i18next';

function Team() {
  const { t } = useTranslation();

  return (
    <div className={style.container}>
      {/* Sección de Contacto */}
      <div className={style.containerContact}>
        <p className={style.textContact}>
          {t('team.textContact')}<br />
          {t('team.textContact2')}
        </p>
        <div className={style.btnContact}>
          <a href="https://wa.me/5493425543308" target="_blank" rel="noopener noreferrer">
            <button>{t('team.button')}</button>
            <img src="./WhatsAppBlanco.webp" alt="WhatsApp" />
          </a>
        </div>
      </div>

    </div>
  );
}

export default Team;