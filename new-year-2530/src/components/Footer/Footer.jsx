import { motion } from "framer-motion";
import {
  Snowflake,
  Sparkles,
  Phone,
  MapPin,
  Instagram,
  ArrowUp,
  Heart,
} from "lucide-react";

import styles from "./Footer.module.css";

function Footer({ t }) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.snowDecor}>
        <Snowflake className={styles.snowOne} />
        <Snowflake className={styles.snowTwo} />
        <Sparkles className={styles.sparkOne} />
        <Sparkles className={styles.sparkTwo} />
      </div>

      <div className={styles.container}>
        <motion.div
          className={styles.main}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.logo}>
            <Snowflake size={35} />
            <span>SAHID</span>
            <strong>ZARAFSHON</strong>
          </div>

          <h2>{t.footer.title}</h2>

          <p>{t.footer.subtitle}</p>

          <div className={styles.divider}>
            <span />
            <Sparkles size={20} />
            <span />
          </div>

          <div className={styles.contacts}>
            <a href="tel:+998956050005">
              <Phone size={17} />
              +998 95 605 00 05
            </a>

            <a
              href="https://www.google.com/maps?q=39.761720,64.426876"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={17} />
              Sahid Zarafshon Hotel
            </a>
          </div>

          <div className={styles.socials}>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>

          <motion.button
            className={styles.topButton}
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Наверх"
          >
            <ArrowUp size={21} />
          </motion.button>
        </motion.div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Sahid Zarafshon Hotel</span>

          <span className={styles.madeWith}>
            {t.footer.madeWith} <Heart size={13} fill="currentColor" />
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
