import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { CartItem } from "../App";

type Props = {
  cart: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  onUpdateQty: (id: string, delta: number) => void;
};

export function OrderSummary({
  cart,
  subtotal,
  tax,
  total,
  onUpdateQty,
}: Props) {
  return (
    <aside
      id="order"
      className="bg-card rounded-2xl border border-border p-6 shadow-xs"
      data-ocid="order.panel"
    >
      <div className="flex items-center gap-2 mb-5">
        <ShoppingBag className="w-5 h-5 text-primary" />
        <h2 className="font-display text-xl font-bold text-foreground">
          Your Order
        </h2>
        {cart.length > 0 && (
          <span className="ml-auto text-xs font-semibold bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center">
            {cart.reduce((s, c) => s + c.qty, 0)}
          </span>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-10" data-ocid="order.empty_state">
          <div className="text-5xl mb-3">🥗</div>
          <p className="text-muted-foreground text-sm">
            Your bowl is empty.
            <br />
            Add some greens above!
          </p>
        </div>
      ) : (
        <>
          <ul className="space-y-3 mb-4">
            <AnimatePresence>
              {cart.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3"
                  data-ocid={`order.item.${i + 1}`}
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ₹{item.price} each
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-destructive/10 hover:border-destructive transition-colors"
                      onClick={() => onUpdateQty(item.id, -1)}
                      data-ocid={`order.delete_button.${i + 1}`}
                    >
                      {item.qty === 1 ? (
                        <Trash2 className="w-3 h-3 text-destructive" />
                      ) : (
                        <Minus className="w-3 h-3" />
                      )}
                    </button>
                    <span className="w-5 text-center text-sm font-bold">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-colors"
                      onClick={() => onUpdateQty(item.id, 1)}
                      data-ocid={`order.secondary_button.${i + 1}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="text-sm font-semibold text-foreground w-16 text-right">
                    ₹{item.price * item.qty}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <Separator className="my-4" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>GST (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-bold text-foreground text-base">
              <span>Total</span>
              <span className="text-primary">₹{total.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
