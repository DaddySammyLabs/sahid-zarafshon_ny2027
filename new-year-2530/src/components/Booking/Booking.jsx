import { motion } from "framer-motion";
import {
  Phone,
  CalendarDays,
  Clock,
  Gift,
  Sparkles,
  Snowflake,
  MessageCircle,
} from "lucide-react";

import styles from "./Booking.module.css";

const phoneNumber = "+998956050005";

function Booking({ t }) {
  return (
    <section className={styles.booking} id="booking">
      <div className={styles.container}>
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.decorTop}>
            <Snowflake size={35} />
            <Sparkles size={24} />
            <Snowflake size={35} />
          </div>

          <div className={styles.content}>
            <span className={styles.eyebrow}>SAHID ZARAFSHON HOTEL</span>

            <h2>{t.booking.title}</h2>

            <div className={styles.divider}>
              <span />
              <Gift size={22} />
              <span />
            </div>

            <p className={styles.description}>{t.booking.subtitle}</p>

            <div className={styles.details}>
              <div className={styles.detail}>
                <CalendarDays size={23} />
                <div>
                  <span>{t.booking.dateLabel}</span>
                  <strong>{t.booking.date}</strong>
                </div>
              </div>

              <div className={styles.detail}>
                <Clock size={23} />
                <div>
                  <span>{t.booking.timeLabel}</span>
                  <strong>{t.booking.time}</strong>
                </div>
              </div>
            </div>

            <div className={styles.phoneLabel}>{t.booking.phoneLabel}</div>

            <a href={`tel:${phoneNumber}`} className={styles.phone}>
              <Phone size={20} />
              +998 95 605 00 05
            </a>

            <div className={styles.buttons}>
              <a href={`tel:${phoneNumber}`} className={styles.callButton}>
                <Phone size={18} />
                {t.booking.call}
              </a>

              <a
                href={`https://wa.me/${phoneNumber.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>

            <div className={styles.footerText}>{t.booking.footer}</div>
          </div>

          <div className={styles.decorBottom}>
            <Sparkles size={20} />
            <span>✦</span>
            <Sparkles size={20} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Booking;
