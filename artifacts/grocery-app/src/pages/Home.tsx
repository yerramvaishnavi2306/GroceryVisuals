import { useState, useMemo } from "react";
import { Search, Frown } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryList } from "@/components/home/CategoryList";
import { ProductCard } from "@/components/product/ProductCard";
import { products, Category } from "@/data/products";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Extract unique categories from products
  const categories: Category[] = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category)))
  ];

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  // Separate "Today's Best Deals" (products with highest discount)
  const deals = useMemo(() => {
    if (searchQuery) return []; // Don't show deals section when searching
    
    return products
      .filter((p) => p.originalPrice > p.price)
      .sort((a, b) => {
        const discountA = (a.originalPrice - a.price) / a.originalPrice;
        const discountB = (b.originalPrice - b.price) / b.originalPrice;
        return discountB - discountA;
      })
      .slice(0, 5);
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col pt-24 bg-background">
      <Navbar onSearch={setSearchQuery} />
      <CartDrawer />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6">
        
        {/* Only show Hero & Deals if not searching */}
        {!searchQuery && activeCategory === "All" && (
          <>
            <section className="mb-12">
              <HeroBanner />
            </section>

            {deals.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-bold text-2xl">Today's Best Deals</h2>
                  <button className="text-primary font-bold text-sm hover:underline">View All</button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                  {deals.map((product) => (
                    <ProductCard key={`deal-${product.id}`} product={product} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Categories & Products */}
        <section>
          <div className="sticky top-[80px] z-30 bg-background/95 backdrop-blur-sm pt-4 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6 border-b border-border/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-2xl">
                {searchQuery ? `Search Results for "${searchQuery}"` : "Shop by Category"}
              </h2>
              {filteredProducts.length > 0 && (
                <span className="text-sm font-semibold text-muted-foreground bg-secondary px-3 py-1 rounded-full">
                  {filteredProducts.length} Items
                </span>
              )}
            </div>
            
            {!searchQuery && (
              <CategoryList 
                categories={categories}
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
              />
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 pb-12">
              {filteredProducts.map((product) => (
                <ProductCard key={`product-${product.id}`} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-dashed border-border">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display font-bold text-xl mb-2">No products found</h3>
              <p className="text-muted-foreground max-w-md">
                We couldn't find any products matching "{searchQuery}" in this category. Try adjusting your search or category filters.
              </p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="mt-6 px-6 py-2.5 bg-secondary text-foreground font-bold rounded-xl hover:bg-primary hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
