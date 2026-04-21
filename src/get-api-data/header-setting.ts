import { unstable_cache } from "next/cache";

// get all header settings
export const getHeaderSettings = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/header-settings`);
      if (!res.ok) return null;
      const settings = await res.json();
      return Array.isArray(settings) && settings[0] ? settings[0] : null;
    } catch {
      return null;
    }
  },
  ["header-setting"],
  { tags: ["header-setting"] },
);
