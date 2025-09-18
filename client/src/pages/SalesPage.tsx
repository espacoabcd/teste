import SalesHero from "@/components/SalesHero";
import PainPointsSection from "@/components/PainPointsSection";
import BenefitsSection from "@/components/BenefitsSection";
import FeaturesList from "@/components/FeaturesList";
import CTASection from "@/components/CTASection";

export default function SalesPage() {
  const handleCtaClick = () => {
    console.log('CTA clicked - redirecting to WhatsApp');
    window.open(
      'https://wa.me/5521984127461?text=Ol%C3%A1%2C%20quero%20o%20kit%20das%20m%C3%A3ozinhas%20das%20s%C3%ADlabas',
      '_blank'
    );
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden" data-testid="page-sales">
      <SalesHero onCtaClick={handleCtaClick} />
      <PainPointsSection />
      <BenefitsSection />
      <FeaturesList />
      <CTASection onCtaClick={handleCtaClick} />
    </div>
  );
}