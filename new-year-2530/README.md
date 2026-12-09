# ❄️ New Year Celebration — Sahid Zarafshon 2027

A premium, multilingual landing page for the New Year children's celebration at **Sahid Zarafshon Hotel**, Bukhara, Uzbekistan.

Built with React and Vite, featuring elegant emerald green and gold aesthetics, smooth animations, responsive layouts, and multilingual support.

## 🚀 Live Demo

**Live Demo**: [New Year 2027 URL](https://new-year-2530.vercel.app/)

Repository: [GitHub repository URL](https://github.com/DaddySammyLabs/sahid-zarafshon_ny2027)

## 📸 Preview

![SZ New Year 2027 - Hero](src/assets/images/new_year2027.png)
![SZ New Year 2027 - Program](src/assets/images/new_year20271.png)
![SZ New Year 2027 - VideoNavigation](src/assets/images/new_year20272.png)
![SZ New Year 2027 - Booking](src/assets/images/new_year20273.png)

## ✨ Features

- 🎄 Premium Christmas and New Year design
- 📱 Fully responsive — mobile, tablet, and desktop
- 🌍 Multilingual support: Russian, Uzbek, and English
- 🎨 Dark emerald green and gold color palette
- 🎬 Video presentation with modal player
- 🗺️ Google Maps integration
- 📍 Yandex Maps navigation
- 📞 Direct phone booking
- 💬 WhatsApp contact
- ✨ Smooth animations with Framer Motion
- 🧭 Fixed bottom navigation
- 🎁 Interactive program sections

## 🛠️ Tech Stack

- React
- Vite
- JavaScript (ES6+)
- CSS Modules
- Framer Motion
- Lucide React

## 📁 Project Structure

```

new-year/
│
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── robots.txt
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero.jpg
│   │   │   ├── about.jpg
│   │   │   ├── video-cover.jpg
│   │   │   └── logo.png
│   │   │
│   │   └── videos/
│   │       └── new-year.mp4
│   │
│   ├── components/
│   │   │
│   ├── Snowfall/
│   │   ├── Snowfall.jsx
│   │   └── Snowfall.module.css
│   │   │
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.module.css
│   │   │
│   │   ├── Navigation/
│   │   │   ├── Navigation.jsx
│   │   │   └── Navigation.module.css
│   │   │
│   │   ├── LanguageModal/
│   │   │   ├── LanguageModal.jsx
│   │   │   └── LanguageModal.module.css
│   │   │
│   │   ├── Program/
│   │   │   ├── Program.jsx
│   │   │   └── Program.module.css
│   │   │
│   │   ├── About/
│   │   │   ├── About.jsx
│   │   │   └── About.module.css
│   │   │
│   │   ├── VideoSection/
│   │   │   ├── VideoSection.jsx
│   │   │   └── VideoSection.module.css
│   │   │
│   │   ├── Location/
│   │   │   ├── Location.jsx
│   │   │   └── Location.module.css
│   │   │
│   │   └── Booking/
│   │       ├── Booking.jsx
│   │       └── Booking.module.css
│   │
│   ├── hooks/
│   │   ├── useLanguage.js
│   │   └── useNavigation.js
│   │
│   ├── locales/
│   │   ├── texts.js
│   │   ├── ruTexts.js
│   │   ├── uzTexts.js
│   │   └── enTexts.js
│   │
│   ├── pages/
│   │   └── Home.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── .gitignore


```

### Colors

- #DDF4FF Основной фон сайта, зимняя атмосфера. - Ледяной голубой
- #A9E1FA Карточки, декоративные элементы. - Небесно-голубой
- #FFFFFF Основные блоки, снежные поверхности. - Снежно-белый
- #C6283D Дед Мороз, кнопки, праздничные акценты. - Праздничный красный
- #E9B957 Звёзды, сияние, разделители. - Золотой
- #254A70 Заголовки и основной текст. - Сказочный синий
- #FFE9E9 Дополнительный детский акцент. - Нежно-розовый
- #DDF2D9 Декор, ёлочки и праздничные детали. - Ёлочный мятный

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd new-year
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install additional libraries

```bash
npm install lucide-react framer-motion
```

### 4. Start development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

### 6. Preview production build

```bash
npm run preview
```

## 🌍 Language Support

The website supports three languages:

| Language | Code |
| -------- | ---- |
| Russian  | RU   |
| Uzbek    | UZ   |
| English  | EN   |

Translations are managed inside the `src/locales/` directory.

```javascript
const texts = {
  ru: ruTexts,
  uz: uzTexts,
  en: enTexts,
};

export default texts;
```

Language switching is handled through a custom React Hook.

## 🎨 Design System

| Property      | Value            |
| ------------- | ---------------- |
| Primary Green | `#10251e`        |
| Light Green   | `#1b382c`        |
| Gold          | `#d6b36a`        |
| Light Gold    | `#ead5a3`        |
| Cream         | `#f5f0e5`        |
| Font          | DM Sans          |
| Heading Font  | Playfair Display |

## 🎉 Event Information

**Event:** New Year Children's Celebration

**Venue:** Sahid Zarafshon Hotel

**Location:** Allama Muhammad Iqbal Street, 7, Bukhara, Uzbekistan

**Dates:** December 25–30

**Time:** 12:00

**Booking Phone:** +998 95 605 00 05

## 🗺️ Location

- [Google Maps](https://www.google.com/maps?q=39.761720,64.426876)
- [Yandex Maps](https://yandex.com/maps/?ol=geo&text=Allama%20Muhammad%20Iqbal%20Street,%207&sll=64.426876,39.761720&sspn=0.006337,0.008211)

## 📱 Responsive Design

Optimized for:

- iPhone and Android smartphones
- Tablets
- MacBook and desktop screens

## 📦 Deployment

The project can be deployed using:

- Vercel
- Netlify
- Any static hosting provider supporting Vite builds

Build command:

```bash
npm run build
```

Output directory:

```text
dist/
```

## 👨‍💻 Development

The project follows a component-based architecture.

- Each section has its own React component.
- Component styles are separated using CSS Modules.
- Shared logic is organized in custom Hooks.
- All translations are stored separately.
- The Home page combines all website sections.

## 📄 License

This project was developed for Sahid Zarafshon Hotel.

All rights reserved.

---

**Made with ❤️ for Sahid Zarafshon Hotel — Bukhara, Uzbekistan.**
