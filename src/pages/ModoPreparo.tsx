import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Clock, Thermometer, Zap } from "lucide-react";

const ModoPreparo = () => {
  const [visibleSections, setVisibleSections] = useState<number[]>([]);

  const preparationMethods = [
    {
      id: 1,
      title: "Forno Elétrico",
      icon: <Zap className="w-8 h-8" />,
      image: "public/images/eletrico.png?height=300&width=500",
      temperature: "180°C",
      time: "25-30 minutos",
      description: "O forno elétrico oferece controle preciso da temperatura, garantindo um cozimento uniforme. Pré-aqueça o forno por 10 minutos antes de colocar as chipas.",
      steps: [
        "Pré-aqueça o forno elétrico a 180°C por 10 minutos",
        "Retire as chipas do freezer e coloque em assadeira",
        "Não é necessário descongelar previamente",
        "Asse por 25-30 minutos até dourar",
        "Sirva ainda quente para melhor sabor"
      ]
    },
    {
      id: 2,
      title: "Forno Convencional",
      icon: <Thermometer className="w-8 h-8" />,
      image: "public/images/gas.png?height=120&width=180",
      temperature: "180°C",
      time: "25-35 minutos",
      description: "O forno convencional tradicional é perfeito para grandes quantidades. A circulação natural do ar garante textura crocante por fora e macia por dentro.",
      steps: [
        "Pré-aqueça o forno convencional a 180°C",
        "Coloque as chipas congeladas na assadeira",
        "Deixe espaço entre as peças para circulação do ar",
        "Asse por 25-35 minutos dependendo do tamanho",
        "Verifique se estão douradas antes de retirar"
      ]
    },
    {
      id: 3, 
      title: "Air Fryer",
      icon: <Clock className="w-8 h-8" />,
      image: "public/images/airfryer.png?height=120&width=180",
      temperature: "160°C",
      time: "15-22 minutos",
      description: "A Air Fryer é a opção mais rápida e prática, ideal para pequenas porções. O resultado é uma textura extra crocante com menos tempo de preparo.",
      steps: [
        "Pré-aqueça a Air Fryer a 160°C por 3 minutos",
        "Coloque as chipas na cesta sem sobrepor",
        "Não use óleo - as chipas já contêm gordura suficiente",
        "Asse por 15-22 minutos, virando na metade do tempo",
        "Retire quando estiverem douradas e crocantes"
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = parseInt(entry.target.getAttribute('data-section-id') || '0');
            setVisibleSections(prev => {
              if (!prev.includes(sectionId)) {
                return [...prev, sectionId];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    const sectionElements = document.querySelectorAll('[data-section-id]');
    sectionElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const isVisible = (id: number) => visibleSections.includes(id);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero" className="pt-24 pb-12 bg-gradient-to-br from-brand-yellow/20 via-brand-yellow/10 to-brand-yellow/5">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-brand-black mb-6 drop-shadow-sm">
            Modo de Preparo
          </h1>
          <p className="text-xl text-brand-black/80 max-w-3xl mx-auto font-medium">
            Aprenda a preparar suas chipas congeladas de forma perfeita em diferentes tipos de forno. Cada método tem suas particularidades para garantir o melhor resultado.
          </p>
        </div>
      </section>

      {/* Preparation Methods */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {preparationMethods.map((method, index) => {
              return (
                <div
                  key={method.id}
                  data-section-id={method.id}
                  className="max-w-5xl mx-auto"
                >
                  <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 justify-center`}>
                    {/* Layout alternado - imagem e card separados */}
                    {index % 2 === 0 ? (
                      <>
                        {/* Imagem à esquerda */}
                        <div className="flex justify-center items-center mb-8 lg:mb-0">
                          <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-r from-brand-yellow/20 via-brand-yellow/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                            <div className="relative transform transition-all duration-500 group-hover:scale-110">
                              <img
                                src={method.image}
                                alt={method.title}
                                className="w-full h-auto max-w-[100px] lg:max-w-[120px] object-contain drop-shadow-2xl"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </div>
                        
                        {/* Card à direita */}
                        <div className="flex justify-center items-center">
                          <Card className="border-2 border-brand-yellow/30 hover:border-brand-yellow hover:shadow-2xl hover:shadow-brand-yellow/20 transition-all duration-500 bg-brand-white/95 backdrop-blur-sm overflow-hidden w-full max-w-[280px]">
                            <CardHeader className="pb-4">
                              <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-brand-yellow/20 rounded-lg text-brand-black hover:bg-brand-yellow/30 transition-colors duration-300">
                                  {method.icon}
                                </div>
                                <CardTitle className="text-xl md:text-2xl text-brand-black font-bold">
                                  {method.title}
                                </CardTitle>
                              </div>
                              <div className="flex gap-6 mb-4">
                                <div className="text-center bg-brand-yellow/10 rounded-lg p-2 flex-1">
                                  <div className="text-lg font-bold text-brand-yellow">{method.temperature}</div>
                                  <div className="text-xs text-brand-black/70 font-medium">Temperatura</div>
                                </div>
                                <div className="text-center bg-brand-yellow/10 rounded-lg p-2 flex-1">
                                  <div className="text-lg font-bold text-brand-yellow">{method.time}</div>
                                  <div className="text-xs text-brand-black/70 font-medium">Tempo</div>
                                </div>
                              </div>
                              <CardDescription className="text-base text-brand-black/80 font-medium leading-relaxed">
                                {method.description}
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <h4 className="font-bold text-brand-black mb-4 text-lg flex items-center gap-2">
                                <div className="w-2 h-2 bg-brand-yellow rounded-full"></div>
                                Passo a Passo:
                              </h4>
                              <div className="space-y-3">
                                {method.steps.map((step, stepIndex) => (
                                  <div key={stepIndex} className="flex items-start gap-3 group">
                                    <div className="w-6 h-6 bg-brand-yellow rounded-full flex items-center justify-center text-brand-black font-bold text-sm flex-shrink-0 mt-0.5 group-hover:bg-brand-yellow/80 transition-colors duration-300">
                                      {stepIndex + 1}
                                    </div>
                                    <span className="text-brand-black/80 font-medium leading-relaxed text-sm">{step}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Card à esquerda */}
                        <div className="flex justify-center items-center">
                          <Card className="border-2 border-brand-yellow/30 hover:border-brand-yellow hover:shadow-2xl hover:shadow-brand-yellow/20 transition-all duration-500 bg-brand-white/95 backdrop-blur-sm overflow-hidden w-full max-w-[280px]">
                            <CardHeader className="pb-4">
                              <div className="flex items-center gap-3 mb-4">
                                <div className="p-2 bg-brand-yellow/20 rounded-lg text-brand-black hover:bg-brand-yellow/30 transition-colors duration-300">
                                  {method.icon}
                                </div>
                                <CardTitle className="text-xl md:text-2xl text-brand-black font-bold">
                                  {method.title}
                                </CardTitle>
                              </div>
                              <div className="flex gap-6 mb-4">
                                <div className="text-center bg-brand-yellow/10 rounded-lg p-2 flex-1">
                                  <div className="text-lg font-bold text-brand-yellow">{method.temperature}</div>
                                  <div className="text-xs text-brand-black/70 font-medium">Temperatura</div>
                                </div>
                                <div className="text-center bg-brand-yellow/10 rounded-lg p-2 flex-1">
                                  <div className="text-lg font-bold text-brand-yellow">{method.time}</div>
                                  <div className="text-xs text-brand-black/70 font-medium">Tempo</div>
                                </div>
                              </div>
                              <CardDescription className="text-base text-brand-black/80 font-medium leading-relaxed">
                                {method.description}
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <h4 className="font-bold text-brand-black mb-4 text-lg flex items-center gap-2">
                                <div className="w-2 h-2 bg-brand-yellow rounded-full"></div>
                                Passo a Passo:
                              </h4>
                              <div className="space-y-3">
                                {method.steps.map((step, stepIndex) => (
                                  <div key={stepIndex} className="flex items-start gap-3 group">
                                    <div className="w-6 h-6 bg-brand-yellow rounded-full flex items-center justify-center text-brand-black font-bold text-sm flex-shrink-0 mt-0.5 group-hover:bg-brand-yellow/80 transition-colors duration-300">
                                      {stepIndex + 1}
                                    </div>
                                    <span className="text-brand-black/80 font-medium leading-relaxed text-sm">{step}</span>
                                  </div>
                                ))}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                        
                        {/* Imagem à direita */}
                        <div className="flex justify-center items-center mb-8 lg:mb-0">
                          <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-r from-brand-yellow/20 via-brand-yellow/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                            <div className="relative transform transition-all duration-500 group-hover:scale-110">
                              <img
                                src={method.image}
                                alt={method.title}
                                className="w-full h-auto max-w-[100px] lg:max-w-[120px] object-contain drop-shadow-2xl"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ModoPreparo;