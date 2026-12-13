import Hero from "@/components/sections/Hero";
import WhyUs from "@/components/sections/WhyUs";
import Services from "@/components/sections/Services";
import Destinations from "@/components/sections/Destinations";
import StatsBand from "@/components/sections/StatsBand";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/layout/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Kalucha Travels",
  url: "https://www.kaluchatravels.com/",
  logo: "https://www.kaluchatravels.com/favicon.ico", // replace with a real logo URL, ideally 112x112+ PNG
  email: "info@kaluchatravels.com",
  telephone: "+91-92160-44112",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mandi Road, Gandhi Chowk, Sharki",
    addressLocality: "Phagwara",
    addressRegion: "Punjab",
    postalCode: "144401",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/kaluchatravels/",
    "https://www.instagram.com/kalucha_travels/",
    "https://www.linkedin.com/company/kalucha-travels/",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main>
      <Hero />
      <WhyUs />
      <Services />
      <Destinations />
      <StatsBand />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
    </>
  );
}