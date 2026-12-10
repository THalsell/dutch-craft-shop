import { getAllProducts } from "@/features/products/queries";
import { getAllCollections } from "@/features/collections/utils";
import { ProductsView } from "./products-view";

export const metadata = { title: "All Mattresses" };

export default async function ProductsPage() {
  const [products, collections] = await Promise.all([getAllProducts(), getAllCollections()]);
  return <ProductsView products={products} collections={collections} />;
}
