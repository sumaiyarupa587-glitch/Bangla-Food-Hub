import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

const RESTAURANT_ADDRESS = "123 Taste Avenue, Gulshan, Dhaka 1212, Bangladesh";
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RESTAURANT_ADDRESS)}`;
const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(RESTAURANT_ADDRESS)}`;

const hours = [
  { day: "Monday – Friday", time: "11:00 AM – 10:30 PM" },
  { day: "Saturday", time: "10:00 AM – 11:00 PM" },
  { day: "Sunday", time: "10:00 AM – 10:00 PM" },
  { day: "Delivery Hours", time: "11:00 AM – 10:00 PM (daily)" },
];

export default function LocationPage() {
  const handleShareLocation = async () => {
    const shareData = {
      title: "Food Hub — Bangladeshi Restaurant",
      text: "Find us at " + RESTAURANT_ADDRESS,
      url: MAPS_LINK,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // dismissed by user
      }
    } else {
      await navigator.clipboard.writeText(MAPS_LINK);
      alert("Location link copied to clipboard!");
    }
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
            Find Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary-foreground/80 text-lg"
          >
            We are located in the heart of Dhaka — come visit us or order from wherever you are.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-2xl overflow-hidden shadow-xl border border-border/50"
          >
            <iframe
              data-testid="map-embed"
              title="Food Hub Location"
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14608.38990085295!2d90.40700435!3d23.78052255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a0f6684045%3A0x49a65bb014c2e11c!2sGulshan%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1715000000000!5m2!1sen!2sbd"
              style={{ border: 0 }}
              allowFullScreen
            />
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Address Card */}
            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-bold mb-2">Our Address</h3>
                    <p className="text-muted-foreground leading-relaxed">{RESTAURANT_ADDRESS}</p>
                    <div className="flex flex-wrap gap-3 mt-4">
                      <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
                        <Button
                          data-testid="button-open-maps"
                          variant="outline"
                          size="sm"
                          className="rounded-full gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Open in Maps
                        </Button>
                      </a>
                      <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer">
                        <Button
                          data-testid="button-get-directions"
                          size="sm"
                          className="rounded-full gap-2 bg-primary text-primary-foreground"
                        >
                          <Navigation className="w-4 h-4" />
                          Get Directions
                        </Button>
                      </a>
                      <Button
                        data-testid="button-share-location"
                        onClick={handleShareLocation}
                        size="sm"
                        variant="outline"
                        className="rounded-full gap-2 border-secondary text-secondary hover:bg-secondary/10"
                      >
                        <MapPin className="w-4 h-4" />
                        Share Location
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hours Card */}
            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  {hours.map((h, i) => (
                    <div key={i}>
                      {i === hours.length - 1 && <Separator className="my-3" />}
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">{h.day}</span>
                        <span className="font-medium text-foreground">{h.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card className="border border-border/60 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold mb-4">Contact Us</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+8801234567890"
                    data-testid="link-phone"
                    className="flex items-center gap-3 text-sm group"
                  >
                    <div className="w-9 h-9 bg-muted rounded-full flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                      <Phone className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                    </div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">+880 123 456 7890</span>
                  </a>
                  <a
                    href="mailto:hello@foodhub.com"
                    data-testid="link-email"
                    className="flex items-center gap-3 text-sm group"
                  >
                    <div className="w-9 h-9 bg-muted rounded-full flex items-center justify-center shrink-0 group-hover:bg-secondary/20 transition-colors">
                      <Mail className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                    </div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">hello@foodhub.com</span>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="flex gap-3">
              <Link href="/book" className="flex-1">
                <Button
                  data-testid="button-location-book"
                  className="w-full rounded-full h-11 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                >
                  Book a Table
                </Button>
              </Link>
              <Link href="/order" className="flex-1">
                <Button
                  data-testid="button-location-order"
                  variant="outline"
                  className="w-full rounded-full h-11"
                >
                  Order Delivery
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
