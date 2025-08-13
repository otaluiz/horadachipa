import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";


const Navigation = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  
  const scrollToSection = (sectionId: string) => {
    // Check if we're on the homepage
    if (window.location.pathname === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // Navigate to homepage with hash
      navigate(`/#${sectionId}`);
    }
    // Close mobile menu after navigation
    setIsMenuOpen(false);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-brand-black/10">
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => scrollToSection("hero")} 
            className="outline-none focus:outline-none"
          >
            <img 
              src="logo/logo.webp" 
              alt="Logo da Hora da Chipa - chipas e pão de queijo artesanais" 
              width="60" height="60"
              className="h-8 sm:h-10 md:h-12 w-auto hover:opacity-80 transition-opacity duration-200"
              loading="eager"
            />
          </button>
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/")}
              className="text-brand-black hover:text-brand-yellow hover:bg-brand-yellow/10 text-sm lg:text-base px-3 lg:px-4"
            >
              Início
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("produtos")}
              className="text-brand-black hover:text-brand-yellow hover:bg-brand-yellow/10 text-sm lg:text-base px-3 lg:px-4"
            >
              Produtos
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate("/congelados")}
              className="text-brand-black hover:text-brand-yellow hover:bg-brand-yellow/10 text-sm lg:text-base px-3 lg:px-4"
            >
              Congelados
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => scrollToSection("sobre")}
              className="text-brand-black hover:text-brand-yellow hover:bg-brand-yellow/10 text-sm lg:text-base px-3 lg:px-4"
            >
              Sobre Nós
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate("/contato")}
              className="text-brand-black hover:text-brand-yellow hover:bg-brand-yellow/10 text-sm lg:text-base px-3 lg:px-4"
            >
              Contato
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-brand-black hover:text-brand-yellow hover:bg-brand-yellow/10 p-2"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {/* Mobile menu animado e estilizado */}
        <div
          className={`md:hidden fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
            isMenuOpen && isMobile
              ? 'translate-y-0 opacity-100 pointer-events-auto'
              : '-translate-y-8 opacity-0 pointer-events-none'
          }`}
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)'
          }}
        >
          <div className="mx-2 mt-16 rounded-2xl bg-background/95 border border-brand-yellow/30 shadow-2xl p-4 flex flex-col gap-2 animate-fade-in-down">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleNavigation("/")}
              className="w-full justify-start text-brand-black text-base font-semibold py-3 px-4 rounded-xl hover:text-brand-yellow hover:bg-brand-yellow/10 transition-colors duration-200"
              >🏠 Início
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("produtos")}
              className="w-full justify-start text-brand-black text-base font-semibold py-3 px-4 rounded-xl hover:text-brand-yellow hover:bg-brand-yellow/10 transition-colors duration-200"
              >🥖 Produtos
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleNavigation("/congelados")}
              className="w-full justify-start text-brand-black text-base font-semibold py-3 px-4 rounded-xl hover:text-brand-yellow hover:bg-brand-yellow/10 transition-colors duration-200"
              >❄️ Congelados
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("sobre")}
              className="w-full justify-start text-brand-black text-base font-semibold py-3 px-4 rounded-xl hover:text-brand-yellow hover:bg-brand-yellow/10 transition-colors duration-200"
              >ℹ️ Sobre Nós
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleNavigation("/contato")}
              className="w-full justify-start text-brand-black text-base font-semibold py-3 px-4 rounded-xl hover:text-brand-yellow hover:bg-brand-yellow/10 transition-colors duration-200"
              >📞 Contato
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;