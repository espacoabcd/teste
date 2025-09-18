import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const features = [
  "Sílabas práticas organizadas por fonema, facilitando a associação de sons",
  "Design colorido e chamativo, ideal para capturar a atenção das crianças", 
  "Formato tamanho carta, pronto para imprimir e recortar",
  "Material manipulável, perfeito para aprendizagem tátil e visual",
  "Ideal para pré-escola, ensino fundamental e apoio fonoaudiólogo"
];

const usageInstructions = [
  "As crianças podem apontar com os dedos para formar sílabas e lê-las em voz alta",
  "Recorte e plastifique para maior durabilidade e uso repetido", 
  "Use como recurso visual na sala de aula ou em casa para reforçar a consciência fonológica"
];

export default function FeaturesList() {
  return (
    <section className="py-16 px-6 bg-background" data-testid="section-features">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-features-title">
            O que está incluído?
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-features-subtitle">
            Material completo pensado especialmente para você, professora
          </p>
        </div>
        
        <Card className="p-8">
          <div className="grid gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3" data-testid={`item-feature-${index}`}>
                <span className="text-educational-green text-lg flex-shrink-0">✅</span>
                <p className="text-foreground font-medium" data-testid={`text-feature-${index}`}>
                  {feature}
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-6 bg-card border border-educational-blue/20 rounded-lg">
            <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2" data-testid="text-usage-title">
              💡 Como usar?
            </h3>
            <div className="space-y-3">
              {usageInstructions.map((instruction, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`item-usage-${index}`}>
                  <span className="text-educational-blue text-lg flex-shrink-0">📌</span>
                  <p className="text-foreground" data-testid={`text-usage-${index}`}>
                    {instruction}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}