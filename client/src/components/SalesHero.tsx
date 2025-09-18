import { Button } from "@/components/ui/button";
import { SiWhatsapp } from "react-icons/si";
import generatedImage from "@assets/generated_images/Educational_syllable_learning_materials_3ede431c.png";

interface SalesHeroProps {
  onCtaClick: () => void;
}

export default function SalesHero({ onCtaClick }: SalesHeroProps) {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-educational-blue/10 to-educational-green/10 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <img 
            src="https://filtrodenoiva.com/wp-content/uploads/2025/09/Sem-tituloqwd-1.png"
            alt="Mãozinhas das Sílabas - Material Educativo"
            className="mx-auto rounded-lg shadow-xl max-w-md w-full"
            data-testid="img-product-hero"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-educational-orange mb-6" data-testid="text-hero-title">
          Mãozinhas das Sílabas
        </h1>
        
        <p className="text-xl md:text-2xl text-foreground mb-8 font-medium" data-testid="text-hero-subtitle">
          O material que vai transformar suas aulas e economizar horas de preparação!
        </p>
        
        <div className="bg-card p-8 mb-8 max-w-2xl mx-auto shadow-xl rounded-xl">
          <p className="text-foreground text-lg font-medium" data-testid="text-hero-description">
            ✨ Material pronto para impressão<br/>
            🎯 Engajamento garantido dos alunos<br/>
            ⏰ Economize horas de trabalho<br/>
            🏆 Reconhecimento da coordenação
          </p>
        </div>
        
        <Button 
          size="lg"
          onClick={onCtaClick}
          className="bg-educational-green hover:bg-educational-green/90 text-white px-8 py-4 text-xl font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-200"
          data-testid="button-cta-hero"
        >
          <SiWhatsapp className="w-6 h-6 mr-3" />
          Quero meu kit no WhatsApp
        </Button>
      </div>
    </section>
  );
}