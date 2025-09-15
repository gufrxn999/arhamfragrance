import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-perfume.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-luxury opacity-90"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-luxury font-bold text-luxury-white mb-6 animate-fade-in">
            Luxury
            <span className="block text-gradient-gold">Fragrances</span>
            Collection
          </h1>
          
          <p className="text-lg md:text-xl text-luxury-white/90 mb-8 max-w-2xl animate-fade-in animation-delay-200">
            Discover our exquisite collection of premium perfumes crafted with the finest ingredients. 
            Each fragrance tells a unique story of elegance and sophistication.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in animation-delay-400">
            <Button className="btn-luxury text-lg px-8 py-4">
              Explore Collection
            </Button>
            <Button variant="outline" className="text-luxury-white border-luxury-white hover:bg-luxury-white hover:text-luxury-black text-lg px-8 py-4">
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-luxury-white" />
      </div>
    </section>
  );
};

export default Hero;