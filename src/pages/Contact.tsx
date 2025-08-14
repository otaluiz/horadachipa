import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Clock, Mail, Instagram } from "lucide-react";
import { useNavigate } from "react-router-dom";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const openGoogleMaps = () => {
  window.open("https://maps.app.goo.gl/jMyDzTQcM9KQoSWb7", "_blank");
};

const openGoogleMaps2 = () => {
  window.open("https://maps.app.goo.gl/dxPFtRXxKj2xg6Zi8", "_blank");
};

const Contact = () => {
  const navigate = useNavigate();

  const openWhatsApp = () => {
    window.open("https://wa.me/65981217834?text=Olá! Gostaria de saber mais sobre as chipas da A Hora da Chipa!", "_blank");
  };

  const socialLinks = [
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/horadachipa.34" }
  ];

  return (
    <>
      <SEOHead 
        title="Contato | A Hora da Chipa - Localização e Horários em Cuiabá"
        description="Entre em contato com A Hora da Chipa. Endereços, telefones, horários de funcionamento e como chegar às nossas lojas em Cuiabá - MT."
        keywords="contato hora da chipa, endereço cuiabá, telefone, horário funcionamento, localização"
      />
      <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-8 sm:pb-12 bg-gradient-to-br from-brand-yellow/20 via-brand-yellow/10 to-brand-yellow/5">
        <div className="container mx-auto px-3 sm:px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black mb-4 sm:mb-6 drop-shadow-sm">
            Contato
          </h1>
          <p className="text-lg sm:text-xl text-brand-black/80 max-w-3xl mx-auto font-medium px-4">
            Entre em contato conosco ou venha nos conhecer !
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="max-w-4xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <Card className="border-2 border-brand-yellow/50 hover:shadow-xl transition-all duration-300">
                <CardHeader className="bg-gradient-to-r from-brand-yellow to-brand-yellow-bright">
                  <CardTitle className="text-xl sm:text-2xl text-brand-black flex items-center">
                    <Phone className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                    WhatsApp
                  </CardTitle>
                </CardHeader>
                  <CardContent className="flex flex-col items-center p-4 sm:p-6 space-y-4">
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base text-center">
                    Fale conosco no WhatsApp! <br />
                  </p>
                  <div className="w-full flex justify-center">
                    <Button
                      onClick={openWhatsApp}
                      className="w-full max-w-xs bg-green-600 hover:bg-green-700 text-white animate-pulse text-sm sm:text-base"
                    >
                      <Phone className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      WhatsApp
                    </Button>
                  </div>
                </CardContent>

              </Card>


            <Card className="border-2 border-brand-yellow/50 hover:shadow-xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-brand-yellow to-brand-yellow-bright">
                <CardTitle className="text-xl sm:text-2xl text-brand-black flex items-center">
                  <Clock className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                  Horário de Funcionamento
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-2">
                   <p className="text-brand-black/90 font-medium text-sm sm:text-base">📍 Av.Das torres:</p>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">Segunda à Sexta: 5:00 às 11:00 e 13:30 às 18:30</p>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">Sábado: 5:00 às 12:00</p>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">Domingo: 5:00 às 12:00</p>
                   <p className="text-brand-black/90 font-medium text-sm sm:text-base">📍 Av. Balneário Dr Meirelles:</p>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base"> Segunda à Sexta: 4:30 às 11:00 e 13:30 às 20:00</p>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">Sábado: 4:30 às 18:00</p>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">Domingo: 4:30 às 12:00</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-2 border-brand-yellow/50 hover:shadow-xl transition-shadow duration-300 mb-6 sm:mb-8">
            <CardHeader className="bg-gradient-to-r from-brand-yellow to-brand-yellow-bright">
              <CardTitle className="text-xl sm:text-2xl text-brand-black flex items-center">
                <MapPin className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                Localização
              </CardTitle>
            </CardHeader>

            <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">

              {/* Localização 1 */}
              <div className="text-center space-y-2">
                <p className="text-brand-black/90 font-medium leading-relaxed text-sm sm:text-base">
                  Avenida das Torres<br />
                  Cuiabá, Brazil – 78076-313
                </p>
                <button
                  onClick={() => window.open("https://maps.app.goo.gl/jMyDzTQcM9KQoSWb7", "_blank")}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-3 sm:px-4 rounded flex items-center justify-center gap-2 mx-auto text-sm sm:text-base"
                >
                  Ver no Google Maps
                </button>
              </div>

              {/* Localização 2 */}
              <div className="text-center space-y-2">
                <p className="text-brand-black/90 font-medium leading-relaxed text-sm sm:text-base">
                  Av. Balneário Dr Meirelles, 125<br />
                  São João Del Rei, Cuiabá – MT, 78093-385
                </p>
                <button
                  onClick={() => window.open("https://maps.app.goo.gl/yYRN8LkPK57jz6xD8", "_blank")}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-3 sm:px-4 rounded flex items-center justify-center gap-2 mx-auto text-sm sm:text-base"
                >
                  Ver no Google Maps
                </button>
              </div>

              {/* Destaque final */}
              <div className="bg-brand-yellow/10 rounded-lg p-3 sm:p-4 text-center">
                <p className="text-brand-black/80 font-medium text-sm sm:text-base">
                  📍 Estamos localizados no coração da cidade, com fácil acesso e estacionamento disponível.
                </p>
              </div>

            </CardContent>
          </Card>


          <Card className="border-2 border-brand-yellow/50 hover:shadow-xl transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-brand-yellow to-brand-yellow-bright">
              <CardTitle className="text-xl sm:text-2xl text-brand-black flex items-center">
                <Mail className="mr-2 sm:mr-3 h-5 w-5 sm:h-6 sm:w-6" />
                Outras Formas de Contato
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">
                    📧 Email: ahoradachipa@gmail.com
                  </p>
                </div>
                <div>
                  <p className="text-brand-black/90 font-medium text-sm sm:text-base">
                    📱 AV.Torres: (65) 98121-7834 <br />
                    📱 Av. Balneário Dr Meirelles: (65) 99306-4297 
                  </p>
                </div>
                <div className="bg-brand-yellow/10 rounded-lg p-3 sm:p-4">
                  <p className="text-brand-black/80 font-medium text-sm sm:text-base">
                    💬 Qualquer dúvida estamos à disposição!
                  </p>
                </div>
                <div className="border-t border-brand-yellow/20 pt-3 sm:pt-4">
                  <p className="text-brand-black/90 font-medium mb-2 sm:mb-3 text-center text-sm sm:text-base">Siga-nos nas redes sociais:</p>
                  <div className="flex items-center justify-center gap-3 sm:gap-4">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 sm:gap-2 text-brand-black/70 hover:text-brand-yellow transition-colors duration-300 hover:scale-110 transform text-sm sm:text-base"
                          aria-label={social.name}
                        >
                          <Icon size={18} className="sm:w-5 sm:h-5" />
                          <span className="font-medium">{social.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
      </div>
    </>
  );
};

export default Contact;