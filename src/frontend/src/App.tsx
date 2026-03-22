import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { OrderSummary } from "./components/OrderSummary";
import { PaymentSection } from "./components/PaymentSection";
import { SaladMenu } from "./components/SaladMenu";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  emoji: string;
  qty: number;
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c,
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    );
  };

  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center p-12" data-ocid="order.success_state">
            <div className="text-8xl mb-6">🌿</div>
            <h2 className="font-display text-4xl font-bold text-primary mb-3">
              Order Placed!
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Your fresh salad will be delivered on your chosen day.
            </p>
            <button
              type="button"
              onClick={() => {
                setOrderPlaced(false);
                clearCart();
              }}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity"
              data-ocid="order.primary_button"
            >
              Order Again
            </button>
          </div>
        </main>
        <Footer />
        <Toaster />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <Hero />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-10">
              <SaladMenu cart={cart} onAdd={addToCart} />
              <PaymentSection
                total={total}
                cart={cart}
                onSuccess={() => setOrderPlaced(true)}
              />
            </div>
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <OrderSummary
                  cart={cart}
                  subtotal={subtotal}
                  tax={tax}
                  total={total}
                  onUpdateQty={updateQty}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
