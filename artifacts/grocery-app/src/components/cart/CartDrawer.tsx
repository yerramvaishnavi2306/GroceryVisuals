import { Fragment } from "react";
import { X, Trash2, ShoppingBag, Plus, Minus, ChevronRight, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, cn } from "@/lib/utils";

export function CartDrawer() {
  const { 
    isDrawerOpen, 
    closeDrawer, 
    items, 
    updateQuantity, 
    removeItem, 
    getCartTotal 
  } = useCart();

  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 499 ? 0 : 49;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <Fragment>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-background shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-white z-10">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-xl">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-display font-bold text-xl">My Cart</h2>
                <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2.5 py-1 rounded-full">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <button
                onClick={closeDrawer}
                className="p-2 hover:bg-secondary rounded-full transition-colors text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Delivery Alert */}
            <div className="px-6 py-3 bg-blue-50 border-b border-blue-100 flex items-start gap-3">
              <Truck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900">
                  {subtotal > 499 
                    ? "Yay! Free Delivery Unlocked." 
                    : `Add ${formatPrice(499 - subtotal)} more for Free Delivery.`}
                </p>
                <p className="text-xs text-blue-700 mt-0.5">Delivery to Sector 45, Gurgaon</p>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-70">
                  <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground">Your cart is empty</h3>
                  <p className="text-muted-foreground max-w-[250px]">
                    Looks like you haven't added anything to your cart yet.
                  </p>
                  <button 
                    onClick={closeDrawer}
                    className="mt-4 px-6 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 p-4 bg-white rounded-2xl border border-border shadow-sm group hover:border-primary/30 transition-colors">
                      <div className="w-20 h-20 rounded-xl bg-secondary/50 p-2 shrink-0 relative flex items-center justify-center overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-sm leading-snug line-clamp-2 pr-4">{item.name}</h4>
                            <button 
                              onClick={() => removeItem(item.id)}
                              className="text-muted-foreground hover:text-destructive transition-colors shrink-0 p-1 -mr-2 -mt-2"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{item.unit}</p>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="font-bold text-sm">
                            {formatPrice(item.price)}
                            {item.originalPrice > item.price && (
                              <span className="text-xs text-muted-foreground line-through ml-1.5 font-normal">
                                {formatPrice(item.originalPrice)}
                              </span>
                            )}
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3 bg-secondary rounded-lg p-1 border border-border">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center bg-white rounded-md shadow-sm hover:text-primary transition-colors text-foreground"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center bg-white rounded-md shadow-sm hover:text-primary transition-colors text-foreground"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="bg-white border-t border-border p-6 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Item Total</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      Delivery Fee
                    </span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? (
                        <span className="text-primary font-bold">FREE</span>
                      ) : (
                        formatPrice(deliveryFee)
                      )}
                    </span>
                  </div>
                  
                  {subtotal < 499 && (
                    <div className="text-xs text-muted-foreground pt-1">
                      Free delivery on orders above {formatPrice(499)}
                    </div>
                  )}

                  <div className="border-t border-border/50 pt-3 flex justify-between items-center">
                    <span className="font-bold text-base">To Pay</span>
                    <span className="font-display font-bold text-xl text-primary">{formatPrice(total)}</span>
                  </div>
                </div>

                <button className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-between px-6">
                  <span>Proceed to Pay</span>
                  <div className="flex items-center gap-1">
                    <span>{formatPrice(total)}</span>
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        </Fragment>
      )}
    </AnimatePresence>
  );
}
