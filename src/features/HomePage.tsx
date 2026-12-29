import HeroSection from "../components/HeroSection";
import { useDelayedLoading } from "../components/hook/useDelayedLoading";

const ServicePage = () => {
  const isLoading = useDelayedLoading(1000);

  return (
    <main>
      <HeroSection isLoading={isLoading} />
    </main>
  );
};

export default ServicePage;
