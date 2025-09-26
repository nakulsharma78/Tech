import { Star, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Smartphones",
    price: 1199,
    originalPrice: 1299,
    rating: 4.9,
    reviews: 2847,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    badge: "Bestseller",
    badgeColor: "bg-tech-green"
  },
  {
    id: 2,
    name: "MacBook Pro 16\"",
    category: "Computers",
    price: 2499,
    originalPrice: 2699,
    rating: 4.8,
    reviews: 1532,
    image: "https://images.unsplash.com/photo-1541807084-5b52b6ee5def?w=400&h=400&fit=crop",
    badge: "New",
    badgeColor: "bg-tech-blue"
  },
  {
    id: 3,
    name: "Sony Alpha 7R V",
    category: "Cameras",
    price: 3899,
    originalPrice: 4199,
    rating: 4.9,
    reviews: 896,
    image: "https://images.unsplash.com/photo-1606983340077-7592fe2283db?w=400&h=400&fit=crop",
    badge: "Pro",
    badgeColor: "bg-tech-purple"
  },
  {
    id: 4,
    name: "AirPods Pro 2",
    category: "Audio",
    price: 249,
    originalPrice: 279,
    rating: 4.7,
    reviews: 4521,
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop",
    badge: "Popular",
    badgeColor: "bg-tech-cyan"
  },
  {
    id: 5,
    name: "Apple Watch Ultra 2",
    category: "Wearables",
    price: 799,
    originalPrice: 849,
    rating: 4.8,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1579586337278-3f436f25d4d6?w=400&h=400&fit=crop",
    badge: "Limited",
    badgeColor: "bg-tech-orange"
  },
  {
    id: 6,
    name: "Gaming Laptop RTX 4080",
    category: "Gaming",
    price: 1899,
    originalPrice: 2199,
    rating: 4.6,
    reviews: 743,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    badge: "Hot Deal",
    badgeColor: "bg-destructive"
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium tech products, featuring the latest innovations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group cursor-pointer border-0 bg-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                
                <Badge className={`absolute top-4 left-4 ${product.badgeColor} text-white border-0`}>
                  {product.badge}
                </Badge>

                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white text-black opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <Heart className="h-4 w-4" />
                </Button>

                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <Button variant="hero" className="w-full" size="sm">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="text-sm text-primary font-medium mb-2">
                  {product.category}
                </div>
                
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews.toLocaleString()} reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">${product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                  
                  {product.originalPrice > product.price && (
                    <Badge variant="secondary" className="bg-tech-green/10 text-tech-green">
                      Save ${product.originalPrice - product.price}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;