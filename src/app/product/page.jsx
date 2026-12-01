'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ProductDetailView from '@/components/ProductDetailView';

function ProductQueryInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || 'p4';
  return <ProductDetailView productId={id} />;
}

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center text-outline">
          Đang tải chi tiết sản phẩm...
        </div>
      }
    >
      <ProductQueryInner />
    </Suspense>
  );
}
