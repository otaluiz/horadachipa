import { Button } from "@/components/ui/button";
import { memo } from "react";

const HeroSection = () => {
  const scrollToCardapio = () => {
    const element = document.getElementById("produtos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-brand-yellow via-brand-yellow/90 to-brand-yellow/80 text-brand-black px-4">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <img 
            src="logo/logo.webp" 
            alt="Logo da Hora da Chipa - chipas e pão de queijo artesanais" 
            width="220" height="220"
            className="h-28 sm:h-36 md:h-44 lg:h-56 w-auto mx-auto mb-4 sm:mb-8"
            loading="eager"
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-brand-black drop-shadow-sm leading-tight">
            Chegou a hora da chipa!
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 text-brand-black/80 max-w-2xl mx-auto leading-relaxed px-4">
           Entregamos sabor e praticidade, tudo direto de um espaço aconchegante pertinho de você.
          </p>
          <Button 
            onClick={scrollToCardapio}
            size="lg"
            className="bg-brand-black text-brand-white hover:bg-brand-black/80 hover:shadow-2xl hover:shadow-brand-black/30 text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 rounded-full shadow-lg transition-all duration-500 hover:scale-110 font-bold border-2 border-brand-black hover:border-brand-white/20"
          >
            Ver Produtos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default memo(HeroSection);