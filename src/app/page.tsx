"use client";
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import NavbarLayoutFloatingOverlay from '@/components/navigation/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import BillboardHero from '@/components/sections/layouts/hero/BillboardHero';
import SplitAbout from '@/components/sections/layouts/about/SplitAbout';
import HowToBuy3D from '@/components/sections/layouts/howtobuy/3DHTB';
import PatternTokenomics from '@/components/sections/layouts/tokenomics/PatternTokenomics';
import FooterLogoEmphasisBackgroundGradient from '@/components/footer/FooterLogoEmphasisBackgroundGradient';

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: "funAndTrendy", colorTemplate: 1, textAnimation: "slide" }}>
      <NavbarLayoutFloatingOverlay
        logoSrc="/images/logo.svg"
        logoWidth={150}
        logoHeight={50}
        navItems={[
          { name: "Hero", id: "hero" },
          { name: "About", id: "about" },
          { name: "How to Buy", id: "how-to-buy" },
          { name: "Tokenomics", id: "tokenomics" },
          { name: "Footer", id: "footer" }
        ]}
        buttonText="See How to Buy"
        onButtonClick={() => {}}    
      />
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <BillboardHero title="MemeCoin Burst" subtitle="Join the fun revolution!" />
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <SplitAbout description="MemeCoin Burst is your gateway to playful financial experiences, designed for everyone wanting to participate in the cryptocurrency boom!" />
      </div>
      <div id="how-to-buy" data-section="how-to-buy" className="scroll-mt-24">
        <HowToBuy3D title="How to Buy MemeCoin" steps={[
          { title: "Step 1", description: "Create a digital wallet", image: "/images/placeholder1.avif", position: "left", isCenter: false },
          { title: "Step 2", description: "Purchase on exchange", image: "/images/placeholder2.avif", position: "center", isCenter: true },
          { title: "Step 3", description: "Join our community", image: "/images/placeholder3.avif", position: "right", isCenter: false },
        ]} />
      </div>
      <div id="tokenomics" data-section="tokenomics" className="scroll-mt-24">
        <PatternTokenomics title="Tokenomics Overview" description="Clear and succinct metrics driving MemeCoin Burst." kpiItems={[{ value: "10M", description: "Total Supply" }, { value: "30%", description: "Liquidity" }, { value: "5%", description: "Project Development" }]} />
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <FooterLogoEmphasisBackgroundGradient logoSrc="/images/logo.svg" logoAlt="Logo" logoText="MemeCoin Burst" items={[{ label: "Privacy Policy", onClick: () => {} }, { label: "Terms of Service", onClick: () => {} }]} />
      </div>
    </SiteThemeProvider>
  );
}
