import { Heart, Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "About Us", href: "#about" },
      { name: "Our Story", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press", href: "#" }
    ],
    products: [
      { name: "Men's Fragrances", href: "#" },
      { name: "Women's Fragrances", href: "#" },
      { name: "Unisex Collection", href: "#" },
      { name: "Gift Sets", href: "#" }
    ],
    support: [
      { name: "Contact Us", href: "#contact" },
      { name: "Shipping Info", href: "#" },
      { name: "Returns", href: "#" },
      { name: "Size Guide", href: "#" }
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Refund Policy", href: "#" }
    ]
  };

  return (
    <footer className="bg-luxury-black text-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-luxury font-bold text-gradient-gold mb-4">
              Arham Perfumes
            </h3>
            <p className="text-luxury-white/80 mb-6 leading-relaxed">
              Crafting luxury fragrances that capture emotions and create lasting memories. 
              Experience the art of perfumery with our exquisite collection.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-luxury-white hover:text-luxury-gold">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-luxury-white hover:text-luxury-gold">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-luxury-white hover:text-luxury-gold">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold text-luxury-gold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-luxury-white/80 hover:text-luxury-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-luxury-gold mb-4">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-luxury-white/80 hover:text-luxury-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-luxury-gold mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-luxury-white/80 hover:text-luxury-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-luxury-gold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-luxury-white/80 hover:text-luxury-gold transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-luxury-white/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-luxury-white/60 text-sm">
              © 2024 Arham Perfumes. All rights reserved.
            </p>
            <p className="text-luxury-white/60 text-sm flex items-center mt-4 md:mt-0">
              Made with <Heart className="h-4 w-4 text-luxury-gold mx-1" /> for fragrance lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;