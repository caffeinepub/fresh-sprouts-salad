import { motion } from "motion/react";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "oklch(0.28 0.09 155)" }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url('/assets/generated/salad-hero.dim_1200x600.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, oklch(0.22 0.09 155 / 0.85), oklch(0.28 0.09 155 / 0.5))",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-xl"
        >
          <div
            className="inline-flex items-center gap-2 text-sm font-medium mb-4 px-3 py-1 rounded-full"
            style={{
              background: "oklch(0.55 0.14 150 / 0.25)",
              color: "oklch(0.88 0.1 145)",
            }}
          >
            🌱 Farm to Bowl
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
            Fresh Sprouts <br />
            <span style={{ color: "oklch(0.78 0.15 145)" }}>Salad Bar</span>
          </h1>
          <p className="text-lg" style={{ color: "oklch(0.88 0.04 145)" }}>
            Handcrafted salads made with locally sourced organic ingredients.
            Nourish your body, delight your senses.
          </p>
          <div
            className="flex gap-4 mt-8 text-sm"
            style={{ color: "oklch(0.78 0.1 145)" }}
          >
            <span className="flex items-center gap-1">
              ✓ Gluten-free options
            </span>
            <span className="flex items-center gap-1">✓ Vegan-friendly</span>
            <span className="flex items-center gap-1">✓ No preservatives</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
