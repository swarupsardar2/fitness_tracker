import React, { useState } from "react";
import { mockSupplements } from "@/data/mockSupplements";
import { SupplementCard } from "@/components/dashboard/Cards";
import { FormInput } from "@/components/dashboard/FormComponents";

interface CartItem {
  id: string;
  name: string;
  price: number;
}

const SupplementMarketplace: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"price-asc" | "price-desc" | "rating">(
    "price-asc"
  );
  const [showCart, setShowCart] = useState(false);

  const filteredSupplements = mockSupplements
    .filter((supp) =>
      supp.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (supplement: typeof mockSupplements[0]) => {
    const isInCart = cart.some((item) => item.id === supplement.id);
    if (isInCart) {
      setCart(cart.filter((item) => item.id !== supplement.id));
    } else {
      setCart([...cart, { id: supplement.id, name: supplement.name, price: supplement.price }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Cart Badge */}
      <div className="bg-card border-b border-border py-6 sticky top-0 z-20">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-1">
              Supplement Store
            </h1>
            <p className="text-muted-foreground">
              {filteredSupplements.length} products available
            </p>
          </div>
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all"
          >
            🛒 Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar - Search & Filter */}
        <div className="lg:col-span-1 bg-card border-r border-border p-6 sticky top-20 max-h-[calc(100vh-80px)] overflow-y-auto">
          <h3 className="font-display text-lg font-bold text-foreground mb-4">
            SEARCH & FILTER
          </h3>

          <div className="mb-6">
            <FormInput
              placeholder="Search supplements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-foreground block mb-2">
              SORT BY
            </label>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "price-asc" | "price-desc" | "rating")
              }
              className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Cart Panel */}
          {showCart && (
            <div className="bg-card border border-border rounded-lg p-6 mb-6 sticky top-20">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Your Cart
              </h2>

              {cart.length > 0 ? (
                <>
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center bg-secondary rounded-lg p-3"
                      >
                        <div>
                          <p className="font-semibold text-foreground">
                            {item.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            ₹{item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-destructive hover:text-destructive/80 font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between mb-4">
                      <span className="font-display font-bold text-foreground">
                        Total:
                      </span>
                      <span className="font-display text-xl font-bold text-primary">
                        ₹{cartTotal.toLocaleString()}
                      </span>
                    </div>
                    <button className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all">
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  Your cart is empty
                </p>
              )}
            </div>
          )}

          {/* Products Grid */}
          <div className="bg-card border border-border rounded-lg p-6">
            {filteredSupplements.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredSupplements.map((supplement) => (
                  <SupplementCard
                    key={supplement.id}
                    {...supplement}
                    onAddToCart={() => handleAddToCart(supplement)}
                    inCart={cart.some((item) => item.id === supplement.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  No Products Found
                </h3>
                <p className="text-muted-foreground">
                  Try adjusting your search terms
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* FAQs Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">
            Common Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Are these products certified?
              </h3>
              <p className="text-muted-foreground text-sm">
                Yes, all our supplements are tested and certified by third-party laboratories.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                What's the delivery time?
              </h3>
              <p className="text-muted-foreground text-sm">
                Orders are delivered within 3-5 business days. Free shipping on orders above ₹500.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Can I return products?
              </h3>
              <p className="text-muted-foreground text-sm">
                Yes, 15-day return policy on unopened products.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Do you have a loyalty program?
              </h3>
              <p className="text-muted-foreground text-sm">
                Yes! Get 10% cashback on every purchase over ₹1000.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplementMarketplace;
