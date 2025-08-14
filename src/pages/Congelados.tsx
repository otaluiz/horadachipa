import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { LazyImage } from "@/components/ui/lazy-image";
import { FileText, ChefHat, Clock, Thermometer, Zap } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import SEOHead from "@/components/SEOHead";

const Congelados = () => {
  const [visibleProducts, setVisibleProducts] = useState<number[]>([]);

  const products = [
    {
      id: 1,
      name: "Chipa Tradicional",
      image: "/embalagens/CHIPA TRADICIONAL.webp",
      description: "Chipa tradicional de queijo, pronta para assar. Sabor autêntico paraguaio em sua casa.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/CHIPA TRADICIONAL 50G 1KG.pdf"
    },
    {
      id: 2,
      name: "Chipa Tradicional + queijo",
      image: "/embalagens/CHIPA TRADICIONAL + QUEIJO.webp",
      description: "Chipa tradicional com queijo extra, para quem ama o sabor marcante do queijo.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/CHIPA TRADICIONAL +QUEIJO 50G 1KG.pdf"
    },
    {
      id: 3,
      name: "Chipa 3 queijos",
      image: "/embalagens/CHIPA 3 QUEIJOS.webp",
      description: "Deliciosa combinação de três queijos em uma chipa especial.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Queijo parmesão", "Queijo provolone", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/CHIPA TRADICIONAL 50G 1KG.pdf"
    },
    {
      id: 4,
      name: "Chipa goiabada",
      image: "/embalagens/CHIPA GOIABADA.webp",
      description: "Doce encontro da chipa tradicional com goiabada cremosa.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Goiabada", "Açúcar", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/CHIPA GOIABADA 50G 1KG.pdf"
    },
    {
      id: 5,
      name: "Biscoito",
      image: "/embalagens/CHIPA TRADICIONAL.webp",
      description: "Biscoito crocante de chipa, perfeito para acompanhar café ou chá.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Açúcar", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/CHIPA BISCOITO 50G 1KG.pdf"
    },
    {
      id: 6,
      name: "Chipa Cuiabana",
      image: "/embalagens/CHIPA TRADICIONAL.webp",
      description: "Receita especial cuiabana com sabor único e autêntico.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Temperos especiais", "Açúcar", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/CHIPA CUIABANA 50G 1KG.pdf"
    },
    {
      id: 7,
      name: "Palito de queijo",
      image: "/embalagens/PALITO DE QUEIJO TRADICIONAL.webp",
      description: "Palitinhos de queijo tradicionais, ideais para petiscar.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/PALITO DE QUEIJO 50G 1KG.pdf"
    },
    {
      id: 8,
      name: "Palito de queijo com parmesão",
      image: "/embalagens/PALITO DE QUEIJO COM PARMESÃO.webp",
      description: "Palito com toque especial de parmesão para um sabor refinado.",
      ingredients: ["Fécula de mandioca", "Amido modificado", "Leite integral", "Óleo vegetal", "Ovos", "Queijo mussarela", "Queijo parmesão", "Sal"],
      allergyWarning: "Contém glúten, leite e ovos. Pode conter traços de soja.",
      nutritionalPdf: "/pdf/PALITO DE QUEIJO REQUEIJÃO 50G 1KG.pdf"
    },
    {
      id: 10,
      name: "Pão de queijo estilo goiano",
      image: "/embalagens/PAO DE QUEIJO GOIANO.webp",
      description: "Pão de queijo com o tempero especial do estado de Goiás.",
      ingredients: ["Polvilho doce", "Polvilho azedo", "Leite", "Óleo vegetal", "Ovos", "Queijo goiano", "Sal"],
      allergyWarning: "Contém leite e ovos. Pode conter traços de glúten e soja.",
      nutritionalPdf: "/pdf/PÃO DE QUEIJO GOIANO 50G 1KG.pdf"
    },
    {
      id: 11,
      name: "Pão de queijo mineiro",
      image: "/embalagens/PAO DE QUEIJO MINEIRO.webp",
      description: "Autêntico sabor de Minas Gerais em pão de queijo tradicional.",
      ingredients: ["Polvilho doce", "Polvilho azedo", "Leite", "Óleo vegetal", "Ovos", "Queijo minas", "Sal"],
      allergyWarning: "Contém leite e ovos. Pode conter traços de glúten e soja.",
      nutritionalPdf: "/pdf/PÃO DE QUEIJO MINEIRO 50G 1KG.pdf"
    },
    {
      id: 12,
      name: "Pão de queijo tradicional",
      image: "/embalagens/PAO DE QUEIJO TRADICIONAL.webp",
      description: "Receita tradicional de pão de queijo, como as avós faziam.",
      ingredients: ["Polvilho doce", "Polvilho azedo", "Leite", "Óleo vegetal", "Ovos", "Queijo parmesão", "Sal"],
      allergyWarning: "Contém leite e ovos. Pode conter traços de glúten e soja.",
      nutritionalPdf: "/pdf/PÃO DE QUEIJO 50G 1KG.pdf"
    },
    {
      id: 13,
      name: "Pão de queijo com carne seca",
      image: "/embalagens/PAO DE QUEIJO CARNE SECA.webp",
      description: "Saboroso recheio de carne seca no tradicional pão de queijo.",
      ingredients: ["Polvilho doce", "Polvilho azedo", "Leite", "Óleo vegetal", "Ovos", "Queijo parmesão", "Carne seca", "Sal"],
      allergyWarning: "Contém leite e ovos. Pode conter traços de glúten e soja.",
      nutritionalPdf: "/pdf/PÃO DE QUEIJO CARNE SECA 50G 1KG.pdf"
    },
    {
      id: 14,
      name: "Pão de queijo com frango",
      image: "/embalagens/PAO DE QUEIJO FRANGO.webp",
      description: "Delicioso recheio de frango temperado no pão de queijo.",
      ingredients: ["Polvilho doce", "Polvilho azedo", "Leite", "Óleo vegetal", "Ovos", "Queijo parmesão", "Frango desfiado", "Sal"],
      allergyWarning: "Contém leite e ovos. Pode conter traços de glúten e soja.",
      nutritionalPdf: "/pdf/PÃO DE QUEIJO FRANGO 50G 1KG.pdf"
    },
    {
      id: 15,
      name: "Pão de queijo com catupiry e requeijão",
      image: "/embalagens/PAO DE QUEIJO CATUPIRY COM QUEIJÃO.webp",
      description: "Cremoso e irresistível com catupiry e requeijão especial.",
      ingredients: ["Polvilho doce", "Polvilho azedo", "Leite", "Óleo vegetal", "Ovos", "Queijo parmesão", "Catupiry", "Requeijão", "Sal"],
      allergyWarning: "Contém leite e ovos. Pode conter traços de glúten e soja.",
      nutritionalPdf: "/pdf/PÃO DE QUEIJO CATUPIRY COM REQUEIJÃO 50G 1KG.pdf"
    }
  ];

  useEffect(() => {
    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const productId = parseInt(entry.target.getAttribute('data-product-id') || '0');
            const methodId = parseInt(entry.target.getAttribute('data-method-id') || '0');
            if (productId) {
              setVisibleProducts(prev => [...prev, productId]);
            }
            if (methodId) {
              setVisibleProducts(prev => [...prev, methodId]);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const productElements = document.querySelectorAll('[data-product-id]');
    const methodElements = document.querySelectorAll('[data-method-id]');
    
    productElements.forEach(el => observer.observe(el));
    methodElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleNutritionalInfo = (pdfName: string) => {
    console.log('Opening PDF:', pdfName);
    // In a real application, this would open the actual PDF
    window.open(`/pdf/${pdfName}`, '_blank');
  };


  return (
    <>
      <SEOHead 
        title="Produtos Congelados | A Hora da Chipa - Chipas e Pão de Queijo para Assar"
        description="Chipas congeladas tradicionais paraguaias, pão de queijo mineiro e goiano. Produtos artesanais prontos para assar em casa. Veja nosso catálogo completo!"
        keywords="produtos congelados, chipa congelada, pão de queijo congelado, assar em casa, tradicional, goiabada, carne seca, frango"
      />
      <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 sm:pt-24 pb-8 sm:pb-12 bg-gradient-to-br from-brand-yellow/20 via-brand-yellow/10 to-brand-yellow/5">
        <div className="container mx-auto px-3 sm:px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-brand-black mb-4 sm:mb-6 drop-shadow-sm">
            Produtos Congelados
          </h1>
          <p className="text-lg sm:text-xl text-brand-black/80 max-w-3xl mx-auto font-medium mb-6 sm:mb-8 px-4">
            Leve o sabor autêntico da chipa para sua casa! Nossos produtos congelados mantêm toda a qualidade e sabor, prontos para assar quando você quiser.
          </p>
          <div className="flex justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById("modo-preparo");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="flex items-center gap-2 bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black font-semibold py-3 px-6 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <ChefHat className="h-5 w-5" />
              Ver Modo de Preparo
            </button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-3 sm:px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                data-product-id={product.id}
                className={`flex flex-col transform transition-all duration-700 ${
                  visibleProducts.includes(product.id)
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Imagem acima do card - aumentada para mostrar completa */}
                <div className="relative group/image overflow-hidden rounded-lg mb-3 sm:mb-4">
                  <LazyImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 sm:h-72 lg:h-80 object-contain hover:scale-105 transition-all duration-500 ease-out p-3 sm:p-4"
                  />
                </div>

                {/* Card abaixo da imagem */}
                <Card className="border-2 border-brand-yellow/30 hover:border-brand-yellow hover:shadow-lg transition-all duration-300 bg-brand-white/95 backdrop-blur-sm group flex-1 flex flex-col">
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <CardTitle className="text-xl text-brand-black mb-3 font-bold group-hover:text-brand-yellow transition-colors duration-300">
                      {product.name}
                    </CardTitle>
                    
                    {/* Ingredientes */}
                    <div className="mb-4">
                      <h4 className="font-bold text-brand-black mb-2 text-sm">Ingredientes:</h4>
                      <div className="flex flex-wrap gap-1">
                        {product.ingredients.map((ingredient, ingredientIndex) => (
                          <span 
                            key={ingredientIndex}
                            className="text-xs bg-brand-yellow/20 text-brand-black px-2 py-1 rounded-full"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Aviso Alérgicos */}
                    <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <p className="text-xs text-orange-800 font-medium">
                        ⚠️ <strong>Aviso para alérgicos:</strong> {product.allergyWarning}
                      </p>
                    </div>

                    {/* Botão fixado na parte inferior */}
                    <div className="mt-auto pt-4 border-t border-brand-yellow/20">
                      <button 
                        onClick={() => window.open(product.nutritionalPdf, '_blank')}
                        className="w-full bg-brand-yellow hover:bg-brand-yellow/90 text-brand-black font-semibold py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 border border-brand-yellow hover:border-brand-yellow/90"
                      >
                        <FileText className="h-4 w-4" />
                        Informações Nutricionais
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Modo de Preparo Section */}
      <section id="modo-preparo" className="py-20 bg-gradient-to-br from-brand-yellow/10 via-brand-yellow/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-black mb-6 drop-shadow-sm">
              Modo de Preparo
            </h2>
            <p className="text-xl text-brand-black/80 max-w-3xl mx-auto font-medium">
              Aprenda a preparar suas chipas congeladas de forma perfeita em diferentes tipos de forno. Cada método tem suas particularidades para garantir o melhor resultado.
            </p>
          </div>

          <div className="space-y-20">
            {[
              {
                id: 1,
                title: "Forno Elétrico",
                icon: <Zap className="w-8 h-8" />,
                image: "/preparo/eletrico.webp",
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
                image: "/preparo/gas.webp",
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
                image: "/preparo/airfryer.webp",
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
             ].map((method, index) => (
               <div key={method.id} data-method-id={method.id} className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                 {/* Imagem sem fundo com efeito zoom */}
                 <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                   <div className={`transform transition-all duration-1000 ${
                     visibleProducts.includes(method.id)
                       ? 'translate-x-0 opacity-100'
                       : index % 2 === 1 ? 'translate-x-10 opacity-0' : '-translate-x-10 opacity-0'
                   }`}>
                     <div className="w-full max-w-[400px] mx-auto overflow-hidden rounded-lg">
                       <LazyImage
                         src={method.image}
                         alt={method.title}
                         className="w-full h-auto object-cover transition-transform duration-500 hover:scale-110 cursor-pointer"
                       />
                     </div>
                   </div>
                 </div>

                {/* Conteúdo dentro de card */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className={`transform transition-all duration-1000 delay-200 ${
                    visibleProducts.includes(method.id)
                      ? 'translate-x-0 opacity-100'
                      : index % 2 === 1 ? '-translate-x-10 opacity-0' : 'translate-x-10 opacity-0'
                  }`}>
                    <Card className="border-2 border-brand-yellow/30 hover:border-brand-yellow hover:shadow-xl transition-all duration-300 bg-brand-white/95 backdrop-blur-sm">
                      <CardContent className="p-8">
                        <div className="space-y-6">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="flex items-center justify-center w-16 h-16 bg-brand-yellow/20 rounded-full border-2 border-brand-yellow/40">
                              <div className="text-brand-black">
                                {method.icon}
                              </div>
                            </div>
                            <div>
                              <h3 className="text-2xl lg:text-3xl font-bold text-brand-black mb-2">
                                {method.title}
                              </h3>
                              <div className="flex items-center gap-4 text-brand-black/70">
                                <div className="flex items-center gap-2">
                                  <Thermometer className="w-4 h-4" />
                                  <span className="font-semibold">{method.temperature}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4" />
                                  <span className="font-semibold">{method.time}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <p className="text-brand-black/80 text-base lg:text-lg leading-relaxed font-medium">
                            {method.description}
                          </p>

                          <div className="space-y-3">
                            <h4 className="text-lg font-bold text-brand-black mb-3">
                              Passo a passo:
                            </h4>
                            <ol className="space-y-3">
                              {method.steps.map((step, stepIndex) => (
                                <li key={stepIndex} className="flex items-start gap-3">
                                  <div className="flex-shrink-0 w-6 h-6 bg-brand-yellow text-brand-black font-bold rounded-full flex items-center justify-center text-sm">
                                    {stepIndex + 1}
                                  </div>
                                  <p className="text-brand-black/80 leading-relaxed text-sm lg:text-base font-medium">
                                    {step}
                                  </p>
                                </li>
                              ))}
                            </ol>
                          </div>

                          <div className="mt-6 p-4 bg-brand-yellow/10 border border-brand-yellow/30 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <ChefHat className="w-5 h-5 text-brand-black" />
                              <span className="font-bold text-brand-black">Dica importante:</span>
                            </div>
                            <p className="text-brand-black/80 text-sm">
                              Para melhores resultados, não descongele as chipas antes do preparo. 
                              O contraste entre o produto congelado e o calor do forno garante a textura perfeita.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Toaster />
      <Footer />
      </div>
    </>
  );
};

export default Congelados;
