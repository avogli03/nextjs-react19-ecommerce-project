import { unstable_cache } from "next/cache";

// get all categories
export const getCategories = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/categories`);
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  },
  ["categories"],
  { tags: ["categories"] },
);

// GET CATEGORY BY SLUG
export const getCategoryBySlug = unstable_cache(
  async (slug: string) => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/categories/${slug}`,
      );
      if (!res.ok) return null;
      const data = await res.json();
      return data && typeof data === "object" ? data : null;
    } catch {
      return null;
    }
  },
  ["categories"],
  { tags: ["categories"] },
);

// GET CATEGORY BY ID
export const getCategoryById = unstable_cache(
  async (id: number) => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/categories/${id}`,
      );
      if (!res.ok) return null;
      const data = await res.json();
      return data && typeof data === "object" ? data : null;
    } catch {
      return null;
    }
  },
  ["categories"],
  { tags: ["categories"] },
);
