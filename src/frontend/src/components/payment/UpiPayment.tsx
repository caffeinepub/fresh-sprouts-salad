import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  total: number;
  onSuccess: () => void;
  deliveryComplete: boolean;
};

// Deterministic QR-like pattern with stable IDs
const QR_CELLS: { id: string; filled: boolean }[] = Array.from(
  { length: 49 },
  (_, i) => {
    const row = Math.floor(i / 7);
    const col = i % 7;
    const filled =
      (row < 2 && col < 2) ||
      (row < 2 && col > 4) ||
      (row > 4 && col < 2) ||
      (i * 7 + row * 3 + col * 11) % 3 !== 0;
    return { id: `r${row}c${col}`, filled };
  },
);

export function UpiPayment({ total, onSuccess, deliveryComplete }: Props) {
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"form" | "qr" | "done">("form");

  const handlePay = async () => {
    if (!deliveryComplete) {
      toast.error("Please complete your delivery details above first.");
      return;
    }
    if (!upiId.match(/^[\w.]+@[\w]+$/)) {
      toast.error("Please enter a valid UPI ID (e.g. name@upi)");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep("qr");
  };

  const handleConfirmPayment = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setStep("done");
    toast.success("Payment confirmed!");
    setTimeout(onSuccess, 1000);
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="bg-secondary/60 rounded-xl p-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Amount to Pay
              </span>
              <span className="font-display text-2xl font-bold text-primary">
                ₹{total.toFixed(2)}
              </span>
            </div>
            <div className="space-y-2">
              <Label htmlFor="upi-id" className="text-sm font-medium">
                UPI ID
              </Label>
              <Input
                id="upi-id"
                placeholder="yourname@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="rounded-xl"
                data-ocid="payment.input"
              />
              <p className="text-xs text-muted-foreground">
                Enter your UPI ID linked to your bank (e.g. john@okaxis,
                9876543210@upi)
              </p>
            </div>
            <Button
              className="w-full rounded-full bg-primary text-primary-foreground hover:opacity-90 h-12 text-base font-semibold"
              onClick={handlePay}
              disabled={loading}
              data-ocid="payment.primary_button"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                "📱"
              )}
              {loading ? "Generating QR..." : "Pay Now"}
            </Button>
          </motion.div>
        )}

        {step === "qr" && (
          <motion.div
            key="qr"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Scan this QR code with any UPI app to complete payment
            </p>
            <div
              className="mx-auto w-48 h-48 bg-white border-4 border-primary rounded-2xl p-3 flex items-center justify-center shadow-green"
              data-ocid="payment.canvas_target"
            >
              <div className="w-full h-full grid grid-cols-7 gap-0.5">
                {QR_CELLS.map((cell) => (
                  <div
                    key={cell.id}
                    className="rounded-sm"
                    style={{
                      background: cell.filled
                        ? "oklch(0.28 0.09 155)"
                        : "white",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="bg-secondary/60 rounded-xl p-3 inline-block">
              <p className="text-xs text-muted-foreground">Paying to</p>
              <p className="font-semibold text-foreground">{upiId}</p>
              <p className="text-primary font-bold text-lg">
                ₹{total.toFixed(2)}
              </p>
            </div>
            <Button
              className="w-full rounded-full bg-primary text-primary-foreground hover:opacity-90 h-12 text-base font-semibold"
              onClick={handleConfirmPayment}
              disabled={loading}
              data-ocid="payment.confirm_button"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                "✓"
              )}
              {loading ? "Verifying Payment..." : "I've Paid — Confirm"}
            </Button>
            <button
              type="button"
              className="text-sm text-muted-foreground underline"
              onClick={() => setStep("form")}
              data-ocid="payment.cancel_button"
            >
              Back
            </button>
          </motion.div>
        )}

        {step === "done" && (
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
              Your order is confirmed. Redirecting...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
