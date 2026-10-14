import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/** Per-user state synced to Lovable Cloud (app_state table). Hooks sharing a key share state. */
type Entry = { value: unknown; loaded: boolean; subs: Set<(v: unknown) => void>; timer?: ReturnType<typeof setTimeout> };
const cache = new Map<string, Entry>();
let userId: string | null = null;

supabase.auth.onAuthStateChange((_e, session) => {
  const id = session?.user.id ?? null;
  if (id !== userId) { userId = id; cache.clear(); }
});

async function uid() {
  if (userId) return userId;
  const { data } = await supabase.auth.getUser();
  userId = data.user?.id ?? null;
  return userId;
}

function entry(key: string, seed: unknown) {
  let e = cache.get(key);
  if (!e) {
    e = { value: seed, loaded: false, subs: new Set() };
    cache.set(key, e);
    const ent = e;
    void (async () => {
      const id = await uid();
      if (!id) return;
      const { data } = await supabase.from("app_state").select("value").eq("user_id", id).eq("key", key).maybeSingle();
      if (data) { ent.value = data.value; ent.subs.forEach((s) => s(ent.value)); }
      ent.loaded = true;
    })();
  }
  return e;
}

function save(key: string, e: Entry) {
  clearTimeout(e.timer);
  e.timer = setTimeout(async () => {
    const id = await uid();
    if (!id) return;
    await supabase.from("app_state").upsert({ user_id: id, key, value: e.value as never, updated_at: new Date().toISOString() });
  }, 400);
}

export function usePersistent<T>(key: string, seed: T) {
  const [value, setLocal] = useState<T>(seed);
  useEffect(() => {
    const e = entry(key, seed);
    setLocal(e.value as T);
    const sub = (v: unknown) => setLocal(v as T);
    e.subs.add(sub);
    return () => { e.subs.delete(sub); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const setValue = (u: T | ((p: T) => T)) => {
    const e = entry(key, seed);
    e.value = typeof u === "function" ? (u as (p: T) => T)(e.value as T) : u;
    e.subs.forEach((s) => s(e.value));
    save(key, e);
  };
  return [value, setValue] as const;
}

/** Delete all of this user's saved data. */
export async function resetAll() {
  const id = await uid();
  if (id) await supabase.from("app_state").delete().eq("user_id", id);
  cache.clear();
}
