import type { Product, ProductVariant } from "@/types/product";
import type { Collection } from "@/types/collection";
import type {
  ShopifyCollection,
  ShopifyProduct,
  ShopifyVariant,
} from "@/lib/shopify/catalog";
import { isOrderable } from "@/lib/constants/orderable";

// Shopify's automatic "Home page" collection isn't a product category.
const IGNORED_COLLECTIONS = new Set(["frontpage"]);

function optionValue(v: ShopifyVariant, name: string): string | undefined {
  return v.selectedOptions.find((o) => o.name.toLowerCase() === name.toLowerCase())?.value;
}

function slug(text: string): string {
  return text.toLowerCase().replace(/[\s/]+/g, "-");
}

function buildVariants(sp: ShopifyProduct, local: Product | undefined): ProductVariant[] {
  const hasSize = sp.variants.nodes.some((v) => optionValue(v, "Size") !== undefined);
  const orderable = isOrderable(sp.handle);

  // Group Shopify variants (Feel x Size) into one site variant per feel.
  const groups = new Map<string, ShopifyVariant[]>();
  for (const v of sp.variants.nodes) {
    const feel = optionValue(v, "Feel") ?? (hasSize ? "Standard" : v.title);
    groups.set(feel, [...(groups.get(feel) ?? []), v]);
  }

  return [...groups].map(([feel, vs]) => {
    const base = local?.variants.find((lv) => lv.title.toLowerCase() === feel.toLowerCase());
    const sizeEntries = hasSize
      ? vs
          .filter((v) => v.availableForSale)
          .map((v) => [optionValue(v, "Size") as string, Number(v.price.amount)] as const)
      : [];
    const prices = vs.map((v) => Number(v.price.amount));

    return {
      ...base,
      id: base?.id ?? `${sp.handle}-${slug(feel)}`,
      title: base?.title ?? feel,
      price: Math.min(...prices),
      // Only products open for online sale reflect Shopify's availability.
      available: orderable ? vs.some((v) => v.availableForSale) : true,
      sizePrices: sizeEntries.length > 0 ? Object.fromEntries(sizeEntries) : undefined,
    };
  });
}

function mergeProduct(local: Product | undefined, sp: ShopifyProduct): Product {
  const variants = buildVariants(sp, local);
  const prices = variants.map((v) => v.price);
  const description = sp.description.trim() || local?.description || "";

  const collections = sp.collections.nodes.filter((c) => !IGNORED_COLLECTIONS.has(c.handle));
  const keepLocalCollection = local && collections.some((c) => c.handle === local.collectionHandle);
  const shopifyCollection = keepLocalCollection ? undefined : collections[0];

  return {
    features: [],
    specs: {},
    images: [],
    ...local,
    id: local?.id ?? `prod-${sp.handle}`,
    handle: sp.handle,
    name: sp.title,
    description,
    shortDescription: local?.shortDescription ?? description.slice(0, 160),
    collectionHandle: shopifyCollection?.handle ?? local?.collectionHandle ?? "",
    collectionName: shopifyCollection?.title ?? local?.collectionName ?? "",
    price: Math.min(...prices),
    priceRange: { min: Math.min(...prices), max: Math.max(...prices) },
    variants,
    // Shopify photos win for product cards and pages (1st = card, 2nd = page photo).
    // The site's own files are only a fallback for products with no Shopify photo.
    cardImage: sp.images.nodes[0]?.url ?? local?.cardImage,
    mattressImage:
      sp.images.nodes[1]?.url ?? sp.images.nodes[0]?.url ?? local?.mattressImage,
    tags: [...new Set([...(local?.tags ?? []), ...sp.tags.map((t) => t.toLowerCase())])],
  };
}

/**
 * Shopify is the source of truth for names, descriptions, prices, sizes,
 * availability and collections. Local data supplies images, specs, diagrams
 * and anything Shopify doesn't have. Products not yet in Shopify keep showing
 * from local data, and products only in Shopify are added.
 */
export function mergeProducts(local: Product[], shopify: ShopifyProduct[]): Product[] {
  const byHandle = new Map(
    shopify.filter((sp) => sp.variants.nodes.length > 0).map((sp) => [sp.handle, sp])
  );
  const merged = local.map((p) => {
    const sp = byHandle.get(p.handle);
    return sp ? mergeProduct(p, sp) : p;
  });
  const localHandles = new Set(local.map((p) => p.handle));
  for (const sp of byHandle.values()) {
    if (!localHandles.has(sp.handle)) merged.push(mergeProduct(undefined, sp));
  }
  return merged;
}

export function mergeCollections(
  local: Collection[],
  shopify: ShopifyCollection[],
  products: Product[]
): Collection[] {
  return local.map((c) => {
    const sc = shopify.find((s) => s.handle === c.handle);
    return {
      ...c,
      name: sc?.title || c.name,
      description: sc?.description.trim() || c.description,
      productCount: products.filter((p) => p.collectionHandle === c.handle).length,
    };
  });
}
