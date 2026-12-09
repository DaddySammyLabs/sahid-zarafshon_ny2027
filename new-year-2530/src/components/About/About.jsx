import { motion } from "framer-motion";
import { Sparkles, Snowflake, Star } from "lucide-react";

import styles from "./About.module.css";

const photoVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    x: -40,
  },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      delay: 0.2,
    },
  },
};

function About({ t }) {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <motion.div
          className={styles.imageSide}
          variants={photoVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className={styles.imageFrame}>
            <img
              src="/images/nyear_about.jpeg"
              alt="Волшебная зимняя новогодняя атмосфера"
              loading="lazy"
            />

            <div className={styles.imageOverlay} />

            <div className={styles.imageCaption}>
              <Sparkles size={17} />
              <span>NEW YEAR MAGIC</span>
            </div>
          </div>

          <div className={styles.floatingBadge}>
            <Snowflake size={25} />
            <span>Зима</span>
            <strong>2026</strong>
          </div>

          <Star className={styles.star} />
        </motion.div>

        <motion.div
          className={styles.textSide}
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className={styles.eyebrow}>
            <span />
            {t.about.label}
            <span />
          </div>

          <div className={styles.decorativeSnow}>❄</div>

          <h2 className={styles.title}>{t.about.title}</h2>

          <div className={styles.goldDivider}>
            <span />
            <Sparkles size={19} />
            <span />
          </div>

          <p className={styles.description}>{t.about.description}</p>

          <p className={styles.additionalText}>{t.about.text}</p>

          <div className={styles.bottomDecoration}>
            <Snowflake size={18} />
            <span>SAHID ZARAFSHON HOTEL</span>
            <Snowflake size={18} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
