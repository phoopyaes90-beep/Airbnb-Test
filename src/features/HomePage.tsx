import HeroSection from "../components/HeroSection";
import { useDelayedLoading } from "../components/hook/useDelayedLoading";
import Footer from "../components/layout/footer";
import Navbar from "../components/layout/navbar";


const ServicePage = () => {
  const isLoading = useDelayedLoading(1000); 

  return (
    <>
      <Navbar isLoading={isLoading} />
      <main>
        <HeroSection isLoading={isLoading} />
      </main>
      <Footer />
    </>
  );
};

export default ServicePage;
