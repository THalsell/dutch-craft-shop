import { NextRequest, NextResponse } from "next/server";
import { shopifyFetch } from "@/lib/shopify/fetcher";
import { PRODUCT_VARIANTS_QUERY } from "@/lib/shopify/queries";
import { CART_CREATE_MUTATION } from "@/lib/shopify/mutations";
import { isOrderable } from "@/lib/constants/orderable";

type IncomingItem = { handle: string; variantTitle: string; quantity: number };

type VariantsResult = {
  product: { variants: { nodes: { id: string; title: string; availableForSale: boolean }[] } } | null;
};

type CartCreateResult = {
  cartCreate: { cart: { checkoutUrl: string } | null; userErrors: { message: string }[] };
};

export async function POST(request: NextRequest) {
  let items: IncomingItem[];
  try {
    ({ items } = await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  // Only products opened for online sale can be bought, whatever is in Shopify.
  if (items.some((i) => !isOrderable(i?.handle))) {
    return NextResponse.json(
      { error: "One or more items in your cart are not available for online ordering." },
      { status: 403 }
    );
  }

  try {
    // Resolve each cart item to a real Shopify variant, so prices always come from Shopify.
    const handles = [...new Set(items.map((i) => i.handle))];
    const variantsByHandle = new Map<string, Map<string, { id: string; availableForSale: boolean }>>();
    for (const handle of handles) {
      const data = await shopifyFetch<VariantsResult>(PRODUCT_VARIANTS_QUERY, { handle });
      const nodes = data.product?.variants.nodes ?? [];
      variantsByHandle.set(handle, new Map(nodes.map((v) => [v.title, v])));
    }

    const lines: { merchandiseId: string; quantity: number }[] = [];
    for (const item of items) {
      const variant = variantsByHandle.get(item.handle)?.get(item.variantTitle);
      const quantity = Math.floor(Number(item.quantity));
      if (!variant || !variant.availableForSale || !(quantity > 0)) {
        return NextResponse.json(
          { error: `"${item.variantTitle}" is no longer available. Please remove it from your cart.` },
          { status: 409 }
        );
      }
      lines.push({ merchandiseId: variant.id, quantity });
    }

    const result = await shopifyFetch<CartCreateResult>(CART_CREATE_MUTATION, { lines });
    const { cart, userErrors } = result.cartCreate;
    if (!cart || userErrors.length > 0) {
      return NextResponse.json(
        { error: userErrors[0]?.message ?? "Could not start checkout." },
        { status: 502 }
      );
    }

    return NextResponse.json({ checkoutUrl: cart.checkoutUrl });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Could not start checkout. Please try again." }, { status: 500 });
  }
}
