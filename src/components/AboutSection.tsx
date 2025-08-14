import { Card, CardContent } from "@/components/ui/card";
import { Clock, Heart, Users, Award } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: <Clock className="h-8 w-8 text-brand-yellow" />,
      title: "Produtos Frescos",
      description: "Nossas chipas e pães de queijo são preparados diariamente, garantindo sempre o máximo de sabor."
    },
    {
      icon: <Heart className="h-8 w-8 text-brand-yellow" />,
      title: "Feito com Amor",
      description: "Receitas de família, feitas com carinho para proporcionar a você uma experiência única e afetuosa."
    },
    {
      icon: <Users className="h-8 w-8 text-brand-yellow" />,
      title: "Sabor que Une",
      description: "A combinação perfeita para o seu café, criando momentos especiais que unem amigos e famílias."
    },
    {
      icon: <Award className="h-8 w-8 text-brand-yellow" />,
      title: "Qualidade Garantida",
      description: "Ingredientes selecionados e sem conservantes, para um sabor autêntico e seguro para toda a sua família."
    }
  ];

  return (
    <section id="sobre" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-black mb-4 sm:mb-6">
            Sobre Nós
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
           Na "A hora da chipa", nós acreditamos que os melhores momentos são aqueles compartilhados ao redor da mesa, com sabores que aquecem o coração e criam memórias. Nascemos do desejo de levar até você o verdadeiro sabor do pão de queijo, da chipa e sabores do café da manhã que todo cuiabano ama, feitos com a tradição e o carinho que só uma receita de família pode oferecer. Para nós, cada fornada é mais do que um produto; é a materialização de um Desígnio, um propósito de Deus para abençoar lares e reunir pessoas.
            Somos apaixonados por qualidade, frescor e, acima de tudo, por proporcionar uma experiência deliciosa que faz parte do dia a dia do Cuiabano.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center border-2 border-brand-yellow/20 hover:border-brand-yellow/40 transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-4 sm:p-6">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <div className="p-2 sm:p-3 bg-brand-yellow/10 rounded-full">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-brand-black mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-brand-yellow/30 bg-brand-yellow/5">
            <CardContent className="p-6 sm:p-8">
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-brand-black mb-3 sm:mb-4">
                  Nossa História
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                  Nossa história começou em 2021, não apenas com um sonho, mas com uma jornada de superação. Enfrentamos momentos difíceis, desde problemas de saúde a obstáculos que quase nos fizeram desistir.
                  Contudo, mantivemos firme a crença em nosso Desígnio: o propósito divino de levar o sabor da chipa e do pão de queijo às famílias cuiabanas. Cada desafio vencido fortaleceu nossa paixão por resgatar o café da manhã que o Cuiabano ama. Hoje, entendemos que cada dificuldade foi parte do plano para estarmos aqui, servindo com amor e gratidão.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12 sm:mt-16">
          <h3 className="text-xl sm:text-2xl font-bold text-brand-black mb-3 sm:mb-4">
            Visite-nos!
          </h3>
          <div className="space-y-2 text-sm sm:text-base lg:text-lg text-muted-foreground">
  
            <div className="mb-2">
              <p>🕒 Horário:</p>
              <p className="text-sm sm:text-base mb-2">
              📍Avenidas das Torres:<br />
                Segunda à Sexta: 5:00 às 11:00 e 13:30 às 18:30<br />
                Sábado: 5:00 às 12:00 <br/>
                Domingo: 5:00 às 12:00 <br/>
              📍Av. Balneário Dr Meirelles:<br />
                Segunda à Sexta: 4:30 às 11:00 e 13:30 às 20:00<br />
                Sábado: 4:30 às 18:00 <br />
                Domingo: 4:30 às 12:00
              </p>
              <p className="mb-2">
              📞 Telefone: (65) 98121-7834
            </p>
            </div>
            <p>
              📧 Email: ahoradachipa@gmail.com
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;