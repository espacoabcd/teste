import { Card } from "@/components/ui/card";
import { Heart, Clock, Trophy, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: <Heart className="w-8 h-8 text-educational-green" />,
    title: "Mais engajamento dos alunos",
    description: "Atividades lúdicas e visuais que prendem a atenção e facilitam o aprendizado das sílabas."
  },
  {
    icon: <Clock className="w-8 h-8 text-educational-green" />,
    title: "Economia de tempo preciosa",
    description: "Material completamente pronto! Basta imprimir e usar. Suas noites livres estão de volta."
  },
  {
    icon: <Trophy className="w-8 h-8 text-educational-green" />,
    title: "Reconhecimento da coordenação",
    description: "Impressione com aulas criativas e bem estruturadas que mostram seu profissionalismo."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-educational-green" />,
    title: "Aulas mais divertidas e significativas",
    description: "Transforme o aprendizado em uma experiência prazerosa para você e seus alunos."
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-16 px-6 bg-background" data-testid="section-benefits">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-benefits-title">
            Com "Mãozinhas das Sílabas" você terá:
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-benefits-subtitle">
            Transforme sua rotina de ensino com resultados surpreendentes
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="p-8 hover-elevate transition-all duration-200" data-testid={`card-benefit-${index}`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-educational-green/10 rounded-lg">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3" data-testid={`text-benefit-title-${index}`}>
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-benefit-description-${index}`}>
                    {benefit.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12 p-8 bg-card rounded-xl shadow-lg">
          <p className="text-2xl font-semibold text-educational-green mb-4" data-testid="text-benefits-conclusion">
            ✨ Suas aulas nunca mais serão as mesmas! ✨
          </p>
          <p className="text-lg text-muted-foreground" data-testid="text-benefits-subconcluion">
            Junte-se a centenas de professoras que já transformaram suas aulas
          </p>
        </div>
      </div>
    </section>
  );
}