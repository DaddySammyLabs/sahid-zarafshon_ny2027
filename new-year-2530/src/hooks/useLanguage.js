import { useState } from "react";
import texts from "../locales/texts";

export default function useLanguage() {
  const [lang, setLang] = useState("ru");
  const [isOpen, setIsOpen] = useState(false);

  const changeLanguage = (newLang) => {
    if (!texts[newLang]) return;

    setLang(newLang);
    setIsOpen(false);
  };

  return {
    lang,
    t: texts[lang],
    isOpen,
    setIsOpen,
    changeLanguage,
  };
}
