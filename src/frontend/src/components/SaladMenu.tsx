import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { CartItem } from "../App";

const SALADS = [
  {
    id: "sprouts",
    name: "Fresh Sprouts Salad",
    emoji: "🌿",
    description:
      "A vibrant, nutrient-packed salad made fresh daily with hand-picked sprouts and crisp vegetables.",
    image: "/assets/generated/salad-sprouts.dim_400x300.jpg",
    badge: "Fresh & Healthy",
    ingredients: [
      "Bean Sprouts",
      "Moong Dal Sprouts",
      "Cherry Tomatoes",
      "Cucumber",
      "Carrot",
      "Onion",
      "Green Chilli",
      "Coriander",
      "Lemon Juice",
      "Chaat Masala",
      "Rock Salt",
      "Pomegranate Seeds",
    ],
    sizes: [
      { id: "sprouts-150g", label: "150g", price: 75 },
      { id: "sprouts-350g", label: "350g", price: 150 },
    ],
  },
  {
    id: "garden",
    name: "Classic Garden Salad",
    emoji: "🥗",
    description:
      "A timeless garden classic loaded with crisp greens, colourful veggies, and a light olive-lemon dressing.",
    image: "/assets/generated/salad-garden.dim_400x300.jpg",
    badge: "Garden Fresh",
    ingredients: [
      "Lettuce",
      "Cherry Tomatoes",
      "Cucumber",
      "Bell Pepper",
      "Carrot",
      "Onion",
      "Olives",
      "Feta Cheese",
      "Olive Oil",
      "Lemon Juice",
      "Black Pepper",
      "Salt",
    ],
    sizes: [
      { id: "garden-150g", label: "150g", price: 75 },
      { id: "garden-350g", label: "350g", price: 150 },
    ],
  },
];

type Props = {
  cart: CartItem[];
  onAdd: (item: Omit<CartItem, "qty">) => void;
};

function SaladCard({
  salad,
  index,
  onAdd,
}: {
  salad: (typeof SALADS)[number];
  index: number;
  onAdd: (item: Omit<CartItem, "qty">) => void;
}) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const handleAdd = () => {
    if (!selectedSize) return;
    const size = salad.sizes.find((s) => s.id === selectedSize);
    if (!size) return;
    onAdd({
      id: size.id,
      name: `${salad.name} (${size.label})`,
      price: size.price,
      emoji: salad.emoji,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-card rounded-2xl overflow-hidden border border-border shadow-xs"
      data-ocid={`menu.item.${index + 1}`}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={salad.image}
          alt={salad.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-800">
            {salad.badge}
          </span>
        </div>
        <div className="absolute top-4 right-4 text-4xl">{salad.emoji}</div>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-foreground text-2xl mb-2">
          {salad.name}
        </h3>
        <p className="text-muted-foreground leading-relaxed mb-5">
          {salad.description}
        </p>

        {/* Ingredients */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Ingredients
          </p>
          <div className="flex flex-wrap gap-2">
            {salad.ingredients.map((ing) => (
              <span
                key={ing}
                className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full border border-border font-medium"
              >
                {ing}
              </span>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-foreground mb-3">
            Select Size
          </p>
          <div className="flex gap-4">
            {salad.sizes.map((size) => (
              <button
                key={size.id}
                type="button"
                onClick={() => setSelectedSize(size.id)}
                className={`flex-1 py-4 px-6 rounded-2xl border-2 transition-all font-semibold text-center ${
                  selectedSize === size.id
                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
                data-ocid="menu.toggle"
              >
                <div className="text-lg font-bold">{size.label}</div>
                <div className="text-base mt-0.5">₹{size.price}</div>
              </button>
            ))}
          </div>
          {!selectedSize && (
            <p className="text-xs text-muted-foreground mt-2">
              Please select a size to add to your order.
            </p>
          )}
        </div>

        <Button
          className="w-full rounded-full bg-primary text-primary-foreground hover:opacity-90 h-12 text-base font-semibold disabled:opacity-50"
          onClick={handleAdd}
          disabled={!selectedSize}
          data-ocid={`menu.primary_button.${index + 1}`}
        >
          <Plus className="w-4 h-4 mr-2" />
          {selectedSize
            ? `Add to Order — ₹${salad.sizes.find((s) => s.id === selectedSize)?.price}`
            : "Select a size first"}
        </Button>
      </div>
    </motion.div>
  );
}

export function SaladMenu({ onAdd }: Props) {
  return (
    <section id="menu">
      <div className="mb-6">
        <h2 className="font-display text-3xl font-bold text-foreground">
          Our Salads
        </h2>
        <p className="text-muted-foreground mt-1">
          Freshly prepared daily with hand-picked ingredients and organic
          produce
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {SALADS.map((salad, i) => (
          <SaladCard key={salad.id} salad={salad} index={i} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}
