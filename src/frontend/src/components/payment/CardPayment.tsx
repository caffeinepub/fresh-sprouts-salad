import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, CreditCard, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  total: number;
  onSuccess: () => void;
  deliveryComplete: boolean;
};

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

export function CardPayment({ total, onSuccess, deliveryComplete }: Props) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = async () => {
    if (!deliveryComplete) {
      toast.error("Please complete your delivery details above first.");
      return;
    }
    if (cardNumber.replace(/\s/g, "").length < 16) {
      toast.error("Please enter a valid 16-digit card number");
      return;
    }
    if (!expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
      toast.error("Please enter a valid expiry date (MM/YY)");
      return;
    }
    if (cvv.length < 3) {
      toast.error("Please enter a valid CVV");
      return;
    }
    if (!name.trim()) {
      toast.error("Please enter the cardholder name");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setSuccess(true);
    toast.success("Payment successful!");
    setTimeout(onSuccess, 1200);
  };

  const cardType = () => {
    const num = cardNumber.replace(/\s/g, "");
    if (num.startsWith("4")) return "Visa";
    if (num.startsWith("5")) return "Mastercard";
    if (num.startsWith("3")) return "Amex";
    return "";
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {!success ? (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Card Preview */}
            <div
              className="relative h-40 rounded-2xl overflow-hidden p-5 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.32 0.1 155), oklch(0.5 0.14 150))",
              }}
            >
              <div className="flex justify-between items-start">
                <CreditCard className="w-8 h-8 opacity-80" />
                <span className="text-sm font-semibold opacity-90">
                  {cardType() || "Card"}
                </span>
              </div>
              <div className="mt-4 font-mono text-lg tracking-widest opacity-90">
                {cardNumber || "•••• •••• •••• ••••"}
              </div>
              <div className="flex justify-between mt-3 text-sm opacity-80">
                <span>{name || "CARDHOLDER NAME"}</span>
                <span>{expiry || "MM/YY"}</span>
              </div>
            </div>

            <div className="bg-secondary/60 rounded-xl p-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Amount</span>
              <span className="font-bold text-primary text-lg">
                ₹{total.toFixed(2)}
              </span>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Card Number</Label>
                <Input
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(formatCardNumber(e.target.value))
                  }
                  className="rounded-xl font-mono tracking-wider"
                  data-ocid="payment.input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-sm font-medium">Expiry Date</Label>
                  <Input
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    className="rounded-xl"
                    data-ocid="payment.input"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-sm font-medium">CVV</Label>
                  <Input
                    placeholder="•••"
                    type="password"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                    className="rounded-xl"
                    data-ocid="payment.input"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-sm font-medium">Cardholder Name</Label>
                <Input
                  placeholder="Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value.toUpperCase())}
                  className="rounded-xl uppercase tracking-wide"
                  data-ocid="payment.input"
                />
              </div>
            </div>

            <Button
              className="w-full rounded-full bg-primary text-primary-foreground hover:opacity-90 h-12 text-base font-semibold"
              onClick={handlePay}
              disabled={loading}
              data-ocid="payment.submit_button"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                "💳"
              )}
              {loading ? "Processing Payment..." : `Pay ₹${total.toFixed(2)}`}
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <span>🔒</span>
              <span>256-bit SSL encrypted. Your card details are safe.</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6 space-y-3"
            data-ocid="payment.success_state"
          >
            <CheckCircle2 className="w-16 h-16 text-accent mx-auto" />
            <h3 className="font-display text-xl font-bold text-foreground">
              Payment Successful!
            </h3>
            <p className="text-muted-foreground text-sm">
              Your order has been confirmed. Redirecting...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
