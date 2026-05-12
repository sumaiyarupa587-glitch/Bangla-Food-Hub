import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/lib/cart";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import MenuPage from "@/pages/menu";
import OrderPage from "@/pages/order";
import BookPage from "@/pages/book";
import OrderConfirmationPage from "@/pages/order-confirmation";
import BookingConfirmationPage from "@/pages/booking-confirmation";
import AboutPage from "@/pages/about";
import LocationPage from "@/pages/location";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/menu" component={MenuPage} />
        <Route path="/order" component={OrderPage} />
        <Route path="/book" component={BookPage} />
        <Route path="/order-confirmation/:id">
          {(params) => <OrderConfirmationPage id={params.id ?? ""} />}
        </Route>
        <Route path="/booking-confirmation/:id">
          {(params) => <BookingConfirmationPage id={params.id ?? ""} />}
        </Route>
        <Route path="/about" component={AboutPage} />
        <Route path="/location" component={LocationPage} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
