/**
 * Only these product handles can be bought online. Every other product is
 * display-only: it shows "Online ordering coming soon" and the checkout API
 * refuses it. To open another product for sale, add its handle here.
 */
export const ORDERABLE_HANDLES: ReadonlySet<string> = new Set(["wellington-copper"]);

export function isOrderable(handle: string): boolean {
  return ORDERABLE_HANDLES.has(handle);
}
