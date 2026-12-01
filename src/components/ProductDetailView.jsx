'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PRODUCTS, formatVND, productOf } from '@/data/products';
import { useAtelier } from '@/context/AtelierContext';

export default function ProductDetailView({ productId = 'p4' }) {
  const router = useRouter();
  const product = productOf(productId);
  const { addToCart, toggleWishlist, wishlistIds } = useAtelier();

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActiveImage((product.gallery?.length ? product.gallery : [product.image])[0]);
    setSelectedSize(product.sizes[0] || 'M');
    setQty(1);
  }, [product]);

  const wished = wishlistIds.includes(product.id);
  const related = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4);

  const handleBuyNow = async () => {
    if (!(await addToCart(product.id, selectedSize, qty))) return;
    router.push('/cart');
  };

  return (
    <>
      <Navbar />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-6 pb-2">
        <nav className="flex items-center space-x-2 text-body-sm font-body-sm text-outline">
          <Link className="hover:text-primary transition-colors" href="/">
            Trang chủ
          </Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <Link className="hover:text-primary transition-colors" href="/collection">
            Bộ sưu tập
          </Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-on-surface font-medium line-clamp-1">{product.name}</span>
        </nav>
      </div>

      <main className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <section className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4" aria-label="Thư viện ảnh sản phẩm">
          <div className="sm:col-span-2 flex sm:flex-col gap-3 order-2 sm:order-1">
            {gallery.map((imgUrl, index) => (
              <button
                key={imgUrl + index}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`aspect-[3/4] w-20 sm:w-full rounded-xl overflow-hidden border bg-surface-container-lowest transition-all ${
                  activeImage === imgUrl
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-outline-variant/50 hover:border-primary/60'
                }`}
              >
                <img
                  alt={`${product.name} góc ${index + 1}`}
                  className="w-full h-full object-cover"
                  src={imgUrl}
                />
              </button>
            ))}
          </div>

          <div className="sm:col-span-10 order-1 sm:order-2 rounded-2xl overflow-hidden border border-outline-variant/50 bg-surface-container aspect-[3/4] japandi-shadow">
            <img
              alt={product.name}
              className="w-full h-full object-cover object-top"
              src={activeImage}
            />
          </div>
        </section>

        <section className="lg:col-span-5 space-y-6">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
              {product.material} / Capsule 2025
            </span>
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mt-2">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-4 mt-4">
              <span className="text-headline-md font-headline-md font-semibold text-primary">
                {formatVND(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-body-md text-outline line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
              {product.badge && (
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-primary text-label-caps font-label-caps">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          <p className="text-body-lg font-body-lg text-on-surface-variant font-light leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between py-3 border-y border-outline-variant/40 text-label-caps font-label-caps text-on-surface-variant uppercase">
            <span>Giao hàng 2 - 3 ngày</span>
            <span>Miễn phí vận chuyển từ 500.000đ</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-label-interactive font-label-interactive font-semibold text-on-surface">
                Kích cỡ
              </h2>
              <span className="text-body-sm text-outline">Màu: {product.colorName}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[3.25rem] px-3 h-10 rounded-xl border text-body-sm font-semibold transition-all ${
                    selectedSize === size
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-outline-variant rounded-xl bg-surface-container-lowest h-12 px-2">
              <button
                type="button"
                aria-label="Giảm số lượng"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center text-outline hover:text-on-surface text-lg"
              >
                −
              </button>
              <span className="w-10 text-center font-semibold text-on-surface">{qty}</span>
              <button
                type="button"
                aria-label="Tăng số lượng"
                onClick={() => setQty((q) => q + 1)}
                className="w-9 h-9 flex items-center justify-center text-outline hover:text-on-surface text-lg"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 h-12 px-6 bg-primary hover:bg-tertiary text-on-primary rounded-xl font-label-interactive text-label-interactive font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              <span>Tiến hành thanh toán</span>
            </button>

            <button
              type="button"
              onClick={() => addToCart(product.id, selectedSize, qty)}
              className="h-12 px-5 border border-primary text-primary hover:bg-secondary-container rounded-xl font-label-interactive text-label-interactive transition-colors"
            >
              Thêm vào giỏ
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Lưu yêu thích"
              className={`h-12 w-12 rounded-xl border flex items-center justify-center transition-colors ${
                wished
                  ? 'border-primary bg-secondary-container text-primary'
                  : 'border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
              }`}
            >
              <span className={`material-symbols-outlined ${wished ? 'fill-icon' : ''}`}>
                favorite
              </span>
            </button>
          </div>

          <p className="text-body-sm text-outline">
            130 khách hàng đang quan tâm thiết kế này trong 24 giờ qua.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="bg-surface-container-low border border-outline-variant/40 rounded-xl p-4">
              <h3 className="text-label-caps font-label-caps uppercase text-primary">Chất liệu</h3>
              <p className="text-body-sm text-on-surface-variant mt-1">
                {product.material}, không tẩy trắng hóa học.
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/40 rounded-xl p-4">
              <h3 className="text-label-caps font-label-caps uppercase text-primary">Bảo quản</h3>
              <p className="text-body-sm text-on-surface-variant mt-1">
                Giặt nhẹ nước lạnh, phơi mát tự nhiên, ủi hơi nhẹ.
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant/40 rounded-xl p-4">
              <h3 className="text-label-caps font-label-caps uppercase text-primary">Xuất xứ</h3>
              <p className="text-body-sm text-on-surface-variant mt-1">
                May đo thủ công tại xưởng Matcha Atelier Việt Nam.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-xs text-outline">
                <strong className="text-on-surface">Khách hàng đã mua</strong>
                <span className="text-primary">★★★★★</span>
              </div>
              <p className="text-body-sm text-on-surface-variant italic">
                &ldquo;Phom dáng tinh tế mà vẫn cực kỳ thoải mái, mặc nhẹ tênh cả ngày.&rdquo;
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-xs text-outline">
                <strong className="text-on-surface">Ghi chú Stylist</strong>
                <span className="text-primary">Editor pick</span>
              </div>
              <p className="text-body-sm text-on-surface-variant italic">
                &ldquo;Thiết kế lý tưởng cho tủ đồ tối giản, dễ phối cùng sandal hoặc túi tote vải mộc.&rdquo;
              </p>
            </div>
          </div>
        </section>
      </main>

      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-14 border-t border-outline-variant/40">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-label-caps text-label-caps uppercase text-primary tracking-wider">
              Hoàn thiện phong cách
            </p>
            <h2 className="font-headline-lg text-headline-sm md:text-headline-lg text-on-surface mt-1">
              Có Thể Bạn Cũng Thích
            </h2>
          </div>
          <Link href="/collection" className="text-label-interactive text-primary hover:underline">
            Xem tất cả →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/product?id=${item.id}`}
              className="group bg-surface-container-lowest border border-outline-variant/50 rounded-xl overflow-hidden japandi-shadow hover:border-primary/50 transition-all"
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container">
                <img
                  alt={item.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                />
              </div>
              <div className="p-4">
                <h3 className="text-body-md font-medium text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-semibold text-primary">{formatVND(item.price)}</span>
                  <span className="text-xs text-outline">{item.sizeLabel}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
