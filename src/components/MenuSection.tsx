import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useEffect, useRef, useState, useCallback, memo } from "react";
import { motion, useInView } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";

const MenuSection = () => {
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [mouseDirection, setMouseDirection] = useState<'left' | 'right' | null>(null);
  const ref = useRef(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" }); // Mudei para false para detectar quando sai da view
  const carouselInView = useInView(carouselRef, { once: false, margin: "-50px" });
  
  // Memoize autoplay plugin
  const plugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  // Memoize carousel event handlers
  const handleSelect = useCallback(() => {
    if (api) {
      setCurrent(api.selectedScrollSnap() + 1);
    }
  }, [api]);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", handleSelect);
    
    return () => {
      api.off("select", handleSelect);
    };
  }, [api, handleSelect]);

  // Função para controlar o carrossel baseado na posição do mouse
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!carouselRef.current || !api) return;
    
    const rect = carouselRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const centerX = rect.width / 2;
    
    const newDirection = mouseX < centerX ? 'left' : 'right';
    
    if (newDirection !== mouseDirection) {
      setMouseDirection(newDirection);
      
      // Limpa o intervalo anterior se existir
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      
      // Inicia novo intervalo com a nova direção
      intervalRef.current = setInterval(() => {
        if (!api) return;
        
        if (newDirection === 'left') {
          api.scrollPrev();
        } else {
          api.scrollNext();
        }
      }, 1500); // Rola a cada 1.5 segundos
    }
  }, [api, mouseDirection]);

  const handleMouseEnter = useCallback(() => {
    // Para o autoplay quando o mouse entra
    plugin.current.stop();
  }, []);

  const handleMouseLeave = useCallback(() => {
    // Limpa o intervalo controlado pelo mouse
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    // Reseta o autoplay
    plugin.current.reset();
    setMouseDirection(null);
  }, []);

  // Controlar autoplay baseado na visibilidade do carrossel
  useEffect(() => {
    if (!plugin.current) return;
    
    if (carouselInView) {
      plugin.current.play();
    } else {
      plugin.current.stop();
    }
  }, [carouselInView]);

  useEffect(() => {
    return () => {
      // Cleanup no desmonte do componente
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const carouselImages = [
    {
      src: "/carrossel/CHIPA-TRADICIONAL-SITE.webp",
      alt: "Chipa Tradicional Assada",
      title: "Chipa Tradicional",
      description: "Sabor autêntico paraguaio, crocante por fora e macia por dentro"
    },
    {
      src: "/carrossel/CARNE-SECA-SITE.webp", 
      alt: "Pão de Queijo Carne Seca",
      title: "Pão de Queijo Carne Seca",
      description: "Deliciosa combinação de pão de queijo com carne seca de qualidade"
    },
    {
      src: "/carrossel/GOIABADA-SITE.webp",
      alt: "Chipa com Goiabada",
      title: "Chipa Goiabada",
      description: "Doçura especial com goiabada, perfeita para qualquer hora"
    },
    {
      src: "/carrossel/Chipas-vários-sabores.webp",
      alt: "Chipas Variados Sabores",
      title: "Chipas Variados",
      description: "Diversas opções de sabores para todos os gostos"
    }
  ];
  const menuItems = [
    {
      category: "Chipas",
      image: "/menu/chiparecheada.webp",
      items: [
        { name: "Tradicional", description: "Chipa clássica de queijo" },
        { name: "Tradicional + queijo", description: "Chipa tradicional com queijo extra" },
        { name: "Chipa 3 queijos", description: "Deliciosa combinação de três queijos" },
        { name: "Chipa goiabada", description: "Doce encontro da chipa com goiabada" },
        { name: "Biscoito", description: "Biscoito de chipa crocante" },
        { name: "Cuiabana", description: "Receita especial cuiabana" },
        { name: "Palito de queijo", description: "Palitinho de queijo tradicional" },
        { name: "Palito de queijo com parmesão", description: "Palito com toque especial de parmesão" }
      ]
    },
    {
      category: "Pão de queijo",
      image: "/menu/tradicional.webp",
      items: [
        { name: "Pão de queijo", description: "Tradicional pão de queijo mineiro" },
        { name: "Pão de queijo estilo goiano", description: "Receita especial de Goiás" },
        { name: "Pão de queijo mineiro", description: "Autêntico sabor de Minas Gerais" },
        { name: "Pão de queijo tradicional", description: "Clássico pão de queijo caseiro" },
        { name: "Pão de queijo com carne seca", description: "Saboroso recheio de carne seca" },
        { name: "Pão de queijo com frango", description: "Delicioso recheio de frango" },
        { name: "Pão de queijo goiabada cascão", description: "Delicioso recheio agridoce" },
        { name: "Pão de queijo com catupiry e requeijão", description: "Cremoso e irresistível" }
      ]
    },
    {
      category: "Cafés",
      image: "/menu/cafe_pao.webp",
      items: [
        { name: "Bebidas Quentes", description: "Café tradicional brasileiro" },
        { name: "Capuccinos", description: "Variedade de capuccinos especiais" },
        { name: "Capuccino gelado", description: "Refrescante capuccino gelado" },
        { name: "Capuccino quente - italiano", description: "Estilo italiano autêntico" },
        { name: "Capuccino quente - canela", description: "Com toque especial de canela" },
        { name: "Capuccino quente - chocolate", description: "Delicioso sabor de chocolate" },
        { name: "Café expresso", description: "Expresso encorpado e aromático" },
        { name: "Chá", description: "Variedade de chás selecionados" }
      ]
    },
    {
      category: "Bebidas",
      image: "/menu/bebidas.webp",
      items: [
        { name: "Água", description: "Água mineral natural" },
        { name: "Água com gás", description: "Água mineral com gás" },
        { name: "Refrigerante lata", description: "Diversas opções em lata" },
        { name: "Pepsi, Coca Cola, Fanta, Sprite", description: "Clássicos refrigerantes em lata" },
        { name: "Schweppes, Guaraná Antártica", description: "Sabores especiais em lata" },
        { name: "Pepsi e Coca sem açúcar lata", description: "Opções zero açúcar" },
        { name: "Red Bull", description: "Energético para dar energia" },
        { name: "Grape Cool", description: "Refrescante sabor uva" },
        { name: "Coca, Fanta e Guaraná 1,5 litros", description: "Embalagem família" }
      ]
    }
  ];

  return (
    <section
      id="produtos"
      className="py-12 sm:py-16 lg:py-20 relative overflow-hidden"
      ref={ref}
    >
      {/* Fundo estilizado até o final do mosaico */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="h-[3600px] bg-gradient-to-br from-brand-yellow/10 via-background to-brand-yellow/5 w-full absolute top-0 left-0" />
        <div className="pointer-events-none absolute inset-0 opacity-10 bg-[url('/public/logo/logo.webp')] bg-no-repeat bg-center bg-contain blur-2xl scale-150 h-[3600px]" />
      </div>
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brand-black mb-8">
          Nossos Destaques
          </h2>
          
          {/* Carousel de Imagens */}
          <motion.div 
            className="max-w-5xl mx-auto mb-8 sm:mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div
              ref={carouselRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Carousel
                setApi={setApi}
                plugins={[plugin.current as any]}
                className="w-full"
                opts={{
                  align: "start",
                  loop: true,
                  slidesToScroll: 1
                }}
              >
              <CarouselContent className="-ml-1 sm:-ml-2 md:-ml-4">
                {carouselImages.map((image, index) => (
                  <CarouselItem key={index} className="pl-1 sm:pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                       <Card className="border-2 border-brand-yellow/30 overflow-hidden group hover:border-brand-yellow/60 transition-all duration-300">
                         <CardContent className="flex aspect-[4/5] items-center justify-center p-0 relative">
                           <img
                             src={image.src}
                             alt={image.alt}
                             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                           />
                           <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-black/90 via-brand-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                             <h3 className="text-lg font-bold text-brand-yellow mb-1">{image.title}</h3>
                             <p className="text-sm text-white/90 leading-relaxed">{image.description}</p>
                           </div>
                         </CardContent>
                       </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              </Carousel>
            </div>
            
            {/* Dots Navigation */}
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                    index === current - 1 ? 'bg-brand-yellow' : 'bg-brand-yellow/30'
                  }`}
                  onClick={() => api?.scrollTo(index)}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brand-black mb-4">
          Nossos Produtos
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8 px-4">
            Na correria do dia a dia, nada melhor do que encontrar um ponto para matar a fome com sabor de verdade.
            Confira Nossos Produtos!
          </p>
        {/* Mosaico de Imagens */}
        <motion.div 
          className="mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-7xl mx-auto">
            {[
              { src: "/mosaico/chipas.webp", title: "Chipa Tradicional", desc: "Receita autêntica", size: "sm:col-span-2 sm:row-span-2" },
              { src: "/mosaico/tradicional.webp", title: "Pão de Queijo", desc: "Sabor mineiro", size: "col-span-1 row-span-1" },
              { src: "/mosaico/palito.webp", title: "Palito de Queijo", desc: "Crocante ideal", size: "col-span-1 row-span-1" },
              { src: "/mosaico/frango.webp", title: "Com Frango", desc: "Um dos clássicos", size: "col-span-1 sm:row-span-2" },
              { src: "/mosaico/paogoiabada.webp", title: "Com Goiabada cascão", desc: "Doce encontro", size: "col-span-1 row-span-1" },
              { src: "/mosaico/congelado.webp", title: "Linha Congelados", desc: "Praticidade no lar", size: "col-span-1 sm:col-span-2 row-span-1" },
              { src: "/mosaico/cafe_pao.webp", title: "Cafés e Cappucino", desc: "Acompanhamento ideal", size: "col-span-1 row-span-1" },
              { src: "/mosaico/bebidas.webp", title: "Bebidas", desc: "Bebidas diversas", size: "col-span-1 row-span-1" },
              { src: "/mosaico/chiparecheada.webp", title: "Chipas Variadas", desc: "Opções especiais", size: "col-span-1 sm:col-span-2 row-span-1" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl ${item.size}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className={`relative ${item.size.includes('row-span-2') ? 'h-64 sm:h-96' : 'h-32 sm:h-48'}`}>
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-brand-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                </div>
                
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className={`font-bold mb-1 sm:mb-2 drop-shadow-lg group-hover:text-brand-yellow transition-colors duration-300 ${item.size.includes('col-span-2') ? 'text-lg sm:text-2xl' : 'text-base sm:text-lg'}`}>
                    {item.title}
                  </h3>
                  <p className="text-white/90 font-medium drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 text-sm sm:text-base">
                    {item.desc}
                  </p>
                </div>

                <div className="absolute top-4 right-4 w-12 h-12 bg-brand-yellow/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-500">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    🍴
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brand-black mb-8">
          Nosso Cardápio
          </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {menuItems.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 1.2 + categoryIndex * 0.1 }}
            >
              <Card className="border-2 border-brand-yellow/20 hover:border-brand-yellow/40 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 h-full">
                <CardHeader className="bg-brand-yellow/10 p-0">
                  <div className="relative h-24 sm:h-32 overflow-hidden rounded-t-lg">
                    <img
                      src={category.image}
                      alt={category.category}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-brand-black/40 flex items-center justify-center">
                      <CardTitle className="text-lg sm:text-xl lg:text-2xl text-white font-bold drop-shadow-lg">
                        {category.category}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                  <div className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                       <motion.div 
                         key={itemIndex} 
                         className="border-b border-muted pb-2 sm:pb-3 last:border-b-0 last:pb-0 hover:bg-brand-yellow/5 hover:px-2 hover:-mx-2 rounded-lg transition-all duration-200 cursor-pointer"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.3, delay: 1.4 + categoryIndex * 0.1 + itemIndex * 0.05 }}
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold text-brand-black text-base sm:text-lg">{item.name}</h4>
                          <p className="text-muted-foreground text-xs sm:text-sm">{item.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

// Exporta o componente memoizado
export default memo(MenuSection);