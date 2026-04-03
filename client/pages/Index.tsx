import { Link } from "react-router-dom";
import { ArrowRight, Gamepad2, HardDrive, Package, Zap, Crown } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-16" />

      {/* Ambient right glow */}
      <div className="pointer-events-none fixed top-1/4 right-0 w-96 h-96 bg-secondary/6 rounded-full blur-[100px] z-0" />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 z-10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-full text-primary text-xs font-bold mb-2">
                <Crown className="w-3.5 h-3.5" />
                Your Gaming Paradise
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight">
                  Welcome to{" "}
                  <span className="gradient-text">
                    Gamers Heaven
                  </span>
                </h1>
                <p className="text-lg text-foreground/60 md:text-xl leading-relaxed">
                  Your ultimate destination for game data, hard drives, and gaming accessories.
                  Experience gaming like never before with our premium collection.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/games"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-primary/30 glow-primary"
                >
                  Browse Games
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary/50 text-foreground font-bold rounded-xl transition-all"
                >
                  Get in Touch
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div>
                  <p className="text-2xl md:text-3xl font-black text-primary">500+</p>
                  <p className="text-sm text-foreground/50">Games Available</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-black text-secondary">10K+</p>
                  <p className="text-sm text-foreground/50">Happy Customers</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-black text-primary">24/7</p>
                  <p className="text-sm text-foreground/50">Support</p>
                </div>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                <img
                  src="https://images4.alphacoders.com/134/1347958.jpeg"
                  alt="Crimson Desert"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/70 backdrop-blur-sm border border-white/10 rounded-lg">
                  <p className="text-sm font-bold text-white">Crimson Desert</p>
                </div>
              </div>
              {/* Decorative glow */}
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border/40">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
              Everything a Gamer Needs
            </h2>
            <p className="text-foreground/50 max-w-xl mx-auto">
              From the latest game data to high-performance storage — all in one place.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Gamepad2,
                title: "Game Data",
                desc: "Browse hundreds of PC games with detailed info, download sizes, ratings, and more. Find your next adventure.",
                href: "/games",
                color: "text-primary",
                bg: "bg-primary/10 border-primary/20",
              },
              {
                icon: HardDrive,
                title: "Hard Drives",
                desc: "HDDs, SSDs, NVMe drives for every budget. Store your entire game library without compromise.",
                href: "/harddisks",
                color: "text-secondary",
                bg: "bg-secondary/10 border-secondary/20",
              },
              {
                icon: Package,
                title: "Accessories",
                desc: "Gaming peripherals, controllers, headsets, and more to complete your ultimate gaming setup.",
                href: "/accessories",
                color: "text-primary",
                bg: "bg-primary/10 border-primary/20",
              },
            ].map(({ icon: Icon, title, desc, href, color, bg }) => (
              <Link
                key={title}
                to={href}
                className="group relative bg-card border border-border hover:border-primary/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-primary via-secondary to-transparent rounded-t-2xl" />
                <div className={`w-12 h-12 rounded-xl ${bg} border flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="text-lg font-black text-foreground mb-2">{title}</h3>
                <p className="text-sm text-foreground/55 leading-relaxed">{desc}</p>
                <div className="mt-4 flex items-center gap-1 text-primary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 border-t border-border/40">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Gamers Choose <span className="gradient-text">Gamers Heaven</span>
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Zap, title: "Fast & Reliable", desc: "Quick access to all game data and instant order processing via WhatsApp." },
                  { icon: Crown, title: "Premium Selection", desc: "Curated catalog of top PC games from trusted sources." },
                  { icon: Package, title: "All-in-One", desc: "Games, drives, accessories — everything you need in one store." },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/30 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">{title}</h4>
                      <p className="text-sm text-foreground/55">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="rounded-2xl overflow-hidden border border-border/50">
                <img
                  src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop"
                  alt="Gaming setup"
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-primary/10 rounded-2xl border border-primary/20 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-black gradient-text">500+</p>
                  <p className="text-xs text-foreground/50 mt-1">Games in store</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
