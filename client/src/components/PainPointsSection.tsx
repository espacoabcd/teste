import { Card } from "@/components/ui/card";
import { Clock, Coffee, Frown, Search } from "lucide-react";

const painPoints = [
  {
    icon: <Clock className="w-8 h-8 text-educational-orange" />,
    title: "Noites em claro preparando atividades",
    description: "Você passa horas criando materiais do zero, perdendo tempo precioso com sua família."
  },
  {
    icon: <Coffee className="w-8 h-8 text-educational-orange" />,
    title: "Stress e cansaço constante", 
    description: "A pressão de sempre ter algo novo e criativo deixa você exausta e sem energia."
  },
  {
    icon: <Frown className="w-8 h-8 text-educational-orange" />,
    title: "Alunos desinteressados",
    description: "As atividades tradicionais não prendem a atenção das crianças como deveriam."
  },
  {
    icon: <Search className="w-8 h-8 text-educational-orange" />,
    title: "Dificuldade em encontrar materiais prontos",
    description: "Materiais na internet são repetitivos ou não têm a qualidade que você precisa."
  }
];

export default function PainPointsSection() {
  return (
    <section className="py-16 px-6 bg-card" data-testid="section-pain-points">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-pain-points-title">
            Você se identifica com isso?
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-pain-points-subtitle">
            Sabemos exatamente pelos desafios que você passa todos os dias...
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {painPoints.map((point, index) => (
            <Card key={index} className="p-8 hover-elevate transition-all duration-200" data-testid={`card-pain-point-${index}`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {point.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3" data-testid={`text-pain-title-${index}`}>
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-pain-description-${index}`}>
                    {point.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-2xl font-semibold text-educational-orange" data-testid="text-pain-points-conclusion">
            É hora de mudar essa realidade! 
          </p>
        </div>
      </div>
    </section>
  );
}