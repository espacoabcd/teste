import SalesHero from '../SalesHero';

export default function SalesHeroExample() {
  const handleCtaClick = () => {
    console.log('CTA clicked - WhatsApp redirect');
    window.open('https://wa.me/5521984127461?text=Ol%C3%A1%2C%20quero%20o%20kit%20das%20m%C3%A3ozinhas%20das%20s%C3%ADlabas', '_blank');
  };

  return <SalesHero onCtaClick={handleCtaClick} />;
}