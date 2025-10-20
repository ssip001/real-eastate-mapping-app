import Header from "./components/Header";
// import FAQ from "./components/landing/FAQ";
import HeroSection from "./components/landing/HeroSection";
import FeatureSection from "./components/landing/FeatureSection";
import REITSection from "./components/landing/REITSection";
import TransactionSection from "./components/landing/TransactionSection";
import CTASection from "./components/landing/CTASection";
import NewsletterSection from "./components/landing/NewsletterSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header isAuthenticated={true}/>
      <HeroSection />
      <FeatureSection />
      <REITSection />
      <TransactionSection />
      {/* <FAQ /> */}
      <CTASection />
      <NewsletterSection />
      <Footer />
    </>
  );
}
