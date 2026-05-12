import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateOrder, getListOrdersQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

const orderSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(7, "Please enter a valid phone number"),
  deliveryAddress: z.string().min(10, "Please enter your full delivery address"),
  notes: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export default function OrderPage() {
  const [, setLocation] = useLocation();
  const { items, updateQuantity, removeItem, clearCart, totalPrice } = useCart();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const createOrder = useCreateOrder();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: { customerName: "", customerPhone: "", deliveryAddress: "", notes: "" },
  });

  const onSubmit = (values: OrderFormValues) => {
    if (items.length === 0) {
      toast({ title: "Cart is empty", description: "Please add items before placing an order.", variant: "destructive" });
      return;
    }

    createOrder.mutate(
      {
        data: {
          customerName: values.customerName,
          customerPhone: values.customerPhone,
          deliveryAddress: values.deliveryAddress,
          notes: values.notes || undefined,
          items: items.map((c) => ({ menuItemId: c.menuItem.id, quantity: c.quantity })),
        },
      },
      {
        onSuccess: (order) => {
          queryClient.invalidateQueries({ queryKey: getListOrdersQueryKey() });
          clearCart();
          setLocation(`/order-confirmation/${order.id}`);
        },
        onError: () => {
          toast({ title: "Order failed", description: "Something went wrong. Please try again.", variant: "destructive" });
        },
      }
    );
  };

  if (items.length === 0 && !createOrder.isPending) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-foreground mb-3">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">Explore our menu and add some delicious Bangladeshi dishes to your order.</p>
          <Link href="/menu">
            <Button data-testid="button-browse-menu" className="rounded-full px-8 h-12 bg-primary text-primary-foreground">
              Browse Menu
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl font-bold mb-2">Your Order</h1>
          <p className="text-primary-foreground/80">Review your items and enter delivery details.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Cart Items */}
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6">Order Items</h2>
            <div className="space-y-4">
              {items.map((cartItem) => (
                <motion.div
                  key={cartItem.menuItem.id}
                  layout
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Card className="border border-border/60 shadow-sm">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground truncate">{cartItem.menuItem.name}</p>
                        <p className="text-sm text-muted-foreground">৳{cartItem.menuItem.price} each</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          data-testid={`button-decrease-cart-${cartItem.menuItem.id}`}
                          onClick={() => updateQuantity(cartItem.menuItem.id, cartItem.quantity - 1)}
                          className="h-8 w-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-lg w-6 text-center">{cartItem.quantity}</span>
                        <button
                          data-testid={`button-increase-cart-${cartItem.menuItem.id}`}
                          onClick={() => updateQuantity(cartItem.menuItem.id, cartItem.quantity + 1)}
                          className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-right min-w-[64px]">
                        <p className="font-bold text-primary">৳{(cartItem.menuItem.price * cartItem.quantity).toFixed(0)}</p>
                      </div>
                      <button
                        data-testid={`button-remove-${cartItem.menuItem.id}`}
                        onClick={() => removeItem(cartItem.menuItem.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <Separator className="my-6" />
            <div className="flex justify-between items-center text-lg">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-2xl text-primary">৳{totalPrice.toFixed(0)}</span>
            </div>
          </div>

          {/* Delivery Form */}
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6">Delivery Details</h2>
            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input data-testid="input-name" placeholder="Your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="customerPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input data-testid="input-phone" placeholder="+880 1XX XXXX XXXX" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="deliveryAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Delivery Address</FormLabel>
                          <FormControl>
                            <Textarea
                              data-testid="input-address"
                              placeholder="House/flat number, road, area, city"
                              className="resize-none"
                              rows={3}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Special Instructions (optional)</FormLabel>
                          <FormControl>
                            <Textarea
                              data-testid="input-notes"
                              placeholder="Allergy info, spice level, etc."
                              className="resize-none"
                              rows={2}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      data-testid="button-place-order"
                      type="submit"
                      className="w-full h-12 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold text-base"
                      disabled={createOrder.isPending}
                    >
                      {createOrder.isPending ? "Placing Order..." : `Place Order — ৳${totalPrice.toFixed(0)}`}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
