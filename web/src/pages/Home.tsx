import { useState } from "react";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import DemoModal from "../components/ui/DemoModal";
import Features from "../sections/Features";
import Hero from "../sections/Hero";
import HowItWorks from "../sections/HowItWorks";

function Home() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background-main text-text-primary">
      <Navbar />
      <main className="flex-1">
        <Hero onWatchDemo={() => setDemoOpen(true)} />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}

export default Home;
