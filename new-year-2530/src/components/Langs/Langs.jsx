import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, ChevronDown } from "lucide-react";

import LanguageModal from "../LanguageModal/LanguageModal";
import styles from "./Langs.module.css";

const flags = {
  ru: "🇷🇺",
  uz: "🇺🇿",
  en: "🇬🇧",
};

function Langs({ lang, changeLanguage }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        className={styles.langButton}
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Выбрать язык"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Globe size={17} />
        <span>
          {flags[lang]} {lang.toUpperCase()}
        </span>
        <ChevronDown size={15} />
      </motion.button>

      <LanguageModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        lang={lang}
        onChange={changeLanguage}
      />
    </>
  );
}

export default Langs;
