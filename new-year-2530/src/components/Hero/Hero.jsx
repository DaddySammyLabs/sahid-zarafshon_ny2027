import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import heroImage from "../../assets/hero.jpeg";
import styles from "./Hero.module.css";

function Hero({ t }) {
  return (
    <section className={styles.hero} id="home">
      {/* Background image */}
      <motion.div
        className={styles.background}
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 15,
          ease: "linear",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        <img src={heroImage} alt="Новогодняя сказка Sahid Zarafshon" />
      </motion.div>

      <div className={styles.overlay} />

      {/* Decorative elements */}
      <div className={styles.decorations} aria-hidden="true">
        <Sparkles className={styles.starOne} />
        <Sparkles className={styles.starTwo} />
        <span className={styles.starThree}>✦</span>
        <span className={styles.starFour}>✧</span>
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 45 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className={styles.topLabel}>
          <span className={styles.labelLine} />
          <span>{t.hero.eyebrow}</span>
          <span className={styles.labelLine} />
        </div>

        <div className={styles.snowIcon}>❄</div>

        <p className={styles.date}>
          {t.hero.date} <span>·</span> {t.hero.time}
        </p>

        <h1 className={styles.title}>{t.hero.title}</h1>

        <div className={styles.divider}>
          <span />
          <Sparkles size={20} />
          <span />
        </div>

        <p className={styles.subtitle}>{t.hero.subtitle}</p>

        <motion.a
          href="tel:+998956050005"
          className={styles.button}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          {t.hero.button}
          <ArrowUpRight size={19} />
        </motion.a>

        <div className={styles.scroll}>
          <span>{t.hero.scroll}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </div>
      </motion.div>

      <div className={styles.bottomText}>
        SAHID ZARAFSHON HOTEL
        <span>✦</span>
        NEW YEAR FAIRYTALE
      </div>
    </section>
  );
}

export default Hero;
