import ProductDetailView from '@/components/ProductDetailView';

export default async function ProductByIdPage({ params }) {
  const resolved = await params;
  return <ProductDetailView productId={resolved.id || 'p4'} />;
}
