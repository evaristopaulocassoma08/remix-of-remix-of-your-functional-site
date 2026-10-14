export type Range = "today" | "week" | "month";

const hours = ["00h", "02h", "04h", "06h", "08h", "10h", "12h", "14h", "16h", "18h", "20h", "23h"];
export const trend: Record<Range, { label: string; revenue: number; orders: number }[]> = {
  today: hours.map((label, i) => ({
    label,
    revenue: [80000, 60000, 90000, 150000, 230000, 360000, 560000, 420000, 260000, 350000, 320000, 180000][i]!,
    orders: [3, 2, 4, 7, 11, 18, 28, 21, 12, 17, 15, 8][i]!,
  })),
  week: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((label, i) => ({
    label,
    revenue: [2100000, 2450000, 1980000, 2730000, 3245000, 3890000, 3520000][i]!,
    orders: [110, 128, 102, 141, 168, 201, 183][i]!,
  })),
  month: ["S1", "S2", "S3", "S4"].map((label, i) => ({
    label,
    revenue: [15200000, 17150000, 16530000, 19870000][i]!,
    orders: [790, 902, 861, 1040][i]!,
  })),
};

export const categories = [
  { name: "Prato Principal", orders: 93, color: "var(--chart-1)" },
  { name: "Petiscos", orders: 34, color: "var(--chart-4)" },
  { name: "Bebidas", orders: 25, color: "var(--chart-2)" },
  { name: "Sobremesas", orders: 16, color: "var(--chart-5)" },
];

export type Dish = { id: string; name: string; orders: number; price: number; emoji: string; category: string };
export const dishes: Dish[] = [
  { id: "1", name: "Mufete de Cacusso", orders: 124, price: 5200, emoji: "🐟", category: "Prato Principal" },
  { id: "2", name: "Muamba de Galinha", orders: 98, price: 5900, emoji: "🍛", category: "Prato Principal" },
  { id: "3", name: "Funje com Carne Seca", orders: 76, price: 4500, emoji: "🍚", category: "Prato Principal" },
  { id: "4", name: "Pastéis de Bacalhau", orders: 65, price: 1800, emoji: "🥟", category: "Petiscos" },
  { id: "5", name: "Pudim de Leite", orders: 54, price: 2200, emoji: "🍮", category: "Sobremesas" },
  { id: "6", name: "Sumo de Múcua", orders: 41, price: 1200, emoji: "🥤", category: "Bebidas" },
];

export type OrderStatus = "Concluída" | "Em preparação" | "Pendente" | "Cancelada";
export type Order = { id: string; customer: string; dish: string; amount: number; status: OrderStatus; time: string };
export const orders: Order[] = Array.from({ length: 24 }, (_, i) => {
  const d = dishes[i % dishes.length]!;
  const st: OrderStatus[] = ["Concluída", "Concluída", "Em preparação", "Concluída", "Pendente", "Cancelada"];
  return {
    id: `#ORD-${1040 + i}`,
    customer: ["Nádia", "Mário", "Luísa", "Kiala", "Pedro", "Esperança", "José", "Marta"][i % 8]!,
    dish: d.name,
    amount: d.price * (1 + (i % 3)),
    status: st[i % st.length]!,
    time: `${(i % 12) + 1}:${String((i * 7) % 60).padStart(2, "0")}`,
  };
});

export type Customer = { name: string; orders: number; spent: number; joined: string };
export const customers: Customer[] = ["Nádia Silva", "Mário Santos", "Luísa Ferreira", "Kiala Neto", "Pedro Domingos", "Esperança Costa", "José Manuel", "Marta Cardoso"].map(
  (name, i) => ({ name, orders: 30 - i * 3, spent: 420000 - i * 41000, joined: `${i + 2} Jun 2026` }),
);

export type StockItem = { item: string; stock: number; unit: string; min: number };
export const inventory: StockItem[] = [
  { item: "Peixe Cacusso", stock: 12, unit: "kg", min: 5 },
  { item: "Fuba de Bombó", stock: 40, unit: "kg", min: 15 },
  { item: "Galinha", stock: 4, unit: "kg", min: 8 },
  { item: "Tomate", stock: 18, unit: "kg", min: 10 },
  { item: "Óleo de Palma", stock: 3, unit: "L", min: 4 },
  { item: "Leite", stock: 25, unit: "L", min: 10 },
];

export type Review = { name: string; rating: number; text: string };
export const reviews: Review[] = [
  { name: "Luísa", rating: 5, text: "A melhor muamba da cidade! Entrega super rápida." },
  { name: "Kiala", rating: 4, text: "O mufete estava rico e bem temperado." },
  { name: "Pedro", rating: 3, text: "Os pastéis estavam bons mas chegaram um pouco frios." },
  { name: "Esperança", rating: 5, text: "O pudim é incrível. Vou pedir de novo." },
];

export type Campaign = { id: string; name: string; channel: string; budget: number; status: "Ativa" | "Pausada" | "Rascunho" };
export const campaigns: Campaign[] = [
  { id: "1", name: "Almoço de Sexta -10%", channel: "WhatsApp", budget: 50000, status: "Ativa" },
  { id: "2", name: "Menu Família Fim-de-Semana", channel: "Instagram", budget: 80000, status: "Ativa" },
  { id: "3", name: "Entrega Grátis Maianga", channel: "SMS", budget: 30000, status: "Pausada" },
];

/** Format a number as Angolan Kwanza: Kz 1.250.000 */
export const kz = (n: number) => "Kz " + Math.round(n).toLocaleString("pt-AO");
