import { AnimatePresence, motion } from "framer-motion";
import { Check, X, Languages } from "lucide-react";
import styles from "./LanguageModal.module.css";

const languages = [
  {
    code: "ru",
    flag: "🇷🇺",
    name: "Русский",
    native: "Русский язык",
  },
  {
    code: "uz",
    flag: "🇺🇿",
    name: "O'zbekcha",
    native: "O‘zbek tili",
  },
  {
    code: "en",
    flag: "🇬🇧",
    name: "English",
    native: "English language",
  },
];

function LanguageModal({ isOpen, onClose, lang, onChange }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, scale: 0.88, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-title"
          >
            <button
              className={styles.close}
              onClick={onClose}
              aria-label="Закрыть"
            >
              <X size={20} />
            </button>

            <div className={styles.icon}>
              <Languages size={25} />
            </div>

            <p className={styles.eyebrow}>SAHID ZARAFSHON</p>

            <h2 id="language-title" className={styles.title}>
              Выберите язык
            </h2>

            <p className={styles.subtitle}>Choose your language</p>

            <div className={styles.languages}>
              {languages.map((item) => {
                const active = lang === item.code;

                return (
                  <button
                    key={item.code}
                    className={`${styles.language} ${
                      active ? styles.active : ""
                    }`}
                    onClick={() => onChange(item.code)}
                  >
                    <span className={styles.flag}>{item.flag}</span>

                    <span className={styles.languageInfo}>
                      <strong>{item.name}</strong>
                      <small>{item.native}</small>
                    </span>

                    {active && <Check className={styles.check} size={20} />}
                  </button>
                );
              })}
            </div>

            <div className={styles.footer}>✦ The magic begins here ✦</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LanguageModal;
