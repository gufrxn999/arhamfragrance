import ProductCard from "./ProductCard";
import collectionImage from "@/assets/perfume-collection.jpg";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Arham Al Oud",
      price: "₹269.00",
      originalPrice: "₹399.00",
      image: "/images/arham-al-oud.jpg",
      rating: 5,
      reviews: 187
    },
    {
      id: 2,
      name: "Sabaya Gold",
      price: "₹269.00",
      originalPrice: "₹399.00",
      image: "/images/sabaya-gold.jpg",
      rating: 5,
      reviews: 142
    },
    {
      id: 3,
      name: "LevelUp",
      price: "₹199.00",
      originalPrice: "₹299.00",
      image: "/images/levelup.jpg",
      rating: 4,
      reviews: 98
    },
    {
      id: 4,
      name: "Sweetmist",
      price: "₹199.00",
      originalPrice: "₹299.00",
      image: "/images/sweetmist.jpg",
      rating: 4,
      reviews: 113
    },
    {
      id: 5,
      name: "Flowstate",
      price: "₹199.00",
      originalPrice: "₹299.00",
      image: "/images/flowstate.jpg",
      rating: 5,
      reviews: 156
    },
    {
      id: 6,
      name: "Cocoamelt",
      price: "₹199.00",
      originalPrice: "₹299.00",
      image: "/images/cocoamelt.jpg",
      rating: 4,
      reviews: 91
    }
  ];

  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-luxury font-bold text-foreground mb-4">
            Featured <span className="text-gradient-gold">Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium fragrances, each crafted with passion and expertise.
          </p>
        </div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image}
              rating={product.rating}
              reviews={product.reviews}
            />
          ))}
        </div>
        
        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-luxury text-lg px-8 py-4">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;