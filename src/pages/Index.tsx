import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedBooks } from "@/components/home/FeaturedBooks";
import { BestSellers } from "@/components/home/BestSellers";
import { NewArrivals } from "@/components/home/NewArrivals";
import { PromoSection } from "@/components/home/PromoSection";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <FeaturedBooks />
        <BestSellers />
        <NewArrivals />
        <PromoSection />
      </main>
      
    </div>
  );
};

export default Index;
