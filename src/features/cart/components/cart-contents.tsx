"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils/format-price";

export function CartContents() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setCheckingOut(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            handle: i.handle,
            variantTitle: i.variantTitle,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) throw new Error(data.error ?? "Could not start checkout.");
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start checkout.");
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mt-4">
        <p className="text-slate">Your cart is empty.</p>
        <Link href="/" className="mt-6 inline-flex items-center h-11 px-6 bg-charcoal text-white text-sm font-semibold tracking-wide">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
      <ul className="divide-y divide-fog border-y border-fog">
        {items.map((item) => (
          <li key={item.variantId} className="flex gap-4 py-6">
            <Link href={`/products/${item.handle}`} className="relative w-24 h-24 shrink-0 bg-fog">
              {item.image && (
                <Image src={item.image.src} alt={item.image.alt} fill sizes="96px" className="object-cover" />
              )}
            </Link>
            <div className="flex-1">
              <Link href={`/products/${item.handle}`} className="font-medium text-charcoal">
                {item.name}
              </Link>
              <p className="text-sm text-slate">{item.variantTitle}</p>
              <div className="mt-3 flex items-center gap-4">
                <div className="inline-flex items-center border border-fog">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    className="w-8 h-8"
                    onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm" aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    className="w-8 h-8"
                    onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="text-sm text-slate underline"
                  onClick={() => removeItem(item.variantId)}
                >
                  Remove
                </button>
              </div>
            </div>
            <p className="font-medium text-charcoal">{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>

      <aside className="h-fit border border-fog p-6">
        <div className="flex justify-between font-medium text-charcoal">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-2 text-sm text-slate">Free shipping on all orders.</p>
        <button
          type="button"
          onClick={handleCheckout}
          disabled={checkingOut}
          className="mt-6 flex w-full items-center justify-center h-12 bg-charcoal text-white text-sm font-semibold tracking-wide disabled:opacity-60"
        >
          {checkingOut ? "Redirecting…" : "Checkout"}
        </button>
        {error && (
          <p className="mt-3 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}
      </aside>
    </div>
  );
}
