import SEOHead from "@/components/SEOHead";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import NewArrivals from "@/components/home/NewArrivals";
import CollectionBanner from "@/components/home/CollectionBanner";
import TrendingPicks from "@/components/home/TrendingPicks";
import BestSellers from "@/components/home/BestSellers";
import Newsletter from "@/components/home/Newsletter";
import Testimonials from "@/components/home/Testimonials";
import TrustStrip from "@/components/home/TrustStrip";

const Index = () => {
  return (
    <>
      <SEOHead
        title="Dwomoh Vogue — Walk Easy, Feel Good"
        description="Ghana's premier shoe brand. Shop Crosscross slides, Ahenema sandals, Ghana Made Birkens, and more. Free delivery over GH₵500."
        url="/"
      />
      <Hero />
      <Categories />
      <NewArrivals />
      <CollectionBanner />
      <TrendingPicks />
      <BestSellers />
      <Newsletter />
      <Testimonials />
      <TrustStrip />
    </>
  );
};

export default Index;
