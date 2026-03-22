import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, ExternalLink, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { CartItem } from "../../App";
import { useActor } from "../../hooks/useActor";

type CheckoutSession = {
  id: string;
  url: string;
};

type Props = {
  total: number;
  cart: CartItem[];
  deliveryComplete: boolean;
};

function useCreateCheckoutSession() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (
      items: { name: string; price: number; qty: number }[],
    ): Promise<CheckoutSession> => {
      if (!actor) throw new Error("Actor not available");
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/payment-success`;
      const cancelUrl = `${baseUrl}/payment-failure`;

      const shoppingItems = items.map((item) => ({
        name: item.name,
        price: BigInt(Math.round(item.price * 100)),
        quantity: BigInt(item.qty),
      }));

      const result = await (actor as any).createCheckoutSession(
        shoppingItems,
        successUrl,
        cancelUrl,
      );
      const session = JSON.parse(result) as CheckoutSession;
      if (!session?.url) throw new Error("Stripe session missing url");
      return session;
    },
  });
}

export function StripePayment({ total, cart, deliveryComplete }: Props) {
  const createCheckoutSession = useCreateCheckoutSession();
  const [error, setError] = useState<string | null>(null);

  const handleStripeCheckout = async () => {
    if (!deliveryComplete) {
      toast.error("Please complete your delivery details above first.");
      return;
    }
    setError(null);
    try {
      const items = cart.map((c) => ({
        name: c.name,
        price: c.price,
        qty: c.qty,
      }));
      const session = await createCheckoutSession.mutateAsync(items);
      if (!session?.url) throw new Error("Stripe session missing url");
      window.location.href = session.url;
    } catch (err: any) {
      setError(err?.message ?? "Failed to initiate Stripe checkout");
    }
  };

  return (
    <div className="space-y-5">
      {/* Amount display */}
      <div className="bg-secondary/60 rounded-xl p-4 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Amount to Pay</span>
        <span className="font-display text-2xl font-bold text-primary">
          ₹{total.toFixed(2)}
        </span>
      </div>

      {/* Stripe branding */}
      <div className="rounded-2xl border border-border p-5 text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "oklch(0.55 0.18 280)" }}
          >
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <div className="text-left">
            <p className="font-semibold text-foreground">Stripe Checkout</p>
            <p className="text-xs text-muted-foreground">
              Secure payment processing
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          You'll be redirected to Stripe's secure checkout page to complete your
          payment with your preferred card or wallet.
        </p>
        <div className="flex flex-wrap justify-center gap-2 text-xs">
          {["Visa", "Mastercard", "Amex", "RuPay", "Net Banking"].map(
            (method) => (
              <span
                key={method}
                className="bg-secondary px-2 py-0.5 rounded-full text-muted-foreground font-medium"
              >
                {method}
              </span>
            ),
          )}
        </div>
      </div>

      {error && (
        <div
          className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-xl px-4 py-3"
          data-ocid="payment.error_state"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button
        className="w-full rounded-full h-12 text-base font-semibold text-white"
        style={{ background: "oklch(0.45 0.18 280)" }}
        onClick={handleStripeCheckout}
        disabled={createCheckoutSession.isPending}
        data-ocid="payment.primary_button"
      >
        {createCheckoutSession.isPending ? (
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
        ) : (
          <ExternalLink className="w-4 h-4 mr-2" />
        )}
        {createCheckoutSession.isPending
          ? "Redirecting to Stripe..."
          : `Pay ₹${total.toFixed(2)} with Stripe`}
      </Button>

      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <span>🔒</span>
        <span>
          Powered by Stripe. Your payment info is never stored on our servers.
        </span>
      </div>
    </div>
  );
}
