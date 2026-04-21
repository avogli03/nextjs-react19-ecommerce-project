import { unstable_cache } from "next/cache";

// get product for id and title
export const getProductsIdAndTitle = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/products`);
      if (!res.ok) return [];
      const products = await res.json();
      if (!Array.isArray(products)) return [];
      return products.map((p: any) => ({ id: p.id, title: p.title }));
    } catch {
      return [];
    }
  },
  ["products"],
  { tags: ["products"] },
);

// get new arrival product
export const getNewArrivalsProduct = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/products`);
      if (!res.ok) return [];
      const products = await res.json();
      if (!Array.isArray(products)) return [];
      const newArrivals = products.slice(0, 8).map((p: any) => ({
        id: p.id,
        title: p.title,
        shortDescription: p.shortDescription,
        price: p.price,
        discountedPrice: p.discountedPrice,
        slug: p.slug,
        quantity: p.quantity,
        updatedAt: p.updatedAt,
        productVariants: p.productVariants,
        reviews: p.reviews || 0,
      }));
      return newArrivals;
    } catch {
      return [];
    }
  },
  ["products"],
  { tags: ["products"] },
);

// get best selling product
export const getBestSellingProducts = unstable_cache(
  async () => {
    try {
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/products/best-selling`,
      );
      if (!res.ok) return [];
      const products = await res.json();
      if (!Array.isArray(products)) return [];
      return products.slice(0, 6).map((p: any) => ({
        id: p.id,
        title: p.title,
        shortDescription: p.shortDescription,
        price: p.price,
        discountedPrice: p.discountedPrice,
        slug: p.slug,
        quantity: p.quantity,
        updatedAt: p.updatedAt,
        productVariants: p.productVariants,
        reviews: p.reviews || 0,
      }));
    } catch {
      return [];
    }
  },
  ["products"],
  { tags: ["products"] },
);

// get latest product
export const getLatestProducts = unstable_cache(
  async () => {
    try {
      const res = await fetch(`${process.env.BACKEND_API_URL}/products/latest`);
      if (!res.ok) return [];
      const products = await res.json();
      if (!Array.isArray(products)) return [];
      return products.slice(0, 3).map((p: any) => ({
        id: p.id,
        title: p.title,
        shortDescription: p.shortDescription,
        price: p.price,
        discountedPrice: p.discountedPrice,
        slug: p.slug,
        quantity: p.quantity,
        updatedAt: p.updatedAt,
        productVariants: p.productVariants,
        reviews: p.reviews || 0,
      }));
    } catch {
      return [];
    }
  },
  ["products"],
  { tags: ["products"] },
);

// GET ALL PRODUCTS
export const getAllProducts = unstable_cache(
  async (
    orderBy:
      | { updatedAt?: "asc" | "desc" }
      | { reviews: { _count: "asc" | "desc" } } = { updatedAt: "desc" },
  ) => {
    try {
      const sort =
        "updatedAt" in orderBy
          ? `updatedAt:${orderBy.updatedAt}`
          : "reviews" in orderBy
            ? `reviews:${orderBy.reviews._count}`
            : "updatedAt:desc";
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/products?sort=${sort}`,
      );
      if (!res.ok) return [];
      const products = await res.json();
      if (!Array.isArray(products)) return [];
      return products.map((p: any) => ({
        id: p.id,
        title: p.title,
        shortDescription: p.shortDescription,
        price: p.price,
        discountedPrice: p.discountedPrice,
        slug: p.slug,
        quantity: p.quantity,
        updatedAt: p.updatedAt,
        productVariants: p.productVariants,
        reviews: p.reviews || 0,
      }));
    } catch {
      return [];
    }
  },
  ["products"],
  { tags: ["products"] },
);

// GET PRODUCT BY SLUG
export const getProductBySlug = async (slug: string) => {
  try {
    const res = await fetch(`${process.env.BACKEND_API_URL}/products/${slug}`);
    if (!res.ok) return null;
    const product = await res.json();
    if (!product || typeof product !== "object") return null;
    return {
      ...product,
      price: product.price,
      discountedPrice: product.discountedPrice,
      reviews: product.reviews,
    };
  } catch {
    return null;
  }
};

// GET PRODUCT BY ID
export const getProductById = async (productId: string) => {
  try {
    const res = await fetch(
      `${process.env.BACKEND_API_URL}/products/${productId}`,
    );
    if (!res.ok) return null;
    const product = await res.json();
    if (!product || typeof product !== "object") return null;
    return {
      ...product,
      price: product.price,
      discountedPrice: product.discountedPrice,
    };
  } catch {
    return null;
  }
};

export const getRelatedProducts = unstable_cache(
  async (
    category: string,
    tags: string[] | undefined,
    currentProductId: string,
    productTitle: string,
  ) => {
    try {
      const params = new URLSearchParams({
        category,
        tags: tags?.join(",") || "",
        title: productTitle,
        exclude: currentProductId,
      });
      const res = await fetch(
        `${process.env.BACKEND_API_URL}/products/related?${params}`,
      );
      if (!res.ok) return [];
      const products = await res.json();
      if (!Array.isArray(products)) return [];
      return products.slice(0, 8).map((p: any) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        shortDescription: p.shortDescription,
        price: p.price,
        discountedPrice: p.discountedPrice,
        quantity: p.quantity,
        updatedAt: p.updatedAt,
        tags: p.tags,
        category: p.category,
        productVariants: p.productVariants,
        reviews: p.reviews || 0,
      }));
    } catch {
      return [];
    }
  },
  ["related-products"],
  { tags: ["products"] },
);
