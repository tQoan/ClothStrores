import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low dark:bg-inverse-surface border-t border-outline-variant/50 dark:border-outline/30 transition-all duration-200 ease-out">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-outline-variant/40">
          <div className="lg:col-span-2 space-y-5">
            <Link
              className="text-headline-lg font-headline-lg text-primary dark:text-inverse-primary tracking-wide block"
              href="/"
            >
              MATCHA ATELIER
            </Link>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant font-light max-w-sm">
              Thương hiệu thời trang hữu cơ phong cách tối giản thanh lịch. Kết tinh tình yêu thiên nhiên, màu sắc mộc mạc của lá trà và sự tinh tế trong lối sống hiện đại.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                href="#instagram"
                title="Instagram"
              >
                <span className="font-body-sm text-body-sm font-bold">IG</span>
              </a>
              <a
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                href="#pinterest"
                title="Pinterest"
              >
                <span className="font-body-sm text-body-sm font-bold">PIN</span>
              </a>
              <a
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                href="#facebook"
                title="Facebook"
              >
                <span className="font-body-sm text-body-sm font-bold">FB</span>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-label-caps text-label-caps uppercase text-primary dark:text-inverse-primary tracking-wider">
              HỖ TRỢ KHÁCH HÀNG
            </p>
            <ul className="space-y-3 font-label-interactive text-label-interactive">
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/collection"
                >
                  Bộ sưu tập Xuân / Hè
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/cart"
                >
                  Giỏ hàng &amp; Thanh toán
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/product?id=p4"
                >
                  Chi tiết sản phẩm thủ công
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/dashboard"
                >
                  Bảng điều khiển demo
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-label-caps text-label-caps uppercase text-primary dark:text-inverse-primary tracking-wider">
              CHẤT LIỆU &amp; BẢO QUẢN
            </p>
            <ul className="space-y-3 font-label-interactive text-label-interactive">
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/#cau-chuyen"
                >
                  Bảo quản chất liệu Linen &amp; Cotton
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/#cau-chuyen"
                >
                  Hành trình Organic Cotton
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/#lookbook"
                >
                  Gợi ý phối đồ Lookbook
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors"
                  href="/dashboard#wishlist"
                >
                  Danh sách yêu thích
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-label-caps text-label-caps uppercase text-primary dark:text-inverse-primary tracking-wider">
              CỬA HÀNG &amp; LIÊN HỆ
            </p>
            <ul className="space-y-3 font-label-interactive text-label-interactive">
              <li>
                <span className="text-on-surface-variant dark:text-surface-variant">
                  Liên hệ &amp; Cửa hàng
                </span>
              </li>
              <li className="text-on-surface-variant dark:text-surface-variant font-body-sm text-body-sm">
                Flagship Atelier: 18 Nam Kỳ Khởi Nghĩa, Q.1, TP. Hồ Chí Minh
              </li>
              <li className="text-on-surface-variant dark:text-surface-variant font-body-sm text-body-sm">
                Hotline: 1900 6886 (08:30 - 21:30)
              </li>
              <li className="text-on-surface-variant dark:text-surface-variant font-body-sm text-body-sm">
                Email: contact@matcha-atelier.vn
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant">
            © 2025 Matcha Atelier. Tất cả quyền được bảo lưu. Tinh hoa thời trang sinh thái &amp; bền vững.
          </p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1 font-body-sm text-body-sm text-primary">
              <span className="material-symbols-outlined text-[16px]">eco</span>
              Đóng gói 100% không rác thải nhựa
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
