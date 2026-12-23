import { useState } from "react";
import { listingSections } from "./data";
import ListingSection from "./ListingSection";
import AuthModal from "../auth/AuthModal";


const HeroSection = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div>
      {listingSections.map((section) => (
        <ListingSection
          key={section.id}
          title={section.title}
          subtitle={section.subtitle}
          href={section.href}
          items={section.items}
          onOpenAuth={() => setIsAuthOpen(true)}
        />
      ))}

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default HeroSection;
