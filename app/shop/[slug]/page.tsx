import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/shop/product-detail-client";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  const related = getRelatedProducts(product);

  return <ProductDetailClient product={product} related={related} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return {
    title: product
      ? `${product.name} — Quack & Co.`
      : "Product — Quack & Co.",
  };
}
