import { useState } from "react";
import ListingSection from "./ListingSection";
import ListingSectionSkeleton from "../layout/ui/ListingSectionSkeleton";
import AuthModal from "../auth/AuthModal";
import { useAuth } from "../../contexts/authContext";
import { useHotelsQuery } from "../../services/hotelList/queries";

type HeroSectionProps = {
  isLoading?: boolean;
};

const HeroSection = ({ isLoading = false }: HeroSectionProps) => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const {
    data: hotels = [],
    isLoading: isHotelsLoading,
    isError,
  } = useHotelsQuery();

  const showLoading = isLoading || isHotelsLoading;

  const handleOpenAuth = () => {
    if (isAuthLoading || isAuthenticated) return;
    setIsAuthOpen(true);
  };

  if (showLoading) {
    return (
      <div>
        <ListingSectionSkeleton cardCount={6} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center text-sm text-red-600">
        Failed to load hotels.
      </div>
    );
  }

  return (
    <div>
      <ListingSection
        title="Hotels Lists"
        subtitle="Explore available hotels"
        href="/hotels"
        items={hotels}
        onOpenAuth={handleOpenAuth}
      />

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default HeroSection;
