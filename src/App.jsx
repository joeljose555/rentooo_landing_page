import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryStrip from "./components/CategoryStrip";
import HowItWorks from "./components/HowItWorks";
import LocationFeature from "./components/LocationFeature";
import WaitlistBanner from "./components/WaitlistBanner";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <div className="grain bg-surface-black font-body text-text-white">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <CategoryStrip />
        <HowItWorks />
        <LocationFeature />
        <WaitlistBanner />
      </main>
      <Footer />
    </div>
  );
}
