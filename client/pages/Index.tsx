import { Link } from "react-router-dom";
import { ArrowRight, Gamepad2, HardDrive, Package, Zap } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <div className="h-16" />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 z-10">
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight">
                  Welcome to{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
                    Pixel PC
                  </span>
                </h1>
                <p className="text-lg text-foreground/70 md:text-xl">
                  Your ultimate destination for game data, hard drives, and gaming accessories.
                  Experience gaming like never before with our premium collection.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/games"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition-all hover:shadow-lg hover:shadow-primary/20"
                >
                  Browse Games
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary/50 text-foreground font-bold rounded-lg transition-all"
                >
                  Get in Touch
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div>
                  <p className="text-2xl md:text-3xl font-black text-primary">500+</p>
                  <p className="text-sm text-foreground/60">Games Available</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-black text-secondary">10K+</p>
                  <p className="text-sm text-foreground/60">Happy Customers</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-black text-primary">24/7</p>
                  <p className="text-sm text-foreground/60">Support</p>
                </div>
              </div>
            </div>

            {/* Single Crimson Desert hero image */}
            <div className="relative hidden lg:flex h-96 items-stretch">
              <div className="w-full rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/10">
                <img
                  src="https://images.igdb.com/igdb/image/upload/t_original/sc11et8.jpg"
                  alt="Crimson Desert"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1.5 bg-black/70 border border-white/15 rounded-lg text-sm font-bold text-white backdrop-blur-sm">
                    Crimson Desert
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: <Gamepad2 className="w-6 h-6 text-primary" />,
                bg: "bg-primary/20",
                title: "Huge Game Library",
                desc: "Access over 500 games from all genres and eras",
              },
              {
                icon: <HardDrive className="w-6 h-6 text-secondary" />,
                bg: "bg-secondary/20",
                title: "Storage Solutions",
                desc: "Premium hard drives optimized for gaming",
              },
              {
                icon: <Package className="w-6 h-6 text-primary" />,
                bg: "bg-primary/20",
                title: "Accessories",
                desc: "Everything you need for the ultimate gaming setup",
              },
              {
                icon: <Zap className="w-6 h-6 text-secondary" />,
                bg: "bg-secondary/20",
                title: "Fast & Reliable",
                desc: "Quick shipping and excellent customer support",
              },
            ].map(({ icon, bg, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-xl p-6 flex flex-col items-center text-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                  {icon}
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm text-foreground/60">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/20 to-secondary/20 border-y border-border">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Level Up Your Gaming?
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Join thousands of gamers who trust Pixel PC for their gaming needs
          </p>
          <Link
            to="/games"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg transition-all hover:shadow-lg hover:shadow-primary/20"
          >
            Start Shopping
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
