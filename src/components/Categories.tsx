import { Smartphone, Camera, Monitor, Headphones, Watch, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    id: 1,
    name: "Smartphones",
    icon: Smartphone,
    description: "Latest mobile devices",
    count: "2.5K+ Products",
    color: "bg-tech-blue/10 text-tech-blue",
    gradient: "from-tech-blue/20 to-tech-blue/5"
  },
  {
    id: 2,
    name: "Cameras",
    icon: Camera,
    description: "Professional photography",
    count: "850+ Products",
    color: "bg-tech-cyan/10 text-tech-cyan",
    gradient: "from-tech-cyan/20 to-tech-cyan/5"
  },
  {
    id: 3,
    name: "Computers",
    icon: Monitor,
    description: "Laptops & desktops",
    count: "1.2K+ Products",
    color: "bg-tech-purple/10 text-tech-purple",
    gradient: "from-tech-purple/20 to-tech-purple/5"
  },
  {
    id: 4,
    name: "Audio",
    icon: Headphones,
    description: "Headphones & speakers",
    count: "950+ Products",
    color: "bg-tech-green/10 text-tech-green",
    gradient: "from-tech-green/20 to-tech-green/5"
  },
  {
    id: 5,
    name: "Wearables",
    icon: Watch,
    description: "Smartwatches & fitness",
    count: "650+ Products",
    color: "bg-tech-orange/10 text-tech-orange",
    gradient: "from-tech-orange/20 to-tech-orange/5"
  },
  {
    id: 6,
    name: "Gaming",
    icon: Gamepad2,
    description: "Gaming peripherals",
    count: "780+ Products",
    color: "bg-primary/10 text-primary",
    gradient: "from-primary/20 to-primary/5"
  }
];

const Categories = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Shop by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of tech products, carefully curated for every need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.id} 
                className="group cursor-pointer border-0 bg-gradient-to-br glass hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-full ${category.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  
                  <div className="text-sm text-primary font-medium mb-6">
                    {category.count}
                  </div>

                  <Button variant="ghost" className="w-full group-hover:bg-primary/10 transition-colors">
                    Browse Category
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;