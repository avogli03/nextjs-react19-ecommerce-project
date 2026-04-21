import { unstable_cache } from "next/cache";

export const getReviews = unstable_cache(
  async (productSlug: string) => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/reviews?productSlug=${productSlug}&isApproved=true`,
      );
      if (!res.ok) return { reviews: [], avgRating: 0, totalRating: 0 };
      const reviews = await res.json();
      if (!Array.isArray(reviews))
        return { reviews: [], avgRating: 0, totalRating: 0 };
      return {
        reviews,
        avgRating:
          reviews.length > 0
            ? reviews.reduce(
                (sum: number, review: any) => sum + review?.ratings,
                0,
              ) / reviews.length
            : 0,
        totalRating: reviews.length,
      };
    } catch {
      return { reviews: [], avgRating: 0, totalRating: 0 };
    }
  },
  ["reviews"],
  { tags: ["reviews"] },
);
