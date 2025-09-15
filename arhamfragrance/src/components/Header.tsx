import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-luxury font-bold text-luxury-black">
              Arham Perfumes
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-luxury-gold transition-colors">
              Home
            </a>
            <a href="#products" className="text-foreground hover:text-luxury-gold transition-colors">
              Products
            </a>
            <a href="#about" className="text-foreground hover:text-luxury-gold transition-colors">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-luxury-gold transition-colors">
              Contact
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hover:text-luxury-gold">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button className="btn-luxury hidden sm:inline-flex">
              Shop Now
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;