import { Card } from "@/components/ui/card";
import { Sparkles, Heart, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Premium Quality",
      description: "Every fragrance is crafted using the finest ingredients sourced from around the world."
    },
    {
      icon: Heart,
      title: "Passionate Craft",
      description: "Our master perfumers pour their heart into creating unique and memorable scents."
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Recognized globally for excellence in fragrance creation and customer satisfaction."
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-luxury font-bold text-foreground mb-6">
              About <span className="text-gradient-gold">Arham Perfumes</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Founded with a passion for exceptional fragrances, Arham Perfumes has been crafting 
              luxury scents that capture emotions and create lasting memories. Our commitment to 
              quality and artistry has made us a trusted name in the world of premium perfumes.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Each bottle represents hours of careful blending, testing, and refinement to ensure 
              that every fragrance meets our exacting standards of excellence.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-luxury-black" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="card-luxury text-center">
              <div className="text-3xl font-bold text-gradient-gold mb-2">10+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </Card>
            
            <Card className="card-luxury text-center">
              <div className="text-3xl font-bold text-gradient-gold mb-2">50+</div>
              <div className="text-muted-foreground">Unique Fragrances</div>
            </Card>
            
            <Card className="card-luxury text-center">
              <div className="text-3xl font-bold text-gradient-gold mb-2">10K+</div>
              <div className="text-muted-foreground">Happy Customers</div>
            </Card>
            
            <Card className="card-luxury text-center">
              <div className="text-3xl font-bold text-gradient-gold mb-2">25+</div>
              <div className="text-muted-foreground">Awards Won</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;