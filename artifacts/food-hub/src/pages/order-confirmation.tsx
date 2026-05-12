import { motion } from "framer-motion";
import { CheckCircle, Clock, MapPin, Phone, ArrowRight } from "lucide-react";
import { useGetOrder, getGetOrderQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

interface Props {
  id: string;
}

export default function OrderConfirmationPage({ id }: Props) {
  const orderId = parseInt(id, 10);
  const { data: order, isLoading } = useGetOrder(orderId, {
    query: { enabled: !!orderId, queryKey: getGetOrderQueryKey(orderId) },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-full max-w-md px-4 space-y-4">
          <Skeleton className="h-20 w-20 rounded-full mx-auto" />
          <Skeleton className="h-8 w-3/4 mx-auto" />
          <Skeleton className="h-4 w-1/2 mx-auto" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-center">
        <div>
          <h2 className="font-serif text-2xl font-bold mb-4">Order not found</h2>
          <Link href="/menu"><Button>Back to Menu</Button></Link>
        </div>
      </div>
    );
  }

  const statusLabels: Record<string, string> = {
    pending: "Pending",
    confirmed: "Confirmed",
    preparing: "Preparing",
    out_for_delivery: "Out for Delivery",
    delivered: "Delivered",
    cancelled: "Cancelled",
  };

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="text-center mb-10"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-14 h-14 text-primary" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-3">Order Placed!</h1>
          <p className="text-muted-foreground text-lg">
            Thank you, {order.customerName}. Your delicious food is on its way!
          </p>
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-secondary/20 rounded-full">
            <span className="text-sm font-medium text-secondary-foreground">Order #{order.id}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="text-sm font-medium text-secondary-foreground capitalize">
              {statusLabels[order.status] ?? order.status}
            </span>
          </div>
        </motion.div>

        <Card className="border border-border/60 shadow-md mb-6">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3">
              {(order.items as Array<{ name: string; quantity: number; price: number }>).map((item, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <span className="text-foreground">{item.name} x{item.quantity}</span>
                  <span className="font-medium">৳{(item.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}
              <Separator />
              <div className="flex justify-between items-center font-bold text-base">
                <span>Total</span>
                <span className="text-primary">৳{order.totalAmount.toFixed(0)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60 shadow-sm mb-8">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-lg mb-2">Delivery Details</h3>
            <div className="flex items-start gap-3 text-sm">
              <Phone className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
              <span className="text-muted-foreground">{order.customerPhone}</span>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
              <span className="text-muted-foreground">{order.deliveryAddress}</span>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <Clock className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
              <span className="text-muted-foreground">Estimated delivery: 30–45 minutes</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/menu" className="flex-1">
            <Button data-testid="button-order-more" variant="outline" className="w-full rounded-full h-12">
              Order More
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button data-testid="button-back-home" className="w-full rounded-full h-12 bg-primary text-primary-foreground">
              Back to Home
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
