import { motion } from "framer-motion";
import { CalendarDays, Users, Clock, Phone, Mail, ArrowRight } from "lucide-react";
import { useGetBooking, getGetBookingQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

interface Props {
  id: string;
}

export default function BookingConfirmationPage({ id }: Props) {
  const bookingId = parseInt(id, 10);
  const { data: booking, isLoading } = useGetBooking(bookingId, {
    query: { enabled: !!bookingId, queryKey: getGetBookingQueryKey(bookingId) },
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

  if (!booking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-center">
        <div>
          <h2 className="font-serif text-2xl font-bold mb-4">Booking not found</h2>
          <Link href="/book"><Button>Book a Table</Button></Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
    } catch {
      return dateStr;
    }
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
          <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CalendarDays className="w-12 h-12 text-secondary" />
          </div>
          <h1 className="font-serif text-4xl font-bold text-foreground mb-3">Table Reserved!</h1>
          <p className="text-muted-foreground text-lg">
            We look forward to welcoming you, {booking.customerName}.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-primary/10 rounded-full">
            <span className="text-sm font-medium text-primary">Booking #{booking.id}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
            <span className="text-sm font-medium text-primary capitalize">{booking.status}</span>
          </div>
        </motion.div>

        <Card className="border border-border/60 shadow-md mb-8">
          <CardContent className="p-6 space-y-5">
            <h3 className="font-semibold text-lg">Reservation Details</h3>

            <div className="flex items-center gap-4 p-4 bg-secondary/10 rounded-xl">
              <CalendarDays className="w-8 h-8 text-secondary shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Date</p>
                <p className="font-semibold text-foreground">{formatDate(booking.date)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-muted/60 rounded-xl">
                <Clock className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Time</p>
                  <p className="font-semibold">{booking.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-muted/60 rounded-xl">
                <Users className="w-6 h-6 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Guests</p>
                  <p className="font-semibold">{booking.guests} {booking.guests === 1 ? "person" : "people"}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground">{booking.customerPhone}</span>
              </div>
              {booking.customerEmail && (
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="text-muted-foreground">{booking.customerEmail}</span>
                </div>
              )}
            </div>

            {booking.notes && (
              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">Your notes:</p>
                <p>{booking.notes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/menu" className="flex-1">
            <Button data-testid="button-view-menu" variant="outline" className="w-full rounded-full h-12">
              View Menu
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
