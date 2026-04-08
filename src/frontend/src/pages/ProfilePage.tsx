import { CatDecor, CatMeme } from "@/components/CatMeme";
import { GoalsSummaryCard } from "@/components/GoalsSummaryCard";
import { ProfileForm } from "@/components/ProfileForm";
import { WorkoutReminderWidget } from "@/components/WorkoutReminderWidget";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useProfile, useStreak, useUpsertProfile } from "@/hooks/useBackend";
import type { UserProfile } from "@/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const DEFAULT_PROFILE: UserProfile = {
  name: "Aru",
  goalWeightKg: 55,
  currentWeightKg: 60,
  dailyCalorieGoal: 1400,
  dailyProteinGoal: 100,
  workoutsPerWeek: 5,
  startDate: new Date().toISOString().split("T")[0],
  carbsGoal: 180,
  fatGoal: 55,
  waterGoal: 8,
};

function ProfileSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex items-center gap-6">
        <Skeleton className="w-32 h-32 rounded-2xl" />
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 rounded-xl" />
          <Skeleton className="h-4 w-32 rounded-lg" />
        </div>
      </div>
      <Skeleton className="h-64 w-full rounded-2xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
    </div>
  );
}

export function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const { data: streak = 0 } = useStreak();
  const upsertProfile = useUpsertProfile();
  const { logout } = useAuth();

  const [form, setForm] = useState<UserProfile>(DEFAULT_PROFILE);
  const [isSaved, setIsSaved] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    if (profile) setForm(profile);
  }, [profile]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      await upsertProfile.mutateAsync(form);
      setIsSaved(true);
      toast.success("Profile saved! You're all set, Aru! 🌸");
      setTimeout(() => setIsSaved(false), 3000);
    } catch {
      toast.error("Couldn't save profile. Try again! 🐾");
    }
  }

  function handleLogout() {
    if (!showLogoutConfirm) {
      setShowLogoutConfirm(true);
      setTimeout(() => setShowLogoutConfirm(false), 4000);
      return;
    }
    logout();
    toast.success("Logged out! See you soon, Aru! 🐾");
  }

  if (isLoading) return <ProfileSkeleton />;

  const displayName = form.name || "Aru";

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* ── Header ── */}
      <div
        className="card-cute border border-primary/20 shadow-warm flex flex-col sm:flex-row items-center gap-6 bg-card"
        data-ocid="profile-header"
      >
        <CatMeme size="md" captionOverride="Your goals matter! 🌸🐾" />
        <div className="text-center sm:text-left min-w-0">
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight">
            Hi {displayName}! 🌸
          </h1>
          <p className="text-primary font-semibold text-sm mt-0.5">
            You're doing paw-some! 🐾
          </p>
          <p className="text-muted-foreground font-body text-xs mt-2 leading-relaxed">
            Keep up the amazing work — every small step brings you closer to
            your dream goals!
          </p>
          {/* Streak badge */}
          {streak > 0 && (
            <div className="inline-flex items-center gap-1.5 mt-3 bg-primary/15 border border-primary/20 rounded-full px-3 py-1">
              <span className="text-base">🔥</span>
              <span className="text-xs font-bold text-foreground">
                {streak} day streak!
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Goals Summary ── */}
      {(profile || isSaved) && <GoalsSummaryCard profile={form} />}

      {/* ── Profile Settings Form ── */}
      <ProfileForm
        form={form}
        setForm={setForm}
        onSubmit={handleSave}
        isPending={upsertProfile.isPending}
        isSaved={isSaved}
      />

      {/* ── Workout Reminders ── */}
      <div data-ocid="reminders-section">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🔔</span>
          <Label className="font-display font-bold text-base text-foreground">
            Reminders
          </Label>
        </div>
        <WorkoutReminderWidget />
      </div>

      {/* ── About the Plan ── */}
      <div
        className="card-cute border border-secondary/30 bg-card"
        data-ocid="about-plan-card"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🐱</span>
          <h3 className="font-display font-bold text-lg text-foreground">
            Your 7-Day Fitness Plan
          </h3>
        </div>
        <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">
          This plan is made just for{" "}
          <strong className="text-foreground">you</strong>, Aru! It combines
          strength training, fun cardio, and rest days to help you build lean
          muscle, boost your energy, and feel amazing in your own skin. 💪✨
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { emoji: "💪", label: "Strength", days: "3 days/week" },
            { emoji: "🏃‍♀️", label: "Cardio", days: "2 days/week" },
            { emoji: "🧘‍♀️", label: "Flexibility", days: "1 day/week" },
            { emoji: "😴", label: "Rest", days: "1 day/week" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-background/60 rounded-xl p-3 text-center border border-primary/10"
            >
              <div className="text-xl mb-1">{item.emoji}</div>
              <p className="text-xs font-bold text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.days}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-primary/80 font-semibold text-center">
          Navigate to the Exercises page for full video + GIF guides! 🎀
        </p>
      </div>

      {/* ── Logout ── */}
      <div
        className="card-cute border border-border/30 bg-muted/20"
        data-ocid="logout-section"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">🔒</span>
          <h3 className="font-display font-semibold text-base text-foreground">
            Account
          </h3>
        </div>
        <p className="text-xs text-muted-foreground font-body mb-4 leading-relaxed">
          Your data is completely private — only you can see it. You can safely
          log out anytime and your progress will be waiting when you return! 🐾
        </p>
        <Button
          type="button"
          data-ocid="logout-btn"
          variant="outline"
          onClick={handleLogout}
          className="border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted/40 rounded-xl transition-smooth"
        >
          {showLogoutConfirm ? "Click again to confirm 👋" : "Log out"}
        </Button>
      </div>

      {/* ── Cat Decoration ── */}
      <div className="flex items-center justify-center gap-4 pb-4">
        <CatDecor />
        <p className="text-xs text-muted-foreground font-body italic">
          We're rooting for you, Aru! 🌸🐾
        </p>
        <CatDecor />
      </div>
    </div>
  );
}
