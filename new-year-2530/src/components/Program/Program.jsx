import { motion } from "framer-motion";
import { Sparkles, Music2, Utensils, Gift, Star } from "lucide-react";

import styles from "./Program.module.css";

const programIcons = [Sparkles, Music2, Utensils, Gift];

const programImages = [
  "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900&q=85",
  "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=900&q=85",
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85",
  "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900&q=85",
];

function Program({ t }) {
  return (
    <section className={styles.program} id="program">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.eyebrow}>
            <span />
            {t.program.label}
            <span />
          </div>

          <div className={styles.snowflake}>❄</div>

          <h2>{t.program.title}</h2>

          <div className={styles.divider}>
            <span />
            <Star size={19} />
            <span />
          </div>

          <p>{t.program.subtitle}</p>
        </motion.div>

        <div className={styles.grid}>
          {t.program.items.map((item, index) => {
            const Icon = programIcons[index];

            return (
              <motion.article
                key={item.number}
                className={styles.card}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -9 }}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={programImages[index]}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className={styles.imageGradient} />

                  <span className={styles.number}>{item.number}</span>

                  <div className={styles.iconBadge}>
                    <Icon size={22} />
                  </div>
                </div>

                <div className={styles.cardContent}>
                  <div className={styles.cardDecoration}>
                    <span />
                    <Sparkles size={14} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className={styles.cardBottom}>
                    <span>SAHID ZARAFSHON</span>
                    <Star size={14} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className={styles.bottomText}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Sparkles size={19} />
          <span>Каждый момент наполнен волшебством</span>
          <Sparkles size={19} />
        </motion.div>
      </div>
    </section>
  );
}

export default Program;
