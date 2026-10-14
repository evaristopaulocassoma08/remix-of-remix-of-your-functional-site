import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import {
  LayoutGrid, UtensilsCrossed, Tags, ClipboardList, Users, Package, TrendingUp, FileText,
  Megaphone, Star, Settings, Search, Bell, Menu, X, ChefHat, Moon, Sun, LogOut,
} from "lucide-react";
import bowl from "@/assets/bowl.png";

export const nav = [
  { to: "/", label: "Painel", icon: LayoutGrid },
  { to: "/menu-items", label: "Pratos", icon: UtensilsCrossed },
  { to: "/categories", label: "Categorias", icon: Tags },
  { to: "/orders", label: "Encomendas", icon: ClipboardList },
  { to: "/customers", label: "Clientes", icon: Users },
  { to: "/inventory", label: "Stock", icon: Package },
  { to: "/analytics", label: "Análises", icon: TrendingUp },
  { to: "/reports", label: "Relatórios", icon: FileText },
  { to: "/marketing", label: "Marketing", icon: Megaphone },
  { to: "/reviews", label: "Avaliações", icon: Star },
  { to: "/settings", label: "Definições", icon: Settings },
] as const;

const notes = ["Nova encomenda #ORD-1063 recebida", "O stock de galinha está a acabar", "Luísa deixou uma avaliação de 5★"];

export function Shell({ title, children, search, onSearch }: { title: string; children: ReactNode; search?: string; onSearch?: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const [bell, setBell] = useState(false);
  const [unread, setUnread] = useState(3);
  const [pro, setPro] = useState(false);
  const [email, setEmail] = useState("");
  const [dark, setDark] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ""));
  }, []);
  const toggleTheme = () => {
    const d = !dark; setDark(d);
    document.documentElement.classList.toggle("dark", d);
    localStorage.setItem("theme", d ? "dark" : "light");
  };
  const signOut = async () => { await supabase.auth.signOut(); navigate({ to: "/auth", replace: true }); };

  return (
    <div className="min-h-screen bg-background text-foreground lg:flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 border-r bg-card p-4 transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-6 flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"><ChefHat className="h-5 w-5" /></div>
          <div>
            <p className="font-bold leading-tight">Food<span className="text-primary">Analytics</span></p>
            <p className="text-[11px] text-muted-foreground">Gestão inteligente</p>
          </div>
          <button className="ml-auto lg:hidden" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
        </div>
        <nav className="space-y-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link key={to} {...(to === "/" ? { to: "/" as const } : { to: "/$section" as const, params: { section: to.slice(1) } })} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-accent"
              activeProps={{ className: "!bg-primary !text-primary-foreground shadow-glow" }}>
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 rounded-xl bg-accent p-4 text-center">
          <img src={bowl} alt="Prato de comida" loading="lazy" width={816} height={816} className="mx-auto -mt-2 h-24 w-24 object-contain" />
          <p className="mt-2 font-bold">{pro ? "Já é Pro! 🎉" : "Passar a Pro"}</p>
          <p className="mt-1 text-xs text-muted-foreground">Desbloqueie análises avançadas e faça crescer o seu negócio.</p>
          <button onClick={() => setPro(true)} disabled={pro} className="mt-3 w-full rounded-lg bg-primary py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60">
            {pro ? "Ativado" : "Ativar agora"}
          </button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-foreground/30 lg:hidden" onClick={() => setOpen(false)} />}

      <div className="flex-1 min-w-0">
        <header className="flex items-center gap-3 border-b bg-card px-4 py-3 md:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
          <h2 className="font-semibold">{title}</h2>
          <div className="mx-auto hidden w-full max-w-sm items-center gap-2 rounded-full border bg-background px-4 py-2 md:flex">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={search ?? ""} onChange={(e) => onSearch?.(e.target.value)} placeholder="Pesquisar pratos, encomendas, clientes..." className="w-full bg-transparent text-sm outline-none" />
          </div>
          <div className="relative ml-auto flex items-center gap-4 md:ml-0">
            <button className="relative" onClick={() => { setBell(!bell); setUnread(0); }}>
              <Bell className="h-5 w-5" />
              {unread > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">{unread}</span>}
            </button>
            {bell && (
              <div className="absolute right-0 top-8 z-50 w-64 rounded-xl border bg-popover p-2 shadow-card">
                {notes.map((n) => <p key={n} className="rounded-md px-3 py-2 text-sm hover:bg-accent">{n}</p>)}
              </div>
            )}
            <Link to="/$section" params={{ section: "settings" }}><Settings className="h-5 w-5" /></Link>
            <button onClick={toggleTheme} aria-label={dark ? "Modo claro" : "Modo escuro"} title={dark ? "Modo claro" : "Modo escuro"}>{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-bold uppercase text-primary">{email.slice(0, 2) || "?"}</div>
              <div className="hidden text-sm sm:block"><p className="max-w-[160px] truncate font-semibold leading-tight">{email}</p><p className="text-xs text-muted-foreground">Proprietário</p></div>
              <button onClick={signOut} aria-label="Sair" title="Sair"><LogOut className="h-4 w-4" /></button>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`rounded-2xl border bg-card p-5 shadow-card ${className}`}>{children}</div>;
}
