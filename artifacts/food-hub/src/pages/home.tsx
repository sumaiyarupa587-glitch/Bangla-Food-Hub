import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, MapPin, Phone } from "lucide-react";
import { useGetFeaturedItems, getGetFeaturedItemsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { data: featuredItems, isLoading } = useGetFeaturedItems({
    query: { queryKey: getGetFeaturedItemsQueryKey() }
  });
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (item: any) => {
    addItem(item);
    toast({
      title: "Added to cart",
      description: `${item.name} added to your order.`,
    });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Bangladeshi restaurant interior"
            className="w-full h-full object-cover brightness-[0.6]"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight">
              A Taste of <span className="text-secondary">Home</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium">
              Authentic Bangladeshi flavors crafted with love, spices, and tradition.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/menu">
                <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full sm:w-auto text-lg px-8 h-14 rounded-full shadow-lg">
                  Explore Menu
                </Button>
              </Link>
              <Link href="/book">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full border-2 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm">
                  Book a Table
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold text-primary mb-2">Signature Dishes</h2>
              <p className="text-muted-foreground text-lg">A selection of our most loved recipes.</p>
            </div>
            <Link href="/menu" className="hidden md:flex items-center text-primary font-semibold hover:text-secondary transition-colors gap-2">
              View all menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading
              ? Array(3).fill(0).map((_, i) => (
                  <Card key={i} className="overflow-hidden border-none shadow-md">
                    <Skeleton className="h-64 w-full" />
                    <CardContent className="p-6 space-y-4">
                      <Skeleton className="h-6 w-2/3" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </CardContent>
                  </Card>
                ))
              : featuredItems?.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="overflow-hidden h-full flex flex-col border-none shadow-lg hover:shadow-xl transition-shadow bg-card">
                      <div className="relative h-64 overflow-hidden group">
                        <img
                          src={item.imageUrl || "/biryani.png"}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4 flex gap-2">
                          {item.isSpicy && (
                            <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                              Spicy
                            </span>
                          )}
                          <span className="bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            Popular
                          </span>
                        </div>
                      </div>
                      <CardContent className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-serif text-2xl font-bold text-card-foreground">{item.name}</h3>
                            <span className="font-bold text-lg text-primary">${item.price.toFixed(2)}</span>
                          </div>
                          <p className="text-muted-foreground line-clamp-2 mb-6">{item.description}</p>
                        </div>
                        <Button 
                          onClick={() => handleAddToCart(item)}
                          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
                        >
                          Add to Order
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/menu">
              <Button variant="outline" className="w-full rounded-full h-12">View Full Menu</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 bg-card rounded-2xl shadow-sm"
            >
              <div className="h-16 w-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                <Clock className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Opening Hours</h3>
              <p className="text-muted-foreground">Mon - Sun: 11:00 AM - 10:30 PM</p>
              <p className="text-muted-foreground">Delivery available till 10:00 PM</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center p-8 bg-card rounded-2xl shadow-sm"
            >
              <div className="h-16 w-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                <MapPin className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Location</h3>
              <p className="text-muted-foreground">123 Taste Avenue</p>
              <p className="text-muted-foreground">Khulna, Bangladesh</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center p-8 bg-card rounded-2xl shadow-sm"
            >
              <div className="h-16 w-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6">
                <Phone className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-3">Contact</h3>
              <p className="text-muted-foreground">+880 123 456 7890</p>
              <p className="text-muted-foreground">hello@foodhub.com</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
