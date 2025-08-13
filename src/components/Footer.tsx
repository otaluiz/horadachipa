import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/horadachipa.34" },
  ];

  return (
    <footer className="bg-brand-black text-brand-yellow py-6 sm:py-8">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <img 
              src="logo/logo.webp" 
              alt="Logo da Hora da Chipa - chipas e pão de queijo artesanais" 
              width="60" height="60"
              className="h-8 sm:h-10 md:h-12 w-auto"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col sm:flex-row md:flex-row items-center gap-4 sm:gap-6">
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-white/70 hover:text-brand-yellow transition-colors duration-300 hover:scale-110 transform"
                    aria-label={social.name}
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
            <div className="text-center md:text-right">
              <p className="text-brand-white/80 mb-1 sm:mb-2 text-sm sm:text-base">
                © 2024 A Hora da Chipa. Todos os direitos reservados.
              </p>
              <p className="text-brand-white/60 text-xs sm:text-sm">
                Feito com ❤️ para levar o melhor sabor até você
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;