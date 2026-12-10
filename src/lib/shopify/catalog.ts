import { cache } from "react";
import { shopifyFetch } from "./fetcher";
import { CATALOG_QUERY } from "./queries";

export type ShopifyVariant = {
  title: string;
  price: { amount: string };
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
};

export type ShopifyProduct = {
  handle: string;
  title: string;
  description: string;
  tags: string[];
  images: { nodes: { url: string; altText: string | null }[] };
  collections: { nodes: { handle: string; title: string }[] };
  variants: { nodes: ShopifyVariant[] };
};

export type ShopifyCollection = {
  handle: string;
  title: string;
  description: string;
};

export type ShopifyCatalog = {
  products: ShopifyProduct[];
  collections: ShopifyCollection[];
};

const REVALIDATE_SECONDS = 60;

/**
 * Fetches the catalog from Shopify (cached for a minute). Returns null if
 * Shopify can't be reached so the site can fall back to its local data.
 */
export const getShopifyCatalog = cache(async (): Promise<ShopifyCatalog | null> => {
  try {
    const data = await shopifyFetch<{
      products: { nodes: ShopifyProduct[] };
      collections: { nodes: ShopifyCollection[] };
    }>(CATALOG_QUERY, undefined, { revalidate: REVALIDATE_SECONDS });
    return { products: data.products.nodes, collections: data.collections.nodes };
  } catch (err) {
    console.error("Shopify catalog fetch failed, using local data:", err);
    return null;
  }
});
