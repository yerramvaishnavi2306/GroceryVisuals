import { Category } from "@/data/products";
import { cn } from "@/lib/utils";

interface CategoryListProps {
  categories: Category[];
  activeCategory: Category;
  onSelect: (category: Category) => void;
}

export function CategoryList({ categories, activeCategory, onSelect }: CategoryListProps) {
  return (
    <div className="w-full relative">
      {/* Gradient fades for scroll indication */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none md:hidden" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-4 pt-1 px-1 snap-x">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={cn(
              "snap-start whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border",
              activeCategory === category
                ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                : "bg-white text-foreground border-border hover:border-primary/50 hover:bg-secondary/50"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
