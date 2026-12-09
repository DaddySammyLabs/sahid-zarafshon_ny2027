import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  ExternalLink,
  Sparkles,
  Snowflake,
} from "lucide-react";

import styles from "./Location.module.css";

const googleMapsUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3066.7626020365574!2d64.42687597607837!3d39.76172010394903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f50060e65993cd5%3A0xc87beaf40e4b8e2a!2sAllama%20Muhammad%20Iqbal%20Street%2C%207%2C%20Bukhara%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1624271234567!5m2!1sen!2s";

const yandexMapsUrl =
  "https://yandex.com/maps/?ol=geo&text=Allama%20Muhammad%20Iqbal%20Street,%207&sll=64.426876,39.761720&sspn=0.006337,0.008211";

function Location({ t }) {
  return (
    <section className={styles.location} id="location">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.eyebrow}>
            <span />
            {t.location.label}
            <span />
          </div>

          <Snowflake className={styles.snowflake} />

          <h2>{t.location.title}</h2>

          <div className={styles.divider}>
            <span />
            <Sparkles size={19} />
            <span />
          </div>

          <p>{t.location.subtitle}</p>
        </motion.div>

        <motion.div
          className={styles.locationCard}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.mapWrapper}>
            <iframe
              src={googleMapsUrl}
              title="Sahid Zarafshon Hotel location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className={styles.info}>
            <div className={styles.hotelIcon}>
              <MapPin size={25} />
            </div>

            <span className={styles.hotelLabel}>SAHID ZARAFSHON HOTEL</span>

            <h3>{t.location.hotelName}</h3>

            <p className={styles.address}>{t.location.address}</p>

            <div className={styles.goldLine} />

            <div className={styles.eventInfo}>
              <div>
                <span>{t.location.dateLabel}</span>
                <strong>{t.location.date}</strong>
              </div>

              <div>
                <span>{t.location.timeLabel}</span>
                <strong>{t.location.time}</strong>
              </div>
            </div>

            <a
              href={yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapButton}
            >
              <Navigation size={18} />
              {t.location.yandex}
              <ExternalLink size={15} />
            </a>
          </div>
        </motion.div>

        <div className={styles.bottomText}>
          <Sparkles size={17} />
          <span>{t.location.footer}</span>
          <Sparkles size={17} />
        </div>
      </div>
    </section>
  );
}

export default Location;
