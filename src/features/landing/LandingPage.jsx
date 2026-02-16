import "../../styles/landing.css";
import LandingHeader from "./components/LandingHeader";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import HowItWorksSection from "./components/HowItWorksSection";
import CTASection from "./components/CTASection";
import LandingFooter from "./components/LandingFooter";

const LandingPage = () => {
  return (
    <div className="landing-container">
      <LandingHeader />

      <main className="flex-grow-1">
        <div className="container">
          <HeroSection />
          <FeaturesSection />
          <StatsSection />
          <HowItWorksSection />
          <CTASection />
        </div>
      </main>

      <LandingFooter />
    </div>
  );
};

export default LandingPage;
