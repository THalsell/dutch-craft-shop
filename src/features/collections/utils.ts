import type { Collection } from "@/types/collection";
import { MOCK_COLLECTIONS } from "@/data/mock-collections";
import { getShopifyCatalog } from "@/lib/shopify/catalog";
import { getAllProducts } from "@/features/products/queries";
import { mergeCollections } from "@/features/products/merge";

export async function getAllCollections(): Promise<Collection[]> {
  const [catalog, products] = await Promise.all([getShopifyCatalog(), getAllProducts()]);
  return mergeCollections(MOCK_COLLECTIONS, catalog?.collections ?? [], products);
}

export async function getCollectionByHandle(handle: string): Promise<Collection | undefined> {
  return (await getAllCollections()).find((c) => c.handle === handle);
}
