import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { loginAdmin, isAdminLoggedIn } from "@/lib/admin-auth";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Scissors, User } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  ssr: false,
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();

  useEffect(() => {
    if (isAdminLoggedIn()) nav({ to: "/dashboard", replace: true });
  }, [nav]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!loginAdmin(username, password)) {
        toast.error("اسم المستخدم أو كلمة المرور غير صحيحة");
        return;
      }
      toast.success("تم الدخول بنجاح");
      nav({ to: "/dashboard" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout showFooter={false}>
      <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 sm:px-6 py-8 bg-gradient-to-b from-background to-card/40">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl bg-card border border-gold/30 glow-gold">
          <div className="flex items-center gap-2 justify-center mb-6">
            <Scissors className="size-6 text-gold" />
            <span className="text-xl font-bold gradient-gold-text">صالون النخبة</span>
          </div>
          <div className="text-center mb-6">
            <Lock className="size-8 text-gold mx-auto mb-2" />
            <h1 className="text-2xl font-bold">دخول صاحب المحل</h1>
            <p className="text-sm text-muted-foreground mt-1">ادخل بيانات المالك للوصول للوحة التحكم</p>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label>اسم المستخدم</Label>
              <div className="relative mt-1">
                <User className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  className="pr-10"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                />
              </div>
            </div>
            <div>
              <Label>كلمة المرور</Label>
              <Input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-gold text-primary-foreground hover:bg-gold/90 font-bold h-11">
              {loading ? "..." : "دخول"}
            </Button>
          </form>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            تجريبي: المستخدم <span className="text-gold font-mono">admin</span> — كلمة المرور{" "}
            <span className="text-gold font-mono">admin123</span>
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}
