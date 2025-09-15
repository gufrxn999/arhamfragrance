import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  reviews: number;
}

const ProductCard = ({ name, price, originalPrice, image, rating, reviews }: ProductCardProps) => {
  return (
    <Card className="card-luxury group cursor-pointer">
      {/* Image */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img 
          src={image} 
          alt={name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <Button 
          size="icon" 
          className="absolute top-4 right-4 bg-luxury-white text-luxury-black hover:bg-luxury-gold opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <ShoppingCart className="h-4 w-4" />
        </Button>
      </div>
      
      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-semibold text-lg text-foreground group-hover:text-luxury-gold transition-colors">
          {name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-4 w-4 ${i < rating ? 'text-luxury-gold fill-current' : 'text-muted-foreground'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({reviews})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-luxury-gold">{price}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
          )}
        </div>
        
        <Button className="w-full btn-luxury">
          Add to Cart
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;