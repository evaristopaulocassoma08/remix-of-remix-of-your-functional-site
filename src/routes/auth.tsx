import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChefHat } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar — FoodAnalytics" },
      { name: "description", content: "Entre na sua conta FoodAnalytics para gerir o seu restaurante." },
      { property: "og:title", content: "Entrar — FoodAnalytics" },
      { property: "og:description", content: "Painel de gestão para restaurantes em Angola." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { if (data.user) nav({ to: "/", replace: true }); });
    const { data } = supabase.auth.onAuthStateChange((e) => { if (e === "SIGNED_IN") nav({ to: "/", replace: true }); });
    return () => data.subscription.unsubscribe();
  }, [nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) setMsg("Email ou palavra-passe incorretos.");
    } else {
      const { error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: window.location.origin } });
      setMsg(error ? error.message : "Conta criada! Verifique o seu email para confirmar e depois entre.");
    }
    setBusy(false);
  };

  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (r.error) setMsg("Não foi possível entrar com Google.");
  };

  const inp = "w-full rounded-lg border bg-background px-3 py-2 text-sm";
  return (
    <div className="grid min-h-screen place-items-center bg-background p-4 text-foreground">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border bg-card p-6 shadow-card">
        <div className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><ChefHat className="h-5 w-5" /></div>
          <p className="text-lg font-bold">Food<span className="text-primary">Analytics</span></p>
        </div>
        <h1 className="text-xl font-bold">{mode === "in" ? "Entrar na sua conta" : "Criar conta"}</h1>
        <button onClick={google} className="w-full rounded-lg border py-2 text-sm font-semibold hover:bg-accent">Continuar com Google</button>
        <p className="text-center text-xs text-muted-foreground">ou</p>
        <form onSubmit={submit} className="space-y-3">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inp} />
          <input type="password" required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Palavra-passe" className={inp} />
          <button disabled={busy} className="w-full rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60">{mode === "in" ? "Entrar" : "Criar conta"}</button>
        </form>
        {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
        <button onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }} className="w-full text-sm text-primary">
          {mode === "in" ? "Não tem conta? Criar conta" : "Já tem conta? Entrar"}
        </button>
      </div>
    </div>
  );
}
