import useLanguage from "../hooks/useLanguage";
import useNavigation from "../hooks/useNavigation";

import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Snowfall from "@/components/Snowfall/Snowfall";
import Langs from "@/components/Langs/Langs";
import Navigation from "@/components/Navigation/Navigation";
import Program from "@/components/Program/Program";
import Gallery from "@/components/Gallery/Gallery";
import VideoSection from "@/components/VideoSection/VideoSection";
import Location from "@/components/Location/Location";
import Booking from "@/components/Booking/Booking";
import Footer from "@/components/Footer/Footer";

function Home() {
  const { t, lang, changeLanguage } = useLanguage();
  Program;
  const { activeSection, navigateTo } = useNavigation();

  return (
    <main>
      <Snowfall />

      <Langs lang={lang} changeLanguage={changeLanguage} />

      <Hero t={t} />
      <About t={t} />
      {/* <Navigation activeSection={activeSection} navigateTo={navigateTo} t={t} />
      <Program t={t} />
      <Gallery t={t} />
      <VideoSection t={t} />
      <Location t={t} />
      <Booking t={t} />
      <Footer t={t} /> */}

      <Program t={t} />
      <Gallery t={t} />
      <VideoSection t={t} />
      <Location t={t} />
      <Booking t={t} />

      <Footer t={t} />

      <Navigation activeSection={activeSection} navigateTo={navigateTo} t={t} />
    </main>
  );
}

export default Home;
