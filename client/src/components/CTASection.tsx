import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SiWhatsapp } from "react-icons/si";

interface CTASectionProps {
  onCtaClick: () => void;
}

export default function CTASection({ onCtaClick }: CTASectionProps) {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-educational-blue/10 to-educational-green/10" data-testid="section-cta">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-educational-orange mb-6" data-testid="text-cta-title">
          SOMENTE HOJE! ⏰
        </h2>
        
        <p className="text-xl md:text-2xl text-foreground mb-8 font-medium" data-testid="text-cta-subtitle">
          Esse material incrível pra você trabalhar já no jeitinho de imprimir e cortar
        </p>
        
        <Card className="p-8 mb-8 bg-card">
          <div className="text-center">
            <p className="text-xl font-bold text-foreground mb-4" data-testid="text-cta-offer-description">
              Vai sair, os dois juntos, tanto a mãozinha das sílabas simples como a mãozinha das sílabas compostas:
            </p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-educational-green" data-testid="text-price-current">
                POR APENAS R$ 10,00
              </span>
              <p className="text-lg text-muted-foreground mt-2" data-testid="text-payment-method">
                no PIX
              </p>
            </div>
            <div className="bg-educational-blue/10 p-4 rounded-lg mb-4">
              <p className="text-foreground font-medium mb-2" data-testid="text-payment-process">
                E funciona assim:
              </p>
              <p className="text-muted-foreground" data-testid="text-payment-description">
                Primeiro eu te envio o material certinho, aí você confere e após isso faz o pagamento
              </p>
            </div>
          </div>
        </Card>
        
        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-educational-green mb-4" data-testid="text-cta-question">
            Pode ser? Posso te enviar o kit agora mesmo?
          </p>
        </div>
        
        <div className="flex justify-center mb-6">
          <Button 
            size="lg"
            onClick={onCtaClick}
            className="bg-educational-green hover:bg-educational-green/90 text-white px-8 py-4 text-xl font-semibold rounded-full shadow-xl transform hover:scale-105 transition-all duration-200"
            data-testid="button-cta-main"
          >
            <SiWhatsapp className="w-6 h-6 mr-3" />
            SIM! Quero receber no WhatsApp
          </Button>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-2" data-testid="text-cta-guarantee">
            <span>✅</span>
            <span>Sem compromisso inicial</span>
          </div>
          <div className="flex items-center gap-2" data-testid="text-cta-download">
            <span>⚡</span>
            <span>Receba em segundos</span>
          </div>
          <div className="flex items-center gap-2" data-testid="text-cta-support">
            <span>💝</span>
            <span>Material completo</span>
          </div>
        </div>
      </div>
    </section>
  );
}