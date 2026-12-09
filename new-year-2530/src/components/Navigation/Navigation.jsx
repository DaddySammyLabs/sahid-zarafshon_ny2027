import { motion } from "framer-motion";
import { House, Snowflake, Gift, Images, MapPin } from "lucide-react";

import styles from "./Navigation.module.css";

const navItems = [
  { id: "home", icon: House, key: "home" },
  { id: "about", icon: Snowflake, key: "about" },
  { id: "program", icon: Gift, key: "program" },
  { id: "gallery", icon: Images, key: "gallery" },
  { id: "location", icon: MapPin, key: "location" },
];

function Navigation({ activeSection, navigateTo, t }) {
  return (
    <motion.nav
      className={styles.navigation}
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5 }}
      aria-label="Основная навигация"
    >
      <div className={styles.inner}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;

          return (
            <button
              key={item.id}
              className={`${styles.navItem} ${active ? styles.active : ""}`}
              onClick={() => navigateTo(item.id)}
              aria-label={t.navigation[item.key]}
              aria-current={active ? "location" : undefined}
            >
              <span className={styles.iconWrapper}>
                {active && (
                  <motion.span
                    className={styles.activeBackground}
                    layoutId="navigation-active"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <Icon
                  size={21}
                  strokeWidth={active ? 2.3 : 1.7}
                  className={styles.icon}
                />
              </span>

              <span className={styles.label}>{t.navigation[item.key]}</span>
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}

export default Navigation;

// new

// import { motion } from "framer-motion";
// import {
//   House,
//   Snowflake,
//   Gift,
//   Images,
//   MapPin
// } from "lucide-react";

// import styles from "./Navigation.module.css";

// const navItems = [
//   { id: "home", icon: House, key: "home" },
//   { id: "about", icon: Snowflake, key: "about" },
//   { id: "program", icon: Gift, key: "program" },
//   { id: "gallery", icon: Images, key: "gallery" },
//   { id: "location", icon: MapPin, key: "location" }
// ];

// function Navigation({ activeSection, navigateTo, t }) {
//   return (
//     <nav
//       className={styles.navigation}
//       aria-label="Основная навигация"
//     >
//       <motion.div
//         className={styles.inner}
//         initial={{ opacity: 0, y: 80 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7, delay: 0.5 }}
//       >
//         {navItems.map((item) => {
//           const Icon = item.icon;
//           const active = activeSection === item.id;

//           return (
//             <button
//               key={item.id}
//               className={`${styles.navItem} ${
//                 active ? styles.active : ""
//               }`}
//               onClick={() => navigateTo(item.id)}
//               aria-label={t.navigation[item.key]}
//               aria-current={active ? "location" : undefined}
//             >
//               <span className={styles.iconWrapper}>
//                 {active && (
//                   <motion.span
//                     className={styles.activeBackground}
//                     layoutId="navigation-active"
//                     transition={{
//                       type: "spring",
//                       stiffness: 350,
//                       damping: 30
//                     }}
//                   />
//                 )}

//                 <Icon size={21} className={styles.icon} />
//               </span>

//               <span className={styles.label}>
//                 {t.navigation[item.key]}
//               </span>
//             </button>
//           );
//         })}
//       </motion.div>
//     </nav>
//   );
// }

// export default Navigation;
