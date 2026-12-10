import type { Product } from "@/types/product";
import { MOCK_PRODUCTS } from "@/data/mock-products";
import { getShopifyCatalog } from "@/lib/shopify/catalog";
import { mergeProducts } from "./merge";

export async function getAllProducts(): Promise<Product[]> {
  const catalog = await getShopifyCatalog();
  return mergeProducts(MOCK_PRODUCTS, catalog?.products ?? []);
}

export async function getProductByHandle(handle: string): Promise<Product | undefined> {
  return (await getAllProducts()).find((p) => p.handle === handle);
}

export async function getProductsByCollection(collectionHandle: string): Promise<Product[]> {
  return (await getAllProducts()).filter((p) => p.collectionHandle === collectionHandle);
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  return (await getAllProducts()).filter((p) => p.tags.includes("featured")).slice(0, limit);
}
