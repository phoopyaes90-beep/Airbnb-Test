import { useState } from "react";
import { listingSections } from "./data";
import ListingSection from "./ListingSection";
import ListingSectionSkeleton from "../layout/ui/ListingSectionSkeleton";
import AuthModal from "../auth/AuthModal";


type HeroSectionProps = {
  isLoading?: boolean;
};

const HeroSection = ({ isLoading = false }: HeroSectionProps) => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  if (isLoading) {
    return (
      <div>
        {listingSections.map((section) => (
          <ListingSectionSkeleton
            key={section.id}
            cardCount={section.items.length || 6}
          />
        ))}
      </div>
    );
  }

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
