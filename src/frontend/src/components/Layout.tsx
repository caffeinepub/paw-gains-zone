import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "@tanstack/react-router";
import { Heart, LogIn, LogOut, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { label: "Home", href: "/", emoji: "🏠" },
  { label: "Exercises", href: "/exercises", emoji: "💪" },
  { label: "Dashboard", href: "/dashboard", emoji: "📊" },
  { label: "My Logs", href: "/logs", emoji: "📝" },
  { label: "Profile", href: "/profile", emoji: "🌸" },
];

export function Layout({ children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isInitializing, login, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ─── Sticky Header ─────────────────────────────────────────────────── */}
      <header
        data-ocid="main-nav"
        className={`sticky top-0 z-50 transition-smooth ${
          scrolled
            ? "bg-card border-b border-border shadow-soft"
            : "bg-card/95 backdrop-blur-md border-b border-border/60"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            aria-label="Paw Gains Zone home"
          >
            <span className="w-9 h-9 rounded-full gradient-accent flex items-center justify-center shadow-soft text-lg select-none">
              🐾
            </span>
            <span className="font-display font-bold text-xl text-foreground tracking-tight leading-none">
              Paw Gains<span className="text-primary"> Zone</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3 py-2 rounded-xl text-sm font-body transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring flex items-center gap-1.5 ${
                    isActive
                      ? "bg-primary/15 text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <span>{link.emoji}</span>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Auth CTA */}
          <div className="hidden md:block">
            {isInitializing ? (
              <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            ) : isAuthenticated ? (
              <Button
                data-ocid="nav-logout-btn"
                variant="outline"
                size="sm"
                onClick={logout}
                className="border-border text-muted-foreground hover:text-foreground hover:border-primary/40 rounded-xl gap-1.5 text-xs"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </Button>
            ) : (
              <Button
                data-ocid="nav-login-btn"
                onClick={login}
                size="sm"
                className="gradient-accent text-primary-foreground font-semibold shadow-soft hover:opacity-90 transition-smooth border-0 rounded-xl gap-1.5 text-xs"
              >
                <LogIn className="w-3.5 h-3.5" />
                Login
              </Button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`text-left px-3 py-2.5 rounded-xl text-sm font-body transition-smooth flex items-center gap-2 ${
                      isActive
                        ? "bg-primary/15 text-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{link.emoji}</span>
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-border/50">
                {isAuthenticated ? (
                  <Button
                    variant="outline"
                    className="w-full rounded-xl gap-2 border-border"
                    onClick={logout}
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </Button>
                ) : (
                  <Button
                    className="w-full gradient-accent text-primary-foreground font-semibold border-0 rounded-xl gap-2"
                    onClick={login}
                  >
                    <LogIn className="w-4 h-4" /> Login with Internet Identity
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ─── Page Content ──────────────────────────────────────────────────── */}
      <main className="flex-1">{children}</main>

      {/* ─── Footer ────────────────────────────────────────────────────────── */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full gradient-accent flex items-center justify-center text-sm">
                🐾
              </span>
              <span className="font-display font-bold text-lg text-foreground">
                Paw Gains Zone
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center flex items-center gap-1">
              Made with{" "}
              <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> for
              Aru. You're doing amazing! 🌸
            </p>
            <p className="text-xs text-muted-foreground/60 text-center">
              © {new Date().getFullYear()}{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-smooth underline underline-offset-2"
              >
                Built with caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
