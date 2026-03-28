import { Plus, Minus, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { getItemQuantity, addItem, updateQuantity, removeItem } = useCart();
  const quantity = getItemQuantity(product.id);

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
  };

  const handleUpdateQuantity = (e: React.MouseEvent, newQuantity: number) => {
    e.stopPropagation();
    if (newQuantity <= 0) {
      removeItem(product.id);
    } else {
      updateQuantity(product.id, newQuantity);
    }
  };

  return (
    <div className="group bg-white rounded-2xl p-3 border border-border hover:border-primary/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full relative">
      
      {/* Badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
        {discount > 0 && (
          <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
            {discount}% OFF
          </span>
        )}
        {product.badge && product.badge !== 'Sale' && (
          <span className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm text-white",
            product.badge === 'Organic' ? "bg-emerald-600" : 
            product.badge === 'New' ? "bg-blue-500" : 
            "bg-accent"
          )}>
            {product.badge}
          </span>
        )}
      </div>

      {/* Image Container */}
      <div className="aspect-square w-full bg-secondary/30 rounded-xl mb-3 p-4 flex items-center justify-center overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          loading="lazy"
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-1 text-[11px] font-medium text-amber-500 mb-1.5 bg-amber-50 w-fit px-1.5 py-0.5 rounded">
          <Star className="w-3 h-3 fill-amber-500" />
          <span>{product.rating}</span>
          <span className="text-muted-foreground ml-0.5">({product.reviews})</span>
        </div>
        
        <h3 className="font-semibold text-sm leading-tight text-foreground line-clamp-2 mb-1">
          {product.name}
        </h3>
        
        <p className="text-xs text-muted-foreground mb-3 font-medium">
          {product.unit}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <span className="font-bold text-sm text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[11px] text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          {quantity === 0 ? (
            <button
              onClick={handleAddClick}
              className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white px-4 py-1.5 rounded-lg font-bold text-xs transition-colors"
            >
              ADD
            </button>
          ) : (
            <div className="flex items-center bg-primary text-white rounded-lg overflow-hidden border border-primary shadow-sm h-8">
              <button 
                onClick={(e) => handleUpdateQuantity(e, quantity - 1)}
                className="w-8 h-full flex items-center justify-center hover:bg-primary/80 transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-bold w-6 text-center">{quantity}</span>
              <button 
                onClick={(e) => handleUpdateQuantity(e, quantity + 1)}
                className="w-8 h-full flex items-center justify-center hover:bg-primary/80 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
