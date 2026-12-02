const API_BASES = [
  "https://openapi.programming-hero.com/api/bazardor",
  "https://api.api-store.workers.dev/api/bazardor",
  "https://api.abcz.workers.dev/api/bazardor",
];

export type Product = {
  id: number;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon: string;
  unit: string;
  image: string;
  today: number;
  change: { dir: "up" | "down" | "flat"; pct: number };
  markets: { market: string; division: string; min: number; max: number }[];
};

export async function getProducts(): Promise<Product[]> {
  for (const base of API_BASES) {
    try {
      const response = await fetch(base + "/products", {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) continue;
      const payload = await response.json();
      const products = Array.isArray(payload) ? payload : payload?.data;
      if (Array.isArray(products) && products.every((item) => item?.slug && typeof item.today === "number")) {
        return products;
      }
    } catch {
      // Try the next assignment API mirror.
    }
  }
  throw new Error("বাজারের দাম পাওয়া যায়নি।");
}

export const number = new Intl.NumberFormat("bn-BD");
const percent = new Intl.NumberFormat("bn-BD", { minimumFractionDigits: 1 });
const units: Record<string, string> = { kg: "কেজি", liter: "লিটার", litre: "লিটার", dozen: "ডজন", piece: "পিস", pcs: "পিস" };

export function unitLabel(unit: string) {
  return units[unit] ?? unit;
}

export function priceChange({ dir, pct }: Product["change"]) {
  return `${{ up: "▲", down: "▼", flat: "—" }[dir]} ${percent.format(Math.abs(pct))}%`;
}
