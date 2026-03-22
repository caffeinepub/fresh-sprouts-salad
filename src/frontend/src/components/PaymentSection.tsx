import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { CartItem } from "../App";
import { CardPayment } from "./payment/CardPayment";
import { StripePayment } from "./payment/StripePayment";
import { UpiPayment } from "./payment/UpiPayment";

type Props = {
  total: number;
  cart: CartItem[];
  onSuccess: () => void;
};

type DeliveryDay = "monday" | "friday" | "";
type DeliverySlot = "morning" | "evening" | "";

export function PaymentSection({ total, cart, onSuccess }: Props) {
  const [activeTab, setActiveTab] = useState("upi");

  // Delivery state
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [stateVal, setStateVal] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryDay, setDeliveryDay] = useState<DeliveryDay>("");
  const [deliverySlot, setDeliverySlot] = useState<DeliverySlot>("");

  const deliveryComplete =
    street.trim() !== "" &&
    city.trim() !== "" &&
    stateVal.trim() !== "" &&
    pincode.trim() !== "" &&
    deliveryDay !== "" &&
    deliverySlot !== "";

  const dayBtnClass = (day: DeliveryDay) =>
    `flex-1 py-2 px-4 rounded-full text-sm font-semibold border transition-all ${
      deliveryDay === day
        ? "bg-primary text-primary-foreground border-primary shadow-sm"
        : "bg-transparent text-muted-foreground border-border hover:border-primary hover:text-foreground"
    }`;

  const slotBtnClass = (slot: DeliverySlot) =>
    `flex-1 py-2 px-4 rounded-full text-sm font-semibold border transition-all ${
      deliverySlot === slot
        ? "bg-primary text-primary-foreground border-primary shadow-sm"
        : "bg-transparent text-muted-foreground border-border hover:border-primary hover:text-foreground"
    }`;

  return (
    <section
      id="payment"
      className="bg-card rounded-2xl border border-border p-6 shadow-xs"
    >
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Payment
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          Choose your preferred payment method
        </p>
      </div>

      {cart.length === 0 && (
        <div
          className="text-center py-8 text-muted-foreground text-sm"
          data-ocid="payment.empty_state"
        >
          Add items to your order before proceeding to payment.
        </div>
      )}

      {cart.length > 0 && (
        <>
          {/* Delivery Info Block */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-6 space-y-5 bg-secondary/30 rounded-2xl border border-border p-5"
          >
            <div>
              <h3 className="font-semibold text-foreground text-base mb-1 flex items-center gap-2">
                <span>📍</span> Delivery Details
              </h3>
              <p className="text-xs text-muted-foreground">
                We deliver exclusively on Mondays and Fridays.
              </p>
            </div>

            {/* Address */}
            <div className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="street" className="text-sm font-medium">
                  Street Address
                </Label>
                <Input
                  id="street"
                  placeholder="12, MG Road, Flat 3A"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="rounded-xl"
                  data-ocid="delivery.input"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-2 space-y-1">
                  <Label htmlFor="city" className="text-sm font-medium">
                    City
                  </Label>
                  <Input
                    id="city"
                    placeholder="Bengaluru"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="rounded-xl"
                    data-ocid="delivery.input"
                  />
                </div>
                <div className="col-span-1 space-y-1">
                  <Label htmlFor="state" className="text-sm font-medium">
                    State
                  </Label>
                  <Input
                    id="state"
                    placeholder="KA"
                    maxLength={20}
                    value={stateVal}
                    onChange={(e) => setStateVal(e.target.value)}
                    className="rounded-xl"
                    data-ocid="delivery.input"
                  />
                </div>
                <div className="col-span-1 space-y-1">
                  <Label htmlFor="pincode" className="text-sm font-medium">
                    PIN Code
                  </Label>
                  <Input
                    id="pincode"
                    placeholder="560001"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) =>
                      setPincode(e.target.value.replace(/\D/g, ""))
                    }
                    className="rounded-xl"
                    data-ocid="delivery.input"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Day */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Delivery Day</Label>
              <div className="flex gap-3">
                <button
                  type="button"
                  className={dayBtnClass("monday")}
                  onClick={() => setDeliveryDay("monday")}
                  data-ocid="delivery.toggle"
                >
                  Monday
                </button>
                <button
                  type="button"
                  className={dayBtnClass("friday")}
                  onClick={() => setDeliveryDay("friday")}
                  data-ocid="delivery.toggle"
                >
                  Friday
                </button>
              </div>
            </div>

            {/* Delivery Time Slot */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Delivery Time</Label>
              <div className="flex gap-3">
                <button
                  type="button"
                  className={slotBtnClass("morning")}
                  onClick={() => setDeliverySlot("morning")}
                  data-ocid="delivery.toggle"
                >
                  🌅 6am – 8am
                </button>
                <button
                  type="button"
                  className={slotBtnClass("evening")}
                  onClick={() => setDeliverySlot("evening")}
                  data-ocid="delivery.toggle"
                >
                  🌆 5pm – 8pm
                </button>
              </div>
            </div>

            {deliveryComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-xs text-accent font-medium"
              >
                <span>✅</span>
                <span>
                  Delivering to {city} on{" "}
                  {deliveryDay === "monday" ? "Monday" : "Friday"},{" "}
                  {deliverySlot === "morning" ? "6am–8am" : "5pm–8pm"}
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Payment Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            data-ocid="payment.panel"
          >
            <TabsList className="grid grid-cols-3 mb-6 bg-secondary rounded-xl p-1 h-12">
              <TabsTrigger
                value="upi"
                className="rounded-lg text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-xs"
                data-ocid="payment.tab"
              >
                📱 UPI
              </TabsTrigger>
              <TabsTrigger
                value="card"
                className="rounded-lg text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-xs"
                data-ocid="payment.tab"
              >
                💳 Card
              </TabsTrigger>
              <TabsTrigger
                value="stripe"
                className="rounded-lg text-sm font-medium data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-xs"
                data-ocid="payment.tab"
              >
                ⚡ Stripe
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <TabsContent
                  value="upi"
                  forceMount
                  className={activeTab !== "upi" ? "hidden" : ""}
                >
                  <UpiPayment
                    total={total}
                    onSuccess={onSuccess}
                    deliveryComplete={deliveryComplete}
                  />
                </TabsContent>
                <TabsContent
                  value="card"
                  forceMount
                  className={activeTab !== "card" ? "hidden" : ""}
                >
                  <CardPayment
                    total={total}
                    onSuccess={onSuccess}
                    deliveryComplete={deliveryComplete}
                  />
                </TabsContent>
                <TabsContent
                  value="stripe"
                  forceMount
                  className={activeTab !== "stripe" ? "hidden" : ""}
                >
                  <StripePayment
                    total={total}
                    cart={cart}
                    deliveryComplete={deliveryComplete}
                  />
                </TabsContent>
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </>
      )}
    </section>
  );
}
