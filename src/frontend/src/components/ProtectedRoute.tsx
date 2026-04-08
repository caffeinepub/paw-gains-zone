import { CatMeme } from "@/components/CatMeme";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, login } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        <p className="text-muted-foreground font-body text-sm">
          Loading your purrfect data...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        data-ocid="auth-gate"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-8 px-4"
      >
        <CatMeme size="lg" captionOverride="Login to see your progress! 🐾" />

        <div className="text-center max-w-sm">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            Hey Aru! 🌸
          </h2>
          <p className="text-muted-foreground font-body text-sm leading-relaxed">
            This page is just for you! Login with Internet Identity to access
            your personal fitness dashboard and track all your amazing progress.
          </p>
        </div>

        <Button
          data-ocid="auth-login-btn"
          onClick={login}
          className="cute-button text-base px-8 py-4"
        >
          🔐 Login with Internet Identity
        </Button>

        <p className="text-xs text-muted-foreground/60 text-center max-w-xs">
          Safe, secure, and only you can see your data. No passwords needed!
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
