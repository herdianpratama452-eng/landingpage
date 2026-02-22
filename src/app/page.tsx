import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import TrustSignals from "@/components/TrustSignals";
import FeaturedProducts from "@/components/FeaturedProducts";
import ProductComparison from "@/components/ProductComparison";
import Booking from "@/components/Booking";

export default function Home() {
  return (
    <div className="bg-[#050505] min-h-screen">
      <Hero />
      <TrustSignals />
      <Categories />
      <FeaturedProducts />
      <ProductComparison />
      <Booking />
    </div>
  );
}
