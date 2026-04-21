import { unstable_cache } from "next/cache";

export const getCountdowns = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/countdowns`);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  },
  ["countdowns"],
  { tags: ["countdowns"] },
);
