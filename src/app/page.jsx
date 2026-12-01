'use client';

import Link from 'next/link';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { HOME_FEATURED_CARDS, formatVND } from '@/data/products';
import { useAtelier } from '@/context/AtelierContext';

const FILTER_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'newest', label: 'Mới về' },
  { id: 'bestseller', label: 'Bán chạy nhất' },
  { id: 'promo', label: 'Ưu đãi tuần' },
];

export default function HomePage() {
  const { addToCart, toggleWishlist, wishlistIds, addSubscriber } = useAtelier();
  const [activeTab, setActiveTab] = useState('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [activePin, setActivePin] = useState(null);

  const visibleCards =
    activeTab === 'all'
      ? HOME_FEATURED_CARDS
      : HOME_FEATURED_CARDS.filter((card) => card.tag === activeTab);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    await addSubscriber(newsletterEmail);
    setNewsletterEmail('');
  };

  return (
    <>
      <div className="bg-primary text-on-primary border-b border-outline-variant/30 py-2.5 px-4 text-center">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-3">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-tertiary-fixed animate-pulse" />
          <p className="font-body-sm text-body-sm tracking-wide text-white/95">
            Miễn phí vận chuyển cho đơn hàng từ 500.000đ &nbsp;|&nbsp; Tặng túi tote Matcha Organic cho bộ sưu tập Mùa Xuân
          </p>
        </div>
      </div>

      <Navbar />

      <section className="relative bg-surface overflow-hidden py-12 md:py-20 lg:py-24 border-b border-outline-variant/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />
                <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
                  SPRING / SUMMER 2025 ATELIER
                </span>
              </div>
              <h1 className="font-display-hero text-headline-lg-mobile md:font-display-hero md:text-display-hero text-on-surface leading-none tracking-tight">
                Sự Tinh Tế Của <br className="hidden md:inline" />
                <span className="italic font-normal text-primary">Sắc Xanh</span> Tự Nhiên
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg font-light leading-relaxed">
                BST Xuân Hè 2025 kết hợp giữa triết lý tối giản Japandi và cảm xúc an yên từ lá trà xanh nguyên bản. Từng sợi organic linen và cotton hữu cơ được dệt thủ công, nhẹ nhàng ôm ấp làn da người mặc.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  className="inline-flex items-center justify-center font-label-interactive text-label-interactive px-8 py-3.5 bg-primary text-white rounded-xl shadow-sm hover:bg-tertiary transition-all duration-200"
                  href="/collection"
                >
                  Khám Phá Bộ Sưu Tập
                </Link>
                <a
                  className="inline-flex items-center justify-center font-label-interactive text-label-interactive px-7 py-3.5 border border-primary text-on-surface bg-surface-container-lowest rounded-xl hover:bg-secondary-container transition-all duration-200 gap-2"
                  href="#lookbook"
                >
                  <span className="material-symbols-outlined text-[18px]">visibility</span>
                  Xem Lookbook
                </a>
              </div>
              <div className="pt-8 border-t border-outline-variant/40 grid grid-cols-3 gap-4">
                <div>
                  <p className="font-headline-sm text-headline-sm text-primary font-semibold">100%</p>
                  <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">
                    Organic Linen
                  </p>
                </div>
                <div>
                  <p className="font-headline-sm text-headline-sm text-primary font-semibold">Natural</p>
                  <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">
                    Eco-friendly Dye
                  </p>
                </div>
                <div>
                  <p className="font-headline-sm text-headline-sm text-primary font-semibold">50.000+</p>
                  <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">
                    Khách Hàng Tin Chọn
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="relative grid grid-cols-12 gap-4 items-end">
                <div className="col-span-8 relative">
                  <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/40 zen-shadow">
                    <img
                      alt="Matcha Suit Editorial Look"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUozWSdvTZ2c9vBcf3YSJWVaXBscv_wH4rRmx_ybHpez_wgP6XodMkYRXavhCEOw9sH88okT5swvw6D2edVtN5MJ3yeREPSFMrOoYG0ah53r4PLNWIv7WQNPPMQryUJyzIsaGa_Q5q4gStmW19tJ0TqmoFfZ60aVQ5qD5TjdtXqffWZ6SPZZ_tkTMz2qpMP6RwwBcBILtd51Q6rQSi73wEmFwutnjxeUIfmq0zmb3d"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 bg-surface-bright/90 backdrop-blur-md px-4 py-2 rounded-xl border border-outline-variant/40">
                    <p className="font-label-caps text-label-caps text-primary tracking-widest uppercase">
                      LOOK 01 • MATCHA SUIT
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface font-medium">
                      Linen Matcha &amp; White Mist Silk
                    </p>
                  </div>
                </div>
                <div className="col-span-4 flex flex-col gap-4">
                  <div className="aspect-square w-full rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/40 zen-shadow">
                    <img
                      alt="Organic linen weave macro"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtWSRBz29LgJ8zQwVQPTI-EFfDhmTRRVYD4wO6s5EEvQu4YS5kDY2XW8MgPIr5jR1maOwY-gjwuprhmywHBn2DHzykqm4HHiP0CXq5Te5oQhlzxpw1QepFNJKzHiW0SmJixKgFV6JkGnP7gVgoOAAJ_IAiaCVnyt98VEt4HxqrZrKDmsEeiU7h1FDm5ALDuromZtFsBo0xEzHNYNWvAnkBSBcCLf16lvj5zi-4aQT9"
                    />
                  </div>
                  <div className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant/40">
                    <span className="material-symbols-outlined text-primary mb-2 text-2xl">eco</span>
                    <p className="font-title-editorial text-title-editorial text-on-surface font-medium">
                      Quy chuẩn Dệt Nhật
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Đảm bảo độ bền sợi và giữ trọn màu sắc từ bột lá trà thiên nhiên.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-surface-container-lowest border-b border-outline-variant/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="font-label-caps text-label-caps uppercase text-primary tracking-wider">
                KHÁM PHÁ THEO PHONG CÁCH
              </span>
              <h2 className="font-headline-lg text-headline-sm md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
                Danh Mục Nổi Bật
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-3 md:mt-0 font-light">
              Những cấu trúc trang phục được chọn lọc để bạn dễ dàng xây dựng tủ đồ capsule bền vững mọi mùa.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                count: '32 SẢN PHẨM',
                title: 'Đầm Linen Thanh Lịch',
                href: '/collection?cat=dam-vay',
                image:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuAyUkyoZZuERnK7wZbfPFteuS9uvMug8D6JwQ-bGtS9yLj5lprsMJcFGK4fQh4AFSlprahtVJvjmQwPKckJzFhzC8m_dMQD4EaeKowcGv1f25-V05xED_xEhPYGAtJMMEYFT-g4Cebh1sWcJB0UODkiAxIMmftJ3kb2nTZHpHooSmhMxid8y5ShZXg2fvwkusv3sx7wq56wG77OMSxSQZkNCYtnx8r_QbbMvEsZ9MN3',
              },
              {
                count: '28 SẢN PHẨM',
                title: 'Áo Sơ Mi Matcha Tone',
                href: '/collection?cat=ao',
                image:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBBvN363_FKOV81c70QyWYztZiVEtNtlWdD-3V-QfOXcM2t2sBsxGVkWUJrJU5nao3CLyyEu96WOfTNMj3rOv6_dUzNwk_VBEnxdP-EJ9ONlqx88di958h7o7oPjP8tOzYLytk9FcT6OSdNv96VLMUx_W6k1PdBjLksiqYaT2uzJmCfeAr69ZCXrgrGGmAuNUOtLKzOfH2lVrxXREeY-waSClc9sZiRe3qvLMXqtnRj',
              },
              {
                count: '19 SẢN PHẨM',
                title: 'Quần Ống Rộng Minimalist',
                href: '/collection?cat=quan',
                image:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuDY-YX6LvDiyiGMyEtXASlJ9OoQmky65yQQxgbEKQAzJuG2TAYeokd33swfZIE1SAd6DlBNrdxmssgnVBz-WNcoX1WPU2EKppDhCzJm36ktDYy4CvDnYc8x0T9YNYMXYpMsBZmK1Q-ZsYjra6_L0h-rIlzvStc8v5pfdkeYYHlgNif4TfCr8zuPDu8a6aGcI91-dnp1oam6IxiFHCyIcD0N3AkpEKrE1yIk04CT9SFW',
              },
              {
                count: '15 SẢN PHẨM',
                title: 'Phụ Kiện Tinh Tế',
                href: '/collection?cat=phu-kien',
                image:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuC9hATK2WErGbO94DUJjGf4drUbPvYw8GDQNrqJO_VDoWhN9aHKrV73RoS6w0E_ZIRMbzERnilr04-EvA39aDnC30K6RjillpKwDvm9EQjd_ZR_O2QaTTjTzHlZbDQej2TdCcWxQMuP_hrjwoBRKcoZP_ANxUweLZwxvry9QTDGsAM7MvjqV0v4rh__cip4X1o7eYLAlWUKvQsJegXKA_7q-3v7Gel4z1d5U3Bt-Qfa',
              },
            ].map((cat) => (
              <div
                key={cat.title}
                className="group relative rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/40 zen-card-hover"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    src={cat.image}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="font-label-caps text-label-caps text-tertiary-fixed tracking-wider">
                    {cat.count}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-white mt-1">{cat.title}</h3>
                  <Link
                    className="mt-4 inline-flex items-center gap-2 font-label-interactive text-label-interactive text-white/90 group-hover:text-tertiary-fixed transition-colors"
                    href={cat.href}
                  >
                    Xem bộ sưu tập
                    <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-surface" id="collection">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="flex flex-col items-center text-center mb-12">
            <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
              THIẾT KẾ ĐẶC BIỆT
            </span>
            <h2 className="font-headline-lg text-headline-sm md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
              Sản Phẩm Bán Chạy Nhất
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={
                      isActive
                        ? 'px-5 py-2 rounded-full bg-secondary-container text-on-surface font-label-interactive text-label-interactive border border-primary/30 transition-all'
                        : 'px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-interactive text-label-interactive border border-outline-variant hover:border-primary hover:text-primary transition-all'
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {visibleCards.map((card) => {
              const wished = wishlistIds.includes(card.productId);
              return (
                <div
                  key={card.productId}
                  className="group flex flex-col bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-3 zen-shadow zen-card-hover"
                >
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-surface-container">
                    <Link href={`/product?id=${card.productId}`} className="block w-full h-full">
                      <img
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        src={card.image}
                      />
                    </Link>
                    {card.badge && (
                      <div className="absolute top-3 left-3 bg-surface-bright/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-outline-variant/40">
                        <span className="font-label-caps text-label-caps text-primary uppercase">
                          {card.badge}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(card.productId)}
                      className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-surface-bright/90 backdrop-blur-md flex items-center justify-center transition-colors ${
                        wished ? 'text-primary' : 'text-on-surface hover:text-error'
                      }`}
                      title="Thêm vào yêu thích"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${wished ? 'fill-icon' : ''}`}
                      >
                        favorite
                      </span>
                    </button>
                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        type="button"
                        onClick={() => addToCart(card.productId, 'Freesize', 1)}
                        className="w-full py-2.5 bg-primary text-white font-label-interactive text-label-interactive rounded-xl shadow-md hover:bg-tertiary transition-colors flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                        Thêm nhanh vào giỏ
                      </button>
                    </div>
                  </div>
                  <div className="pt-4 pb-2 px-1 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        {card.swatches.map((hex, i) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className={`w-3.5 h-3.5 rounded-full border border-outline-variant shadow-sm ${
                              i === 0 ? 'ring-1 ring-primary/40' : ''
                            }`}
                          />
                        ))}
                      </div>
                      <h3 className="font-body-md text-body-md text-on-surface font-medium line-clamp-1 hover:text-primary transition-colors">
                        <Link href={`/product?id=${card.productId}`}>{card.title}</Link>
                      </h3>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between border-t border-outline-variant/30 pt-2">
                      <span className="font-body-md text-body-md font-semibold text-primary">
                        {formatVND(card.price)}
                      </span>
                      <span className="font-label-caps text-label-caps text-on-surface-variant">
                        {card.material}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              className="inline-flex items-center gap-3 font-label-interactive text-label-interactive px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-white rounded-xl transition-all duration-300"
              href="/collection"
            >
              Xem Tất Cả 120+ Mẫu Thiết Kế
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="py-20 lg:py-28 bg-surface-container-low border-y border-outline-variant/30 overflow-hidden"
        id="cau-chuyen"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden zen-shadow">
                  <img
                    alt="Thủ công nhuộm vải thảo mộc"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuApzgi2WiiJTtfgKZrJTDvF7I6f5Y0vqiSi86Pr97yiy8wcrIFcMmHddt0BYgdB-ZDnTivTVf1CgBun7UwXPWX67i7JLkS8vUA7I1da4AWCYea9PHcmyp2tmbI_B_Dh5yZcCALrMygvqU8RLFzrLr513AkqoKNBdTr8_cIGlVps_NPzZJpcaqaUHbXQbrLnkYWc4ycNe-ZGEeKWD8Vo1effTowiPIi1fB18rey4oSm5"
                  />
                </div>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden mt-8 zen-shadow">
                  <img
                    alt="Nguyên liệu lá trà và cotton hữu cơ"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuByaKcKq3aucWtfEHh1yzK6L-xI_4ASQpxdLAOurE-ScucuIVUfQvRVmJ7aXdkNj6lrfLEzziZUS6RY7mMyMiPcJHGr5A-NJT2ZBtuLKhE69KC731orao8C_0VZOZaHkLgjoMZJzKeqYdjk-OZgSgR-15ikzP_j2KnTWq-mQY7ryvw5rLjj0MCdFuWwK2L2d9QXNqmyEpB2xPpqdIePtk3W3at3SxPCUmnPtDWe-zNg"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-surface-container-lowest px-6 py-3 rounded-full border border-primary/20 shadow-md flex items-center gap-3 whitespace-nowrap">
                <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider">
                  Chứng nhận GOTS Organic Cotton
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
                TRIẾT LÝ SÁNG TẠO
              </span>
              <h2 className="font-headline-lg text-headline-sm md:font-headline-lg md:text-headline-lg text-on-surface leading-tight">
                Khi Sợi Vải Thấm Đẫm <br />
                <span className="italic text-primary font-normal">Hơi Thở Của Đất Mẹ</span>
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
                Tại <strong>Matcha Atelier</strong>, chúng tôi không tạo ra trang phục chạy theo những xu hướng thoáng qua. Mỗi thiết kế là một cuộc đối thoại giữa kỹ nghệ dệt tay truyền thống và triết lý sống chậm <em>wabi-sabi</em>: nâng niu vẻ đẹp mộc mạc và nguyên bản.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant font-light leading-relaxed">
                Sắc xanh đặc trưng của xưởng dệt được chiết xuất thủ công từ búp chè xanh Uji và các loại thảo mộc lành tính, không chứa hóa chất độc hại, thân thiện tuyệt đối với làn da nhạy cảm và hoàn toàn có thể tự phân hủy sinh học trong lòng đất.
              </p>
              <div className="border-t border-outline-variant/40 pt-4 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-primary">
                    <span className="material-symbols-outlined text-[18px]">spa</span>
                  </div>
                  <div>
                    <h4 className="font-body-md text-body-md text-on-surface font-semibold">
                      100% Nhuộm Thảo Mộc Tự Nhiên
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Không tồn dư hóa chất kim loại nặng, giữ được độ dịu mát tự nhiên của trà xanh trên từng thớ sợi.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-primary">
                    <span className="material-symbols-outlined text-[18px]">recycling</span>
                  </div>
                  <div>
                    <h4 className="font-body-md text-body-md text-on-surface font-semibold">
                      Vòng Tuần Hoàn Sinh Thái Bền Vững
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Tiết kiệm 75% lượng nước so với dệt công nghiệp thông thường, bao bì đóng gói tự phân hủy từ bã mía.
                    </p>
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <Link
                  className="font-label-interactive text-label-interactive text-primary border-b border-primary pb-1 hover:text-tertiary transition-colors inline-flex items-center gap-2"
                  href="/collection"
                >
                  Đọc toàn bộ hành trình Organic Cotton &amp; Linen
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-surface" id="lookbook">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
              CURATED LOOKBOOK
            </span>
            <h2 className="font-headline-lg text-headline-sm md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
              Gợi Ý Phối Đồ Cho Nàng Hiện Đại
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-3 font-light">
              Chạm vào các điểm đánh dấu trên hình để xem ngay công thức trang phục hoàn hảo cho ngày làm việc lẫn kỳ nghỉ dưỡng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-7 relative rounded-2xl overflow-hidden bg-surface-container zen-shadow min-h-[500px]">
              <img
                alt="Urban Botanic Lookbook"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIWu8SkoEFeUvGuGfz9r0wEjInZrFgRxgMj17Zxv6cYtQ1oW3OmM4aZS9Gqrh-mXfehPDgrbwjTVGF7dMmgfpa4qJlT-6X4lxYjwVln7n74DtCR3cDbDLxWVHuQ46GGX9GjWNoL1dKiGemWfUrtSkFg2NZ_53sZfHxIaQb6151WYHBUrXxYtD251eTK3MMAJI4srbBMITYhfYTSqQBxGDHsNwE_5USTA8_fVDfhdyR"
              />
              <div className="absolute top-[32%] left-[45%] group/pin">
                <button
                  type="button"
                  onClick={() => setActivePin(activePin === 1 ? null : 1)}
                  aria-label="Xem áo khoác linen"
                  className="w-6 h-6 rounded-full bg-surface-bright text-primary border-2 border-primary shadow-lg flex items-center justify-center animate-bounce"
                >
                  <span className="material-symbols-outlined text-[12px]">add</span>
                </button>
                <Link
                  href="/product?id=p4"
                  className={`absolute left-8 top-1/2 -translate-y-1/2 w-48 bg-surface-bright/95 backdrop-blur-md p-3 rounded-xl border border-outline-variant/60 shadow-lg ${
                    activePin === 1 ? 'block' : 'hidden group-hover/pin:block'
                  }`}
                >
                  <p className="font-label-caps text-label-caps text-primary uppercase">ÁO KHOÁC LINEN</p>
                  <p className="font-body-sm text-body-sm font-medium text-on-surface">
                    Matcha Studio Coat
                  </p>
                  <p className="font-body-sm text-body-sm font-semibold text-primary mt-1">980.000đ</p>
                </Link>
              </div>

              <div className="absolute bottom-[35%] left-[55%] group/pin">
                <button
                  type="button"
                  onClick={() => setActivePin(activePin === 2 ? null : 2)}
                  aria-label="Xem quần dáng rộng"
                  className="w-6 h-6 rounded-full bg-surface-bright text-primary border-2 border-primary shadow-lg flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[12px]">add</span>
                </button>
                <Link
                  href="/product?id=p3"
                  className={`absolute right-8 top-1/2 -translate-y-1/2 w-48 bg-surface-bright/95 backdrop-blur-md p-3 rounded-xl border border-outline-variant/60 shadow-lg ${
                    activePin === 2 ? 'block' : 'hidden group-hover/pin:block'
                  }`}
                >
                  <p className="font-label-caps text-label-caps text-primary uppercase">QUẦN DÁNG RỘNG</p>
                  <p className="font-body-sm text-body-sm font-medium text-on-surface">
                    Culottes White Mist
                  </p>
                  <p className="font-body-sm text-body-sm font-semibold text-primary mt-1">720.000đ</p>
                </Link>
              </div>

              <div className="absolute bottom-6 left-6 bg-surface-bright/90 backdrop-blur-md px-5 py-3 rounded-xl border border-outline-variant/40">
                <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
                  SET 01 • URBAN BOTANIC
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface font-serif">
                  Phong cách Thành Thị Tự Tại
                </p>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="relative flex-1 rounded-2xl overflow-hidden bg-surface-container zen-shadow min-h-[260px]">
                <img
                  alt="Weekend Calm Set"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1s5Bd4o5YpJpJY7DJIGoVYD7gVZ3S582SZxaR1P5-tGldHZVQepTJMAt3HL09kjKmzvxZzt9FXdtyN0rfMbW7Udf3LP1Bhe_YFNbzkMoyxB-Z1L31m1duwlSi4Jw57OzNL6HOKJDOjOYb31_txgiNpmzRth49BlXjp531FG3FiXlEQYisGVKJPxS-vCPxbzYdSAhFYMvFnss2BDMXtne3qttQIr5-jbq-HL7rtLWr"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="font-label-caps text-label-caps text-tertiary-fixed tracking-wider uppercase">
                    SET 02 • WEEKEND CALM
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-white">
                    Áo Lụa &amp; Cardigan Mùa Xuân
                  </h3>
                  <p className="font-body-sm text-body-sm text-white/90 mt-1">
                    Kết hợp giữa sự nữ tính mềm mại và ấm áp dịu dàng.
                  </p>
                </div>
              </div>
              <div className="relative flex-1 rounded-2xl overflow-hidden bg-surface-container zen-shadow min-h-[260px]">
                <img
                  alt="Tea Ceremony Look"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSRBk3t2iZFocjUu1UOci_JKX6Y6MoOzd8dC3g27OCZSM-PXLN_YiVjDXnAqO2KYIptyjQjlil5OVh6LaoRIUFHFCXtlLrhxhJMfqdvFBIK7Cd-WilQKlsxGQVu7mGv2SMbug1wM31yQkcS36DnMT6t81Pi18QGg8erj6N1rEi1_En15dpcWMyLmq7-xPdKlqipnI6cVY_LQ2v3eyFYg6oXFPGb2N6vm_MgGEMjwB8"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="font-label-caps text-label-caps text-tertiary-fixed tracking-wider uppercase">
                    SET 03 • TEA CEREMONY
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-white">
                    Đầm Vạt Chéo Zen Silhouette
                  </h3>
                  <p className="font-body-sm text-body-sm text-white/90 mt-1">
                    Lấy cảm hứng từ nét đoan trang của kimono truyền thống.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-surface-container-lowest border-y border-outline-variant/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-1 text-primary mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[20px] fill-icon text-primary">
                  star
                </span>
              ))}
            </div>
            <h2 className="font-headline-lg text-headline-sm md:font-headline-lg md:text-headline-lg text-on-surface">
              Được Yêu Thích Bởi Những Tâm Hồn Tinh Tế
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2 font-light">
              Hơn 98% khách hàng đánh giá 5 sao về độ thoáng mát và sự tinh tế trong từng đường kim mũi chỉ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  '"Chiếc đầm linen xanh matcha này đã trở thành trang phục yêu thích nhất trong chuyến du lịch Kyoto vừa rồi của mình. Chất vải rũ tự nhiên, mặc vào cảm giác nhẹ tênh như làn gió, chụp ảnh lên màu cực kỳ sang và nhã nhặn."',
                name: 'Khánh Linh',
                role: 'Fashion Blogger & Stylist',
                avatar:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBzy0pBx5r7x8zFEsRBYAaWlvnqrRwPqmhZgYEiMiS31DiEWKLKYkXMqckZ25EcHvvvGWPCL2KU_bfaqOwVDL1UOIeHJJovtQix9q_02wpTs61VCQT8zOJu8uioZwownMIEfuQNC1Q1uuvMmfWmvvUTPRLsU2nXtRMnXVS_Kw2ueH-owu0GSHHAwMY6UTU4AseF2tbM81DxHembGcTxTNK0PfATPEhwx5nERHmrb2ke',
              },
              {
                quote:
                  '"Điểm mình mê nhất là bảng màu xanh rêu nhạt không lẫn vào đâu được. Đồ của Matcha Atelier mang lại một sự an tĩnh kỳ lạ giữa nhịp sống bận rộn. Đường may cuộn mí giấu chỉ sắc sảo chuẩn chất couture."',
                name: 'Minh Trang',
                role: 'Kiến Trúc Sư Nội Thất',
                avatar:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuACAHgZ7ViuO9uyjdcV31mzOBmpOtqcQvJu1IGh0hY5Rx3hd6d19SllD6Z1H5b-GUqBEFsFx234f23Q3PmQz2xBrMTv2HZUZphfvrfdIPpOHtih096M264OwvWqAU3EMxT7j8TIHz7iT_UYfW_K1xb7XL5qBpVQsf2x6bksYxQa9_QCTzQlWKULS7y-_loW01_laWSEzhQMOqknMxFEqZDImeQkB5ygZtL6VDFUgV5I',
              },
              {
                quote:
                  '"Dịch vụ đóng gói đẹp như một món quà từ thiên nhiên, kèm một nhành lá khô thơm thảo mộc. Thật sự trân trọng cam kết bảo vệ môi trường và triết lý thời trang bền vững có tâm của thương hiệu."',
                name: 'Thanh Hà',
                role: 'Khách hàng thân thiết (VIP Club)',
                avatar:
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuBkPy2DSgM3HIbubAxrjuT-1nIOD7_fOvDcQmK5IIIDQ4W0jDdmQzFi1Qqzj4_O4cYZjgyywbEKLujqvfRglYcRwL2KlKkp2r7DhVBZtRfgEerT-yE78RXl7BMapYVU-aiJLk95ugj43jmlCqQ0tfuDh6Kn2Ozr0gw_uEJos0SVd56l9_7MH54vlsct6GlOb6ccoazEuMVeRXSpvYybssGzxJOkuLJX5ZdoAWiYdgbs',
              },
            ].map((review) => (
              <div
                key={review.name}
                className="bg-surface p-8 rounded-2xl border border-outline-variant/40 flex flex-col justify-between zen-shadow"
              >
                <div>
                  <div className="flex text-primary mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[18px] fill-icon">
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body-md text-body-md text-on-surface font-light italic leading-relaxed">
                    {review.quote}
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-outline-variant/30">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-surface-container shrink-0 border border-outline-variant">
                    <img alt={review.name} className="w-full h-full object-cover" src={review.avatar} />
                  </div>
                  <div>
                    <h4 className="font-body-md text-body-md font-semibold text-on-surface">
                      {review.name}
                    </h4>
                    <p className="font-label-caps text-label-caps text-on-surface-variant">
                      {review.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-12 border-t border-outline-variant/30 flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
            <span className="font-headline-sm text-headline-sm font-serif tracking-widest text-on-surface">
              ELLE VIETNAM
            </span>
            <span className="font-headline-sm text-headline-sm font-serif tracking-widest text-on-surface">
              L&apos;OFFICIEL
            </span>
            <span className="font-headline-sm text-headline-sm font-serif tracking-widest text-on-surface">
              HARPER&apos;S BAZAAR
            </span>
            <span className="font-headline-sm text-headline-sm font-serif tracking-widest text-on-surface">
              DEPREVIEW
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="relative bg-secondary-container rounded-3xl p-8 md:p-14 lg:p-16 overflow-hidden border border-outline-variant/40 zen-shadow">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="relative max-w-2xl mx-auto text-center">
              <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
                ĐẶC QUYỀN THÀNH VIÊN ATELIER
              </span>
              <h2 className="font-headline-lg text-headline-sm md:font-headline-lg md:text-headline-lg text-on-surface mt-2">
                Nhận Mã Ưu Đãi 10% Cho Đơn Hàng Đầu Tiên
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-3 font-light">
                Đăng ký nhận bản tin về các bộ sưu tập giới hạn, nhật ký nguồn gốc vải hữu cơ và những lời mời tham dự sự kiện trà đạo thân mật.
              </p>
              <form
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                onSubmit={handleNewsletterSubmit}
              >
                <input
                  className="flex-1 h-12 px-5 bg-surface-container-lowest rounded-xl border border-outline-variant/70 text-on-surface placeholder:text-outline font-body-md text-body-md focus:outline-none focus:border-primary transition-colors"
                  placeholder="Nhập địa chỉ email của bạn..."
                  required
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                />
                <button
                  className="h-12 px-8 bg-primary text-white font-label-interactive text-label-interactive rounded-xl hover:bg-tertiary transition-colors shrink-0 flex items-center justify-center gap-2"
                  type="submit"
                >
                  <span>Đăng Ký</span>
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </form>
              <p className="font-body-sm text-body-sm text-on-surface-variant/80 mt-4">
                Chúng tôi tôn trọng quyền riêng tư của bạn. Không spam, hủy đăng ký bất cứ lúc nào.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
