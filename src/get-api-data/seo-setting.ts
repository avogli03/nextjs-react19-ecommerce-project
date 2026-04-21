import { unstable_cache } from "next/cache";

// get all seo settings
export const getSeoSettings = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/seo-settings`);
      if (!res.ok) return null;
      const settings = await res.json();
      return Array.isArray(settings) && settings[0] ? settings[0] : null;
    } catch {
      return null;
    }
  },
  ["seo-setting"],
  { tags: ["seo-setting"] },
);

export const getSiteName = unstable_cache(
  async () => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/seo-settings?select=siteName`,
      );
      if (!res.ok) return process.env.SITE_NAME || "Cozy-commerce";
      const data = await res.json();
      const siteName =
        Array.isArray(data) && data[0]?.siteName ? data[0].siteName : null;
      return siteName || process.env.SITE_NAME || "Cozy-commerce";
    } catch {
      return process.env.SITE_NAME || "Cozy-commerce";
    }
  },
  ["site-name"],
  { tags: ["site-name"] },
);

// get logo
export const getLogo = unstable_cache(
  async () => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/header-settings?select=headerLogo`,
      );
      if (!res.ok)
        return "https://res.cloudinary.com/dc6svbdh9/image/upload/v1746335068/header/tsvfm6pvfwpbpyqdtxwn.svg";
      const data = await res.json();
      const headerLogo =
        Array.isArray(data) && data[0]?.headerLogo ? data[0].headerLogo : null;
      return (
        headerLogo ||
        "https://res.cloudinary.com/dc6svbdh9/image/upload/v1746335068/header/tsvfm6pvfwpbpyqdtxwn.svg"
      );
    } catch {
      return "https://res.cloudinary.com/dc6svbdh9/image/upload/v1746335068/header/tsvfm6pvfwpbpyqdtxwn.svg";
    }
  },
  ["header-logo"],
  { tags: ["header-logo"] },
);

// get email logo
export const getEmailLogo = unstable_cache(
  async () => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/header-settings?select=emailLogo`,
      );
      if (!res.ok)
        return "https://res.cloudinary.com/dc6svbdh9/image/upload/v1746693785/logo_ouegg7.png";
      const data = await res.json();
      const emailLogo =
        Array.isArray(data) && data[0]?.emailLogo ? data[0].emailLogo : null;
      return (
        emailLogo ||
        "https://res.cloudinary.com/dc6svbdh9/image/upload/v1746693785/logo_ouegg7.png"
      );
    } catch {
      return "https://res.cloudinary.com/dc6svbdh9/image/upload/v1746693785/logo_ouegg7.png";
    }
  },
  ["email-logo"],
  { tags: ["email-logo"] },
);
