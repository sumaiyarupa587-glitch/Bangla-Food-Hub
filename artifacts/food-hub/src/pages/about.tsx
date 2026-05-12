import { motion } from "framer-motion";
import { Heart, Leaf, Star, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const teamMembers = [
  {
    name: "Chef Rahim Uddin",
    role: "Head Chef & Founder",
    bio: "With over 25 years of cooking traditional Bangladeshi recipes, Chef Rahim brings the authentic taste of Dhaka's old city to every plate.",
  },
  {
    name: "Nasrin Begum",
    role: "Co-Founder & Manager",
    bio: "Nasrin ensures every guest feels at home — from warm greetings at the door to making sure every dish is served with love.",
  },
  {
    name: "Kabir Hossain",
    role: "Pastry & Sweets Chef",
    bio: "Kabir's mishti doi and firni have won the hearts of generations. He trained in Comilla and brings authentic sweets straight from Bengal.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    desc: "Every recipe is passed down through family generations. We cook the way grandmothers cook — slowly, carefully, and with real care.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    desc: "We source fresh spices, fish, and produce daily. No shortcuts, no preservatives — just honest Bangladeshi cooking.",
  },
  {
    icon: Star,
    title: "Authentic Flavors",
    desc: "Our menu is rooted in the regional diversity of Bangladesh — from coastal hilsa curries to old Dhaka's kacchi biryani.",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "Food Hub began as a family dream. Today it is a gathering place for the community — a little piece of Bangladesh in every city.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-primary text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-secondary font-semibold uppercase tracking-widest text-sm mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl font-bold mb-6"
          >
            About Food Hub
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-foreground/80 text-lg leading-relaxed"
          >
            Food Hub was born from a simple belief — that the warmth of Bangladeshi cuisine deserves a home
            where everyone can gather, share, and feel nourished. We are more than a restaurant. We are a story.
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-secondary/30 to-primary/20 flex items-center justify-center shadow-xl">
                <div className="text-center p-8">
                  <p className="font-serif text-8xl font-bold text-primary/20">2001</p>
                  <p className="text-muted-foreground mt-4 text-lg">Year we first opened our doors</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-serif text-4xl font-bold text-foreground">A Family Dream,<br />A Community Table</h2>
              <p className="text-muted-foreground leading-relaxed">
                Food Hub started in 2001 when Chef Rahim Uddin left his village in Sylhet with a suitcase full of spice blends
                and a notebook of recipes from his mother. He wanted one thing: to share the taste of home.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What began as a tiny six-table kitchen grew into the warm, vibrant restaurant it is today — a place where
                Bangladeshis find comfort and newcomers discover the depth of one of South Asia's most underrated cuisines.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From our kacchi biryani slow-cooked in clay pots, to the hilsa curry simmered in mustard oil and fresh
                turmeric, every dish on our menu carries the weight of tradition and the lightness of love.
              </p>
              <div className="flex gap-8 pt-4">
                {[["25+", "Years of Service"], ["50+", "Dishes on Menu"], ["1000+", "Happy Guests Daily"]].map(([stat, label]) => (
                  <div key={label} className="text-center">
                    <p className="font-serif text-3xl font-bold text-primary">{stat}</p>
                    <p className="text-xs text-muted-foreground mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-3">What We Stand For</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">The values that guide every dish we make and every guest we welcome.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-none shadow-md text-center">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <v.icon className="w-7 h-7 text-secondary" />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-3">{v.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-3">The People Behind the Food</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Meet the team who bring Bangladesh's culinary heritage to life every day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border-none shadow-md text-center h-full">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-secondary/40 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl font-serif font-bold text-primary">
                      {member.name[0]}
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-secondary font-medium text-sm mb-4">{member.role}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Come Share a Meal with Us</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Whether you dine in, order delivery, or book a table for a special occasion — Food Hub is always happy to host you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button
                data-testid="button-about-menu"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8 h-12 font-semibold"
              >
                Explore Our Menu
              </Button>
            </Link>
            <Link href="/book">
              <Button
                data-testid="button-about-book"
                variant="outline"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 rounded-full px-8 h-12"
              >
                Book a Table
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
