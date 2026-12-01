'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { useAtelier } from '@/context/AtelierContext';

function NavbarInner() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { cartCount, wishlistIds, user, signOut, openLogin } = useAtelier();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(searchParams.get('q') || '');

  const currentCat = searchParams.get('cat');

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchValue.trim();
    router.push(trimmed ? `/collection?q=${encodeURIComponent(trimmed)}` : '/collection');
    setMobileOpen(false);
  };

  const navLinkClass = (active) =>
    active
      ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary pb-1 text-label-interactive font-label-interactive'
      : 'text-on-surface-variant dark:text-surface-dim hover:text-primary dark:hover:text-inverse-primary transition-colors duration-200 text-label-interactive font-label-interactive';

  return (
    <>
      <header className="bg-surface/95 dark:bg-inverse-surface/95 backdrop-blur-md border-b border-outline-variant/40 dark:border-outline/30 shadow-sm dark:shadow-none top-0 sticky z-50 transition-all duration-200 ease-out">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 flex items-center justify-between h-20">
          <Link
            className="text-headline-md font-headline-md tracking-wider text-on-surface dark:text-inverse-on-surface uppercase flex items-center gap-2"
            href="/"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
            <span>Matcha Atelier</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Điều hướng chính">
            <Link
              className={navLinkClass(pathname === '/collection' && !currentCat)}
              href="/collection"
            >
              Bộ sưu tập mới
            </Link>
            <Link
              className={navLinkClass(pathname === '/collection' && currentCat === 'ao')}
              href="/collection?cat=ao"
            >
              Áo
            </Link>
            <Link
              className={navLinkClass(pathname === '/collection' && currentCat === 'dam-vay')}
              href="/collection?cat=dam-vay"
            >
              Đầm &amp; Váy
            </Link>
            <Link
              className={navLinkClass(pathname === '/collection' && currentCat === 'quan')}
              href="/collection?cat=quan"
            >
              Quần
            </Link>
            <Link
              className={navLinkClass(pathname === '/collection' && currentCat === 'phu-kien')}
              href="/collection?cat=phu-kien"
            >
              Phụ kiện
            </Link>
            <Link className={navLinkClass(false)} href="/#cau-chuyen">
              Câu chuyện thương hiệu
            </Link>
          </nav>

          <div className="flex items-center gap-4 md:gap-5">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <input
                className="h-10 pl-9 pr-4 w-44 lg:w-52 bg-surface-container-low rounded-xl border border-outline-variant/60 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:w-60 transition-all duration-300"
                placeholder="Tìm kiếm sản phẩm..."
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <span className="material-symbols-outlined absolute left-2.5 text-outline text-[18px]">
                search
              </span>
            </form>

            <Link
              aria-label="Danh sách yêu thích"
              className="relative p-2 text-on-surface-variant hover:text-primary transition-colors duration-200"
              href="/dashboard#wishlist"
              title="Yêu thích"
            >
              <span className="material-symbols-outlined text-[22px]">favorite</span>
              {wishlistIds.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary-container" />
              )}
            </Link>

            <Link
              aria-label="Giỏ hàng"
              className="relative p-2 text-on-surface-variant hover:text-primary transition-colors duration-200"
              href="/cart"
              title="Giỏ hàng & Thanh toán"
            >
              <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white font-label-caps text-[10px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <span
                  className="max-w-[150px] truncate text-body-sm font-body-sm text-on-surface-variant"
                  title={user.to}
                >
                  {user.to}
                </span>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center justify-center font-label-interactive text-label-interactive px-4 py-2 border border-outline-variant/70 rounded-xl text-on-surface hover:border-primary hover:text-primary transition-colors"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openLogin}
                className="hidden sm:inline-flex items-center justify-center font-label-interactive text-label-interactive px-4 py-2 border border-outline-variant/70 rounded-xl text-on-surface hover:border-primary hover:text-primary transition-colors"
              >
                Đăng nhập
              </button>
            )}

            <button
              type="button"
              aria-label="Mở menu"
              className="lg:hidden p-2 text-on-surface"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-outline-variant/30 bg-surface-container-lowest px-6 py-5 flex flex-col gap-4 shadow-md">
            <form onSubmit={handleSearch} className="relative">
              <input
                className="w-full h-10 pl-9 pr-4 bg-surface-container-low rounded-xl border border-outline-variant/60 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary"
                placeholder="Tìm kiếm sản phẩm..."
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-outline text-[18px]">
                search
              </span>
            </form>
            <Link
              className="text-primary font-label-interactive text-label-interactive"
              href="/collection"
              onClick={() => setMobileOpen(false)}
            >
              Bộ sưu tập mới
            </Link>
            <Link
              className="text-on-surface font-label-interactive text-label-interactive"
              href="/collection?cat=ao"
              onClick={() => setMobileOpen(false)}
            >
              Áo
            </Link>
            <Link
              className="text-on-surface font-label-interactive text-label-interactive"
              href="/collection?cat=dam-vay"
              onClick={() => setMobileOpen(false)}
            >
              Đầm &amp; Váy
            </Link>
            <Link
              className="text-on-surface font-label-interactive text-label-interactive"
              href="/collection?cat=quan"
              onClick={() => setMobileOpen(false)}
            >
              Quần
            </Link>
            <Link
              className="text-on-surface font-label-interactive text-label-interactive"
              href="/collection?cat=phu-kien"
              onClick={() => setMobileOpen(false)}
            >
              Phụ kiện
            </Link>
            <Link
              className="text-on-surface font-label-interactive text-label-interactive"
              href="/#cau-chuyen"
              onClick={() => setMobileOpen(false)}
            >
              Câu chuyện thương hiệu
            </Link>
            <Link
              className="text-on-surface font-label-interactive text-label-interactive"
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
            >
              Bảng điều khiển
            </Link>
            <div className="pt-2 border-t border-outline-variant/30 flex justify-between items-center">
              <button
                type="button"
                className="text-primary font-label-interactive text-label-interactive"
                onClick={() => {
                  setMobileOpen(false);
                  if (user) signOut();
                  else openLogin();
                }}
              >
                {user ? 'Đăng xuất tài khoản' : 'Đăng nhập tài khoản'}
              </button>
            </div>
          </div>
        )}
      </header>

    </>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="bg-surface/95 border-b border-outline-variant/40 h-20 sticky top-0 z-50" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}
