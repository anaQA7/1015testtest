import Header from "@/components/Header";
import CategoryNav from "@/components/CategoryNav";
import SearchFilters from "@/components/SearchFilters";
import PropertyGrid from "@/components/PropertyGrid";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CategoryNav />
      <SearchFilters />
      <PropertyGrid />
      <Footer />
    </div>
  );
}