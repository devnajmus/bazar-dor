import { notFound } from "next/navigation";
import { getCategories, getProducts } from "../../market";
import { ProductGrid } from "../../product-grid";
import Sort from "./sort";

export default async function CategoryPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}) {
  const [{ slug }, { sort }] = await Promise.all([params, searchParams]);
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const products = await getProducts(category.slug);
  if (!products.length) notFound();
  const order = sort === "asc" || sort === "desc" ? sort : "";
  const sorted = order ? products.toSorted((a, b) => order === "asc" ? a.today - b.today : b.today - a.today) : products;

  return (
    <main className="wrap inner-page">
      <div className="section-heading">
        <h1>{category.icon} {category.nameBn}</h1>
        <Sort value={order} slug={category.slug} />
      </div>
      <ProductGrid products={sorted} />
    </main>
  );
}
