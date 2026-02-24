import Header from "@/app/_components/Header/Header";
import Hero from "@/app/_components/Hero/Hero";
import CoreFeatures from "@/app/_components/CoreFeatures/CoreFeatures";
import FeatureShowcase from "@/app/_components/FeatureShowcase/FeatureShowcase";
import Screenshots from "@/app/_components/Screenshots/Screenshots";
import Pricing from "@/app/_components/Pricing/Pricing";
import DownloadCTA from "@/app/_components/DownloadCTA/DownloadCTA";
import Footer from "@/app/_components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CoreFeatures />
        <FeatureShowcase />
        <Screenshots />
        <Pricing />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}
