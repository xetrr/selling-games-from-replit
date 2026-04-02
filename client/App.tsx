import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import { CartProvider } from "@/contexts/CartContext";

import Index from "./pages/Index";
import Games from "./pages/Games";
import Accessories from "./pages/Accessories";
import HardDrives from "./pages/HardDrives";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import GameDetail from "./pages/GameDetail";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-background">
    <Header />
    <main className="flex-1">
      {children}
    </main>
    <Footer />
    <BottomNav />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Index /></Layout>} />
          <Route path="/games" element={<Layout><Games /></Layout>} />
          <Route path="/game/:id" element={<Layout><GameDetail /></Layout>} />
          <Route path="/accessories" element={<Layout><Accessories /></Layout>} />
          <Route path="/harddisks" element={<Layout><HardDrives /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          <Route path="/cart" element={<Layout><Cart /></Layout>} />
          {/* Admin panel — not linked in navigation */}
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
