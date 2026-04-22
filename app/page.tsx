import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Tokenomics from "@/components/Tokenomics";
import LiveActivity from "@/components/LiveActivity";
import NetworkSpecs from "@/components/NetworkSpecs";
import Roadmap from "@/components/Roadmap";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main className="flex-grow flex flex-col pt-16">
        {/* Core Hero Area */}
        <Hero />
        
        {/* H1 - Built for Real World */}
        <Features />

        {/* H2 - Tokenomics */}
        <Tokenomics />

        {/* H3 - Live Network */}
        <LiveActivity />

        {/* Following sections to complete the page flow */}
        {/* Network Specifications */}
        <NetworkSpecs />
        
        {/* Roadmap */}
        <Roadmap />
        
        {/* Call to Action */}
        <CTA />
      </main>
      
      <Footer />
    </div>
  );
}
