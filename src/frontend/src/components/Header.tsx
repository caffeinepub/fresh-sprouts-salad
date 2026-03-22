import { Leaf } from "lucide-react";

export function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            Fresh Sprouts
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a
            href="#menu"
            className="hover:text-foreground transition-colors"
            data-ocid="nav.link"
          >
            Menu
          </a>
          <a
            href="#order"
            className="hover:text-foreground transition-colors"
            data-ocid="nav.link"
          >
            Order
          </a>
          <a
            href="#payment"
            className="hover:text-foreground transition-colors"
            data-ocid="nav.link"
          >
            Payment
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium bg-accent text-accent-foreground px-3 py-1 rounded-full">
            🌿 100% Organic
          </span>
        </div>
      </div>
    </header>
  );
}
