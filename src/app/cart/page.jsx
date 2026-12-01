'use client';

import Link from 'next/link';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { formatVND } from '@/data/products';
import { useAtelier } from '@/context/AtelierContext';

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    wishlistIds,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    placeOrder,
    showToast,
  } = useAtelier();

  const [couponInput, setCouponInput] = useState('MATCHA10');
  const [activeCoupon, setActiveCoupon] = useState('MATCHA10');
  const [shippingCost, setShippingCost] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('qr');

  const [fullName, setFullName] = useState('Nguyễn Hoàng Mai Khanh');
  const [phone, setPhone] = useState('0918 345 678');
  const [email, setEmail] = useState('maikhanh.atelier@gmail.com');
  const [city, setCity] = useState('TP. Hồ Chí Minh');
  const [district, setDistrict] = useState('Quận 1');
  const [ward, setWard] = useState('Phường Bến Nghé');
  const [addressDetail, setAddressDetail] = useState(
    'Căn hộ 12B, Toà nhà Green Heritage, 24 Đường Lê Thánh Tôn'
  );
  const [orderNotes, setOrderNotes] = useState('');
  const [saveAddress, setSaveAddress] = useState(true);

  const [completedOrder, setCompletedOrder] = useState(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );
  const discount = activeCoupon === 'MATCHA10' ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + (cartItems.length > 0 ? shippingCost : 0);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'MATCHA10') {
      setActiveCoupon(code);
      showToast('Áp dụng mã MATCHA10 thành công');
    } else if (code.length > 0) {
      showToast('Mã ưu đãi không hợp lệ hoặc đã hết hạn.');
    }
  };

  const handleRemoveCoupon = () => {
    setActiveCoupon('');
    setCouponInput('');
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      showToast('Giỏ hàng của bạn đang trống');
      return;
    }

    const methodName =
      paymentMethod === 'qr'
        ? 'VietQR / MoMo'
        : paymentMethod === 'card'
          ? 'Thẻ tín dụng'
          : 'COD';

    const order = await placeOrder({
      customer: fullName.trim() || 'Khách tại Atelier',
      phone: phone.trim(),
      email: email.trim(),
      method: methodName,
      total,
      items: cartItems.map((row) => ({
        id: row.id,
        name: row.product.name,
        price: row.product.price,
        qty: row.qty,
        size: row.size,
      })),
    });

    setCompletedOrder(order);
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-8 pb-24">
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-outline-variant/60 gap-4">
            <div>
              <span className="text-label-caps font-label-caps uppercase text-primary tracking-widest block mb-1">
                Thủ tục đặt may &amp; mua hàng
              </span>
              <h1 className="text-headline-lg font-headline-lg text-on-surface">
                Giỏ Hàng &amp; Thanh Toán
              </h1>
            </div>
            <nav
              aria-label="Tiến trình đặt hàng"
              className="flex items-center space-x-3 text-label-interactive font-label-interactive"
            >
              <div className="flex items-center space-x-2 text-primary">
                <span className="w-6 h-6 rounded-full bg-secondary-container text-primary flex items-center justify-center text-xs font-semibold">
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </span>
                <span className="font-semibold">1. Giỏ hàng</span>
              </div>
              <span className="w-8 h-px bg-outline-variant" />
              <div className="flex items-center space-x-2 text-on-surface font-semibold">
                <span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-semibold">
                  2
                </span>
                <span className="text-on-surface">2. Giao hàng &amp; Thanh toán</span>
              </div>
              <span className="w-8 h-px bg-outline-variant" />
              <div className="flex items-center space-x-2 text-outline">
                <span className="w-6 h-6 rounded-full bg-surface-container-high text-outline flex items-center justify-center text-xs font-medium">
                  3
                </span>
                <span>3. Xác nhận</span>
              </div>
            </nav>
          </div>
        </section>

        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 xl:col-span-7 space-y-10">
            <section
              className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-6 md:p-8"
              id="cart-section"
            >
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/40 mb-6">
                <h2 className="text-headline-sm font-headline-sm text-on-surface flex items-center gap-2">
                  <span>Sản phẩm trong giỏ hàng</span>
                  <span className="text-label-caps font-label-caps bg-surface-container px-2.5 py-0.5 rounded-full text-secondary">
                    {cartCount} món
                  </span>
                </h2>
                <Link
                  className="text-label-interactive font-label-interactive text-primary hover:underline underline-offset-4 flex items-center gap-1"
                  href="/collection"
                >
                  <span>Tiếp tục chọn thêm</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>

              <div className="mb-6 p-4 rounded-xl bg-[#ebf1eb] border border-secondary-fixed flex items-start gap-3.5">
                <span className="material-symbols-outlined text-primary text-[22px] mt-0.5">eco</span>
                <div className="text-body-sm font-body-sm text-on-surface">
                  <span className="font-semibold text-primary">Ưu đãi sinh thái đặc quyền:</span> Đơn
                  hàng của bạn đủ điều kiện{' '}
                  <strong className="font-semibold">Miễn phí vận chuyển toàn quốc</strong> &amp; được
                  tặng kèm <strong className="font-semibold">Túi vải Tote Matcha Atelier</strong> dệt từ
                  sợi tái chế.
                </div>
              </div>

              <div className="space-y-6 divide-y divide-outline-variant/40">
                {cartItems.length === 0 ? (
                  <div className="py-12 text-center space-y-4">
                    <span className="material-symbols-outlined text-5xl text-outline">
                      shopping_bag
                    </span>
                    <p className="text-body-lg text-outline">Giỏ hàng của bạn đang trống.</p>
                    <Link
                      href="/collection"
                      className="inline-block px-6 py-2.5 bg-primary text-white rounded-xl font-label-interactive text-label-interactive"
                    >
                      Khám phá bộ sưu tập
                    </Link>
                  </div>
                ) : (
                  cartItems.map((row) => {
                    const wished = wishlistIds.includes(row.id);
                    return (
                      <div key={row.key} className="pt-6 first:pt-0 flex flex-col sm:flex-row gap-5">
                        <div className="w-24 h-32 flex-shrink-0 bg-surface-container-low rounded-lg overflow-hidden border border-outline-variant/50 relative">
                          <Link href={`/product?id=${row.id}`}>
                            <img
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              alt={row.product.name}
                              src={row.product.image}
                            />
                          </Link>
                        </div>
                        <div className="flex-grow flex flex-col justify-between">
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <h3 className="text-title-editorial font-title-editorial text-on-surface text-base hover:text-primary transition-colors">
                                <Link href={`/product?id=${row.id}`}>{row.product.name}</Link>
                              </h3>
                              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-body-sm font-body-sm text-outline">
                                <span>
                                  Kích cỡ:{' '}
                                  <strong className="text-on-surface font-medium">{row.size}</strong>
                                </span>
                                <span>•</span>
                                <span>
                                  Chất liệu:{' '}
                                  <strong className="text-on-surface font-medium">
                                    {row.product.material}
                                  </strong>
                                </span>
                              </div>
                            </div>
                            <span className="text-body-md font-body-md font-semibold text-on-surface whitespace-nowrap">
                              {formatVND(row.product.price * row.qty)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-dashed border-outline-variant/40">
                            <div className="flex items-center border border-outline-variant rounded-lg bg-surface-container-lowest overflow-hidden">
                              <button
                                type="button"
                                aria-label="Giảm số lượng"
                                onClick={() => updateCartQty(row.key, -1)}
                                className="w-8 h-8 flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container transition-colors"
                              >
                                −
                              </button>
                              <span className="w-10 text-center text-body-sm font-body-sm font-medium text-on-surface">
                                {row.qty}
                              </span>
                              <button
                                type="button"
                                aria-label="Tăng số lượng"
                                onClick={() => updateCartQty(row.key, 1)}
                                className="w-8 h-8 flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container transition-colors"
                              >
                                +
                              </button>
                            </div>
                            <div className="flex items-center space-x-4 text-body-sm font-body-sm">
                              <button
                                type="button"
                                onClick={() => toggleWishlist(row.id)}
                                className={`flex items-center gap-1 transition-colors ${
                                  wished ? 'text-primary font-medium' : 'text-outline hover:text-primary'
                                }`}
                              >
                                <span
                                  className={`material-symbols-outlined text-[18px] ${
                                    wished ? 'fill-icon' : ''
                                  }`}
                                >
                                  favorite
                                </span>
                                <span className="hidden sm:inline">Lưu yêu thích</span>
                              </button>
                              <span className="text-outline-variant">|</span>
                              <button
                                type="button"
                                onClick={() => removeFromCart(row.key)}
                                className="flex items-center gap-1 text-outline hover:text-error transition-colors"
                              >
                                <span className="material-symbols-outlined text-[18px]">delete</span>
                                <span>Xóa</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-outline-variant/40 mb-6 gap-2">
                <div>
                  <h2 className="text-headline-sm font-headline-sm text-on-surface">
                    Thông tin giao hàng
                  </h2>
                  <p className="text-body-sm font-body-sm text-outline mt-0.5">
                    Vui lòng điền địa chỉ để nhận kiện hàng đóng gói thủ công chuẩn Atelier
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                      htmlFor="full_name"
                    >
                      Họ và tên người nhận <span className="text-error">*</span>
                    </label>
                    <input
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors"
                      id="full_name"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                      htmlFor="phone"
                    >
                      Số điện thoại <span className="text-error">*</span>
                    </label>
                    <input
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors"
                      id="phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                    htmlFor="email"
                  >
                    Email nhận hóa đơn &amp; cập nhật đơn hàng <span className="text-error">*</span>
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors"
                    id="email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                      htmlFor="city"
                    >
                      Tỉnh / Thành phố <span className="text-error">*</span>
                    </label>
                    <select
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors cursor-pointer"
                      id="city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    >
                      <option>TP. Hồ Chí Minh</option>
                      <option>Hà Nội</option>
                      <option>Đà Nẵng</option>
                      <option>Cần Thơ</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                      htmlFor="district"
                    >
                      Quận / Huyện <span className="text-error">*</span>
                    </label>
                    <select
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors cursor-pointer"
                      id="district"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      <option>Quận 1</option>
                      <option>Quận 3</option>
                      <option>TP. Thủ Đức</option>
                      <option>Quận Bình Thạnh</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                      htmlFor="ward"
                    >
                      Phường / Xã <span className="text-error">*</span>
                    </label>
                    <select
                      className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors cursor-pointer"
                      id="ward"
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                    >
                      <option>Phường Bến Nghé</option>
                      <option>Phường Đa Kao</option>
                      <option>Phường Tân Định</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                    htmlFor="address_detail"
                  >
                    Địa chỉ cụ thể (Số nhà, tên đường, tòa nhà) <span className="text-error">*</span>
                  </label>
                  <input
                    className="w-full h-12 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors"
                    id="address_detail"
                    required
                    type="text"
                    value={addressDetail}
                    onChange={(e) => setAddressDetail(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    className="block text-label-interactive font-label-interactive text-on-surface mb-1.5"
                    htmlFor="order_notes"
                  >
                    Ghi chú đơn hàng &amp; yêu cầu gói quà
                  </label>
                  <textarea
                    className="w-full p-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md font-body-md text-on-surface focus:border-primary focus:ring-0 transition-colors resize-none"
                    id="order_notes"
                    placeholder="Ví dụ: Xin đóng gói hộp quà tặng sinh thái Furoshiki bằng vải lanh, đính kèm thiệp chúc mừng..."
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <input
                    checked={saveAddress}
                    onChange={(e) => setSaveAddress(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-primary border-outline cursor-pointer"
                    id="save_address"
                    type="checkbox"
                  />
                  <label
                    className="text-body-sm font-body-sm text-outline cursor-pointer select-none"
                    htmlFor="save_address"
                  >
                    Lưu thông tin này cho lần thanh toán sau
                  </label>
                </div>
              </div>
            </section>

            <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-6 md:p-8">
              <h2 className="text-headline-sm font-headline-sm text-on-surface mb-2">
                Phương thức vận chuyển
              </h2>
              <p className="text-body-sm font-body-sm text-outline mb-6">
                Mỗi gói hàng được bọc giấy sáp tái sinh và niêm phong dấu sáp thực vật thân thiện môi trường
              </p>
              <div className="space-y-3">
                <label
                  className={`relative flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                    shippingCost === 0
                      ? 'border-primary bg-secondary-container/30'
                      : 'border-outline-variant hover:border-primary/60 bg-surface-container-lowest'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <input
                      checked={shippingCost === 0}
                      onChange={() => setShippingCost(0)}
                      className="text-primary focus:ring-primary border-primary cursor-pointer"
                      name="shipping_method"
                      type="radio"
                      value="0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-body-md font-body-md font-semibold text-on-surface">
                          Giao hàng tiêu chuẩn sinh thái
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-primary text-on-primary">
                          Phổ biến
                        </span>
                      </div>
                      <p className="text-body-sm font-body-sm text-outline mt-0.5">
                        Thời gian dự kiến: 2 - 3 ngày làm việc (Đóng gói túi vải lanh Atelier)
                      </p>
                    </div>
                  </div>
                  <span className="text-body-md font-body-md font-bold text-primary">Miễn phí</span>
                </label>

                <label
                  className={`relative flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                    shippingCost === 35000
                      ? 'border-primary bg-secondary-container/30'
                      : 'border-outline-variant hover:border-primary/60 bg-surface-container-lowest'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <input
                      checked={shippingCost === 35000}
                      onChange={() => setShippingCost(35000)}
                      className="text-primary focus:ring-primary border-outline cursor-pointer"
                      name="shipping_method"
                      type="radio"
                      value="35000"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-body-md font-body-md font-medium text-on-surface">
                          Giao hàng hỏa tốc nội thành 2H
                        </span>
                        <span className="material-symbols-outlined text-[16px] text-tertiary">bolt</span>
                      </div>
                      <p className="text-body-sm font-body-sm text-outline mt-0.5">
                        Nhận ngay trong ngày • Đóng gói hộp giấy ép tái chế cao cấp
                      </p>
                    </div>
                  </div>
                  <span className="text-body-md font-body-md font-semibold text-on-surface">
                    35.000₫
                  </span>
                </label>
              </div>
            </section>

            <section className="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-6 md:p-8">
              <h2 className="text-headline-sm font-headline-sm text-on-surface mb-2">
                Phương thức thanh toán
              </h2>
              <p className="text-body-sm font-body-sm text-outline mb-6">
                Mọi giao dịch đều được mã hóa chuẩn chứng chỉ ngân hàng an toàn 256-bit
              </p>
              <div className="space-y-4">
                <div
                  className={`border rounded-xl p-5 transition-colors ${
                    paymentMethod === 'qr' ? 'border-primary bg-[#ebf1eb]/40' : 'border-outline-variant'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3.5">
                      <input
                        checked={paymentMethod === 'qr'}
                        onChange={() => setPaymentMethod('qr')}
                        className="text-primary focus:ring-primary border-primary cursor-pointer"
                        name="payment_method"
                        type="radio"
                        value="qr"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-body-md font-body-md font-semibold text-on-surface">
                            Chuyển khoản VietQR / Ví MoMo
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-container text-on-primary">
                            Khuyên dùng
                          </span>
                        </div>
                        <span className="text-body-sm font-body-sm text-outline block">
                          Quét mã QR tiện lợi qua ứng dụng mọi ngân hàng tại Việt Nam
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[24px] text-primary">
                      qr_code_scanner
                    </span>
                  </label>
                  {paymentMethod === 'qr' && (
                    <div className="mt-4 pt-4 border-t border-secondary-fixed flex flex-col sm:flex-row items-center gap-4 bg-surface-container-lowest/80 p-4 rounded-lg">
                      <div className="w-24 h-24 bg-white p-2 border border-outline-variant rounded flex-shrink-0 flex items-center justify-center text-center">
                        <span className="material-symbols-outlined text-4xl text-primary">
                          qr_code_2
                        </span>
                      </div>
                      <div className="text-body-sm font-body-sm text-outline space-y-1">
                        <p className="font-medium text-on-surface">
                          Mã QR cá nhân hóa sẽ được tạo tự động sau khi bấm &ldquo;Hoàn tất đặt hàng&rdquo;.
                        </p>
                        <p>
                          Hệ thống tự động kích hoạt xác nhận thanh toán chỉ sau 10 giây không cần gửi ảnh biên lai.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div
                  className={`border rounded-xl p-5 transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-primary bg-[#ebf1eb]/40'
                      : 'border-outline-variant hover:border-outline'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3.5">
                      <input
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="text-primary focus:ring-primary border-outline cursor-pointer"
                        name="payment_method"
                        type="radio"
                        value="card"
                      />
                      <div>
                        <span className="text-body-md font-body-md font-medium text-on-surface block">
                          Thẻ tín dụng / Ghi nợ quốc tế
                        </span>
                        <span className="text-body-sm font-body-sm text-outline">
                          Visa, Mastercard, JCB, American Express
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5 text-outline">
                      <span className="material-symbols-outlined text-[22px]">credit_card</span>
                      <span className="material-symbols-outlined text-[22px]">lock</span>
                    </div>
                  </label>
                </div>

                <div
                  className={`border rounded-xl p-5 transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-primary bg-[#ebf1eb]/40'
                      : 'border-outline-variant hover:border-outline'
                  }`}
                >
                  <label className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3.5">
                      <input
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="text-primary focus:ring-primary border-outline cursor-pointer"
                        name="payment_method"
                        type="radio"
                        value="cod"
                      />
                      <div>
                        <span className="text-body-md font-body-md font-medium text-on-surface block">
                          Thanh toán khi nhận hàng (COD)
                        </span>
                        <span className="text-body-sm font-body-sm text-outline">
                          Kiểm tra vải và đường may trước khi thanh toán tiền mặt
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-outline text-[22px]">
                      local_shipping
                    </span>
                  </label>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="text-headline-sm font-headline-sm text-on-surface pb-4 border-b border-outline-variant/50">
                Tóm tắt đơn hàng ({cartCount} sản phẩm)
              </h2>

              <div className="py-5 border-b border-outline-variant/40">
                <label
                  className="block text-label-interactive font-label-interactive text-on-surface mb-2"
                  htmlFor="coupon_code"
                >
                  Mã ưu đãi / Phiếu quà tặng
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <span className="material-symbols-outlined absolute left-3 top-3 text-outline text-[20px]">
                      sell
                    </span>
                    <input
                      className="w-full h-11 pl-10 pr-3 rounded-lg bg-surface-container-low border border-outline-variant uppercase text-body-sm font-body-sm font-semibold tracking-wider text-on-surface focus:border-primary focus:ring-0"
                      id="coupon_code"
                      placeholder="NHẬP MÃ..."
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-5 h-11 bg-primary text-on-primary rounded-lg text-label-interactive font-label-interactive hover:bg-primary-container transition-colors whitespace-nowrap"
                  >
                    Áp dụng
                  </button>
                </div>

                {activeCoupon && (
                  <div className="mt-3 flex items-center justify-between p-2.5 rounded-lg bg-[#ebf1eb] text-primary text-body-sm font-body-sm">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">verified</span>
                      <span>
                        Mã <strong>{activeCoupon}</strong>: Giảm 10% khách hàng mới
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-outline hover:text-error text-xs font-semibold uppercase cursor-pointer"
                    >
                      Gỡ
                    </button>
                  </div>
                )}
              </div>

              <div className="py-5 space-y-3.5 text-body-md font-body-md border-b border-outline-variant/50">
                <div className="flex justify-between text-outline">
                  <span>Tạm tính ({cartCount} sản phẩm)</span>
                  <span className="text-on-surface font-medium">{formatVND(subtotal)}</span>
                </div>
                {activeCoupon && (
                  <div className="flex justify-between text-primary">
                    <span>Ưu đãi thành viên ({activeCoupon})</span>
                    <span className="font-semibold">-{formatVND(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-outline">
                  <div className="flex items-center gap-1">
                    <span>Phí vận chuyển toàn quốc</span>
                    <span
                      className="material-symbols-outlined text-[16px] text-primary"
                      title="Đơn hàng trên 1.000.000₫ miễn phí giao hàng"
                    >
                      help_outline
                    </span>
                  </div>
                  <span className="text-primary font-medium">
                    {shippingCost === 0 ? 'Miễn phí (0₫)' : formatVND(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-outline">
                  <span>Hộp quà đóng gói sinh thái</span>
                  <span className="text-primary font-medium">Miễn phí (Tặng kèm)</span>
                </div>
              </div>

              <div className="pt-5 pb-6">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-title-editorial font-title-editorial text-on-surface font-semibold text-lg">
                    Tổng thanh toán:
                  </span>
                  <span className="text-headline-md font-headline-md text-primary font-bold">
                    {formatVND(total)}
                  </span>
                </div>
                <p className="text-right text-[12px] text-outline font-body-sm">
                  Đã bao gồm thuế GTGT (VAT) và phí bảo hiểm hàng hóa
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-primary text-on-primary rounded-xl font-label-interactive text-label-interactive font-semibold hover:bg-primary-container hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Hoàn tất đặt hàng &amp; Thanh toán</span>
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
              <p className="text-center text-xs text-outline font-body-sm mt-3.5">
                Bằng việc nhấn đặt hàng, bạn đồng ý với{' '}
                <Link className="underline hover:text-primary" href="/collection">
                  Điều khoản dịch vụ
                </Link>{' '}
                của Matcha Atelier.
              </p>
            </div>

            <div className="bg-surface-container-low border border-outline-variant/40 rounded-xl p-5 space-y-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                  verified_user
                </span>
                <div>
                  <h4 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                    Bảo mật thanh toán SSL 256-bit
                  </h4>
                  <p className="text-body-sm font-body-sm text-outline">
                    Thông tin thẻ và tài khoản ngân hàng được mã hóa tuyệt đối.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                  published_with_changes
                </span>
                <div>
                  <h4 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                    Đổi trả miễn phí 14 ngày
                  </h4>
                  <p className="text-body-sm font-body-sm text-outline">
                    Đổi kích cỡ hoặc kiểu dáng tận nhà hoàn toàn miễn cước.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
                  nest_eco_leaf
                </span>
                <div>
                  <h4 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                    100% Bao bì tự hủy sinh học
                  </h4>
                  <p className="text-body-sm font-body-sm text-outline">
                    Cam kết không rác thải nhựa trong toàn bộ chuỗi đóng gói.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-outline-variant/40 flex items-center justify-between text-body-sm font-body-sm">
                <span className="text-outline">Stylist hỗ trợ riêng:</span>
                <a
                  className="font-semibold text-primary hover:underline flex items-center gap-1"
                  href="tel:19006886"
                >
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  1900 6886
                </a>
              </div>
            </div>
          </aside>
        </form>
      </main>

      {completedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl p-6 md:p-8 border border-outline-variant/60 shadow-2xl text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-secondary-container text-primary mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl font-bold">check_circle</span>
            </div>
            <div>
              <span className="text-label-caps font-label-caps uppercase text-primary tracking-widest">
                ĐẶT HÀNG THÀNH CÔNG
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface mt-1">
                Cảm ơn quý khách!
              </h3>
              <p className="text-body-sm font-body-sm text-outline mt-2 leading-relaxed">
                Đơn hàng{' '}
                <strong className="text-primary font-semibold">#{completedOrder.id}</strong> của bạn
                đã được tiếp nhận. Chúng tôi sẽ chuẩn bị gói hàng thủ công theo tiêu chuẩn Atelier và
                gửi thông báo qua email.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/50 text-left text-body-sm space-y-1.5">
              <div className="flex justify-between">
                <span className="text-outline">Người nhận:</span>
                <span className="font-medium text-on-surface">{completedOrder.customer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-outline">Số tiền thanh toán:</span>
                <span className="font-semibold text-primary">
                  {formatVND(completedOrder.total)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-outline">Phương thức:</span>
                <span className="font-medium text-on-surface">{completedOrder.method}</span>
              </div>
            </div>
            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                className="w-full py-3 bg-primary text-on-primary rounded-xl font-label-interactive text-label-interactive font-medium hover:bg-primary-container transition-colors text-center"
                href="/dashboard"
              >
                Xem đơn hàng trong Bảng điều khiển
              </Link>
              <Link
                className="w-full py-3 border border-outline-variant text-on-surface rounded-xl font-label-interactive text-label-interactive hover:bg-surface-container transition-colors text-center"
                href="/collection"
              >
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
