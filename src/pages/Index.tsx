import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Handle hash navigation when component mounts
    const hash = window.location.hash;
    if (hash) {
      const elementId = hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 1000); // Wait for animations to complete
    }
  }, []);

  return (
    <>
      <SEOHead 
        title="A Hora da Chipa | Chipas Paraguaias e Pão de Queijo Artesanal em Cuiabá"
        description="Chipas tradicionais paraguaias, pão de queijo mineiro e produtos congelados artesanais em Cuiabá. Sabor autêntico, qualidade garantida. Peça já seu delivery!"
        keywords="chipa paraguaia, pão de queijo, Cuiabá, artesanal, delivery, congelados, tradicional, mineiro, goiano, biscoito"
      />
      <motion.div 
        className="min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
      <Navigation />
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <HeroSection />
      </motion.div>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <MenuSection />
      </motion.div>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <AboutSection />
      </motion.div>
      <Footer />
      <WhatsAppFloat />
      </motion.div>
    </>
  );
};

export default Index;
