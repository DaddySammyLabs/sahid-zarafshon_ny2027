import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Sparkles, Snowflake } from "lucide-react";

import useVideo from "../../hooks/useVideo";
import styles from "./VideoSection.module.css";

function VideoSection({ t, videoUrl = "/videos/new_year.mp4" }) {
  const { isOpen, openVideo, closeVideo } = useVideo();

  return (
    <section className={styles.videoSection} id="video">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className={styles.eyebrow}>
            <span />
            {t.video.label}
            <span />
          </div>

          <Snowflake className={styles.snowflake} />

          <h2>{t.video.title}</h2>

          <div className={styles.divider}>
            <span />
            <Sparkles size={19} />
            <span />
          </div>

          <p>{t.video.subtitle}</p>
        </motion.div>

        <motion.div
          className={styles.videoCard}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            className={styles.poster}
            src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1600&q=90"
            alt="Волшебная новогодняя атмосфера"
            loading="lazy"
          />

          <div className={styles.overlay} />

          <div className={styles.videoContent}>
            <span className={styles.videoEyebrow}>SAHID ZARAFSHON HOTEL</span>

            <h3>{t.video.bannerTitle}</h3>

            <p>{t.video.bannerText}</p>

            <motion.button
              className={styles.playButton}
              onClick={openVideo}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              aria-label={t.video.play}
            >
              <Play size={29} fill="currentColor" />
            </motion.button>

            <span className={styles.playLabel}>{t.video.play}</span>
          </div>

          <div className={styles.cornerDecoration}>✦</div>
        </motion.div>

        <div className={styles.bottomText}>
          <Sparkles size={17} />
          <span>{t.video.footer}</span>
          <Sparkles size={17} />
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeVideo}
          >
            <button
              className={styles.closeButton}
              onClick={closeVideo}
              aria-label="Закрыть видео"
            >
              <X size={25} />
            </button>

            <motion.div
              className={styles.player}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              {videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className={styles.video}
                />
              ) : (
                <div className={styles.emptyVideo}>
                  <Snowflake size={45} />
                  <h3>{t.video.comingSoon}</h3>
                  <p>{t.video.comingSoonText}</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default VideoSection;
