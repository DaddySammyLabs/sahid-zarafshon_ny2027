import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import styles from "./Gallery.module.css";

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1200&q=85",
    alt: "Волшебная новогодняя ёлка",
    className: "large",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900&q=85",
    alt: "Зимняя новогодняя сказка",
    className: "small",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=900&q=85",
    alt: "Праздничное оформление",
    className: "small",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1200&q=85",
    alt: "Новогодние подарки",
    className: "medium",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=900&q=85",
    alt: "Рождественские огни",
    className: "medium",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1545608444-f045a6db6133?w=900&q=85",
    alt: "Новогодний декор",
    className: "small",
  },
];

function Gallery({ t }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeGallery = () => setSelectedIndex(null);

  const showNext = (event) => {
    event.stopPropagation();

    setSelectedIndex((current) => (current + 1) % photos.length);
  };

  const showPrevious = (event) => {
    event.stopPropagation();

    setSelectedIndex(
      (current) => (current - 1 + photos.length) % photos.length,
    );
  };

  return (
    <section className={styles.gallery} id="gallery">
      <div className={styles.container}>
        <motion.div
          className={styles.heading}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className={styles.eyebrow}>
            <span />
            {t.gallery.label}
            <span />
          </div>

          <div className={styles.snowflake}>❄</div>

          <h2>{t.gallery.title}</h2>

          <div className={styles.divider}>
            <span />
            <Sparkles size={19} />
            <span />
          </div>

          <p>{t.gallery.subtitle}</p>
        </motion.div>

        <div className={styles.grid}>
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              className={`${styles.photo} ${styles[photo.className]}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              whileHover={{ scale: 1.025 }}
              onClick={() => setSelectedIndex(index)}
              aria-label={`${t.gallery.openPhoto} ${index + 1}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />

              <span className={styles.photoOverlay}>
                <Sparkles size={25} />
              </span>
            </motion.button>
          ))}
        </div>

        <div className={styles.bottomText}>
          <Sparkles size={18} />
          <span>{t.gallery.footer}</span>
          <Sparkles size={18} />
        </div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
          >
            <button
              className={styles.closeButton}
              onClick={closeGallery}
              aria-label="Close"
            >
              <X size={25} />
            </button>

            <button
              className={`${styles.arrow} ${styles.previous}`}
              onClick={showPrevious}
              aria-label="Previous photo"
            >
              <ChevronLeft size={30} />
            </button>

            <motion.img
              key={photos[selectedIndex].id}
              src={photos[selectedIndex].src}
              alt={photos[selectedIndex].alt}
              className={styles.fullImage}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(event) => event.stopPropagation()}
            />

            <button
              className={`${styles.arrow} ${styles.next}`}
              onClick={showNext}
              aria-label="Next photo"
            >
              <ChevronRight size={30} />
            </button>

            <div className={styles.counter}>
              {selectedIndex + 1} / {photos.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery;
