import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Plus, Minus, Flame } from "lucide-react";
import {
  useListMenuItems,
  useGetMenuCategories,
  getListMenuItemsQueryKey,
  getGetMenuCategoriesQueryKey,
} from "@workspace/api-client-react";
import type { MenuItem } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { toast } = useToast();
  const { addItem, updateQuantity, items: cartItems, totalItems } = useCart();

  const { data: categories, isLoading: catLoading } = useGetMenuCategories({
    query: { queryKey: getGetMenuCategoriesQueryKey() },
  });

  const params = selectedCategory !== "All" ? { category: selectedCategory } : undefined;
  const { data: menuItems, isLoading: itemsLoading } = useListMenuItems(params, {
    query: { queryKey: getListMenuItemsQueryKey(params) },
  });

  const allCategories = ["All", ...(categories ?? [])];

  const getCartQuantity = (id: number) => {
    const found = cartItems.find((c) => c.menuItem.id === id);
    return found ? found.quantity : 0;
  };

  const handleAdd = (item: MenuItem) => {
    addItem(item);
    toast({ title: "Added to cart", description: `${item.name} added.` });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl font-bold mb-4"
          >
            Our Menu
          </motion.h1>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Every dish tells a story of Bangladesh — crafted from family recipes passed through generations.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-16 z-30 bg-background border-b border-border/50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {catLoading
              ? Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-9 w-28 shrink-0 rounded-full" />)
              : allCategories.map((cat) => (
                  <button
                    key={cat}
                    data-testid={`category-filter-${cat}`}
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {itemsLoading
            ? Array(8).fill(0).map((_, i) => (
                <Card key={i} className="overflow-hidden border-none shadow-md">
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-4 space-y-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-9 w-full" />
                  </CardContent>
                </Card>
              ))
            : menuItems?.map((item, i) => (
                <motion.div
                  key={item.id}
                  data-testid={`card-menu-${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="overflow-hidden h-full flex flex-col border-none shadow-md hover:shadow-lg transition-shadow">
                    <div className="relative h-48 bg-muted overflow-hidden group">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary/20 to-primary/10">
                          <span className="text-5xl opacity-50">
                            {item.category.includes("Fish") || item.category.includes("Seafood") ? "🐟" :
                             item.category.includes("Dessert") ? "🍮" :
                             item.category.includes("Bread") ? "🫓" : "🍛"}
                          </span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex gap-2">
                        {item.isSpicy && (
                          <Badge className="bg-destructive text-destructive-foreground gap-1 text-xs">
                            <Flame className="w-3 h-3" /> Spicy
                          </Badge>
                        )}
                        {item.isFeatured && (
                          <Badge className="bg-secondary text-secondary-foreground text-xs">Popular</Badge>
                        )}
                      </div>
                    </div>

                    <CardContent className="p-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-serif text-lg font-bold text-foreground leading-tight flex-1 pr-2">{item.name}</h3>
                        <span className="text-primary font-bold text-base shrink-0">৳{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-4 flex-1">{item.description}</p>

                      {getCartQuantity(item.id) === 0 ? (
                        <Button
                          data-testid={`button-add-${item.id}`}
                          onClick={() => handleAdd(item)}
                          className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
                          disabled={!item.isAvailable}
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          {item.isAvailable ? "Add to Order" : "Unavailable"}
                        </Button>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <button
                            data-testid={`button-decrease-${item.id}`}
                            onClick={() => updateQuantity(item.id, getCartQuantity(item.id) - 1)}
                            className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-bold text-primary text-lg">{getCartQuantity(item.id)}</span>
                          <button
                            data-testid={`button-increase-${item.id}`}
                            onClick={() => handleAdd(item)}
                            className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
        </div>

        {menuItems?.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No items in this category.</p>
          </div>
        )}
      </div>

      {/* Floating cart bar */}
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <Link href="/order">
            <Button
              data-testid="button-view-cart"
              className="bg-primary text-primary-foreground rounded-full px-8 py-4 h-auto shadow-2xl text-base font-semibold flex items-center gap-3"
            >
              <ShoppingBag className="w-5 h-5" />
              View Order ({totalItems} items)
            </Button>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
