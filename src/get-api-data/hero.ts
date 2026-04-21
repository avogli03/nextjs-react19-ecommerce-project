import { unstable_cache } from "next/cache";

// get hero banners
export const getHeroBanners = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/hero/banners`);
      if (!res.ok) return [];
      const heroBanners = await res.json();
      if (!Array.isArray(heroBanners)) return [];
      return heroBanners.map((item: any) => ({
        ...item,
        product: {
          ...item.product,
          price: item.product.price,
          discountedPrice: item.product.discountedPrice,
        },
      }));
    } catch {
      return [];
    }
  },
  ["heroBanners"],
  { tags: ["heroBanners"] },
);

// get hero sliders
export const getHeroSliders = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/hero/sliders`);
      if (!res.ok) return [];
      const heroSliders = await res.json();
      if (!Array.isArray(heroSliders)) return [];
      return heroSliders.map((item: any) => ({
        ...item,
        product: {
          ...item.product,
          price: item.product.price,
          discountedPrice: item.product.discountedPrice,
        },
      }));
    } catch {
      return [];
    }
  },
  ["heroSliders"],
  { tags: ["heroSliders"] },
);

// single hero banner
export const getSingleHeroBanner = async (id: number) =>
  unstable_cache(
    async () => {
      try {
        const res = await fetch(
          `${process.env.BACKEND_API_URL}/hero/banners/${id}`,
        );
        if (!res.ok) return null;
        const data = await res.json();
        return data && typeof data === "object" ? data : null;
      } catch {
        return null;
      }
    },
    ["single-hero-banner"],
    { tags: [`single-hero-banner-${id}`] },
  );
