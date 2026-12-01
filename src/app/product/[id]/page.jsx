import ProductDetailView from '@/components/ProductDetailView';
import { PRODUCTS } from '@/data/products';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export default async function ProductByIdPage({ params }) {
  const resolved = await params;
  return <ProductDetailView productId={resolved.id || 'p4'} />;
}
