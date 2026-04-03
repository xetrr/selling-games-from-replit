import { Link, useNavigate } from "react-router-dom";
import { Menu, ShoppingCart, Heart, User, LogOut, X, Gamepad2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { getTotalItems } = useCart();
  const { user, logout, openAuthModal, favorites } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/games", label: "Games" },
    { href: "/harddisks", label: "Hard Drives" },
    { href: "/accessories", label: "Accessories" },
    { href: "/contact", label: "Contact" },
  ];

  const handleLogout = async () => {
    await logout();
    setShowUserMenu(false);
    navigate("/");
  };

  const username = user?.user_metadata?.username || user?.email?.split("@")[0] || "Gamer";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/40 transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 flex-shrink-0">
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logo-g" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6"/>
                  <stop offset="100%" stopColor="#10D98B"/>
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="14" fill="#0a0e1a"/>
              <path d="M12 44 L18 24 L26 34 L32 18 L38 34 L46 24 L52 44 Z" fill="url(#logo-g)" opacity="0.95"/>
              <rect x="11" y="44" width="42" height="5" rx="2.5" fill="url(#logo-g)" opacity="0.95"/>
              <circle cx="18" cy="24" r="3" fill="#10D98B"/>
              <circle cx="32" cy="18" r="3" fill="#ffffff"/>
              <circle cx="46" cy="24" r="3" fill="#8B5CF6"/>
            </svg>
          </div>
          <span className="text-lg font-black tracking-tight gradient-text group-hover:opacity-90 transition-opacity hidden sm:block">
            GAMERS HEAVEN
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 rounded-full" />
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          {/* Favorites */}
          <Link
            to="/favorites"
            className="relative p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Favorites"
          >
            <Heart className={cn("w-5 h-5 transition-colors", favorites.size > 0 ? "text-primary fill-primary" : "text-foreground/70")} />
            {favorites.size > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold text-white bg-primary rounded-full translate-x-1 -translate-y-1 leading-none">
                {favorites.size > 99 ? "99+" : favorites.size}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart className="w-5 h-5 text-foreground/70" />
            {getTotalItems() > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white bg-primary rounded-full translate-x-1 -translate-y-1">
                {getTotalItems()}
              </span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/30 hover:border-primary/60 rounded-xl transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground/80 max-w-[100px] truncate hidden sm:block">{username}</span>
              </button>

              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                  <div className="absolute right-0 top-full mt-2 z-50 w-48 bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-border bg-muted/50">
                      <p className="text-xs font-bold text-foreground truncate">{username}</p>
                      <p className="text-[11px] text-foreground/40 truncate">{user.email}</p>
                    </div>
                    <Link to="/favorites" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground/70 hover:text-foreground hover:bg-muted/50 transition-colors">
                      <Heart className="w-4 h-4 text-primary" />
                      My Favorites
                      {favorites.size > 0 && <span className="ml-auto text-[11px] font-bold text-primary">{favorites.size}</span>}
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 transition-colors">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={() => openAuthModal("login")}
              className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-primary hover:bg-primary/90 text-white text-sm font-bold rounded-xl transition-all"
            >
              <Gamepad2 className="w-4 h-4" />
              Sign In
            </button>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Open menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors py-2.5 px-3 rounded-lg hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/favorites" onClick={() => setIsMenuOpen(false)} className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors py-2.5 px-3 rounded-lg hover:bg-muted flex items-center gap-2">
              <Heart className="w-4 h-4 text-primary" />Favorites
            </Link>
            {!user && (
              <button onClick={() => { setIsMenuOpen(false); openAuthModal("login"); }} className="mt-2 w-full py-2.5 bg-primary text-white font-bold rounded-xl text-sm">
                Sign In
              </button>
            )}
            {user && (
              <button onClick={() => { setIsMenuOpen(false); handleLogout(); }} className="mt-2 w-full py-2.5 bg-destructive/10 text-destructive font-bold rounded-xl text-sm">
                Sign Out
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
