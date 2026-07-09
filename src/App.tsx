import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import GetStartedModal from "./components/GetStartedModal";

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onGetStarted={() => setModalOpen(true)} />
      <main>
        <Hero onGetStarted={() => setModalOpen(true)} />
        <Solutions />
        <WhyChooseUs />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <GetStartedModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

export default App;
