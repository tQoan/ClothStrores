'use client';

import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useMemo, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CATEGORY_FILTERS, PRODUCTS, formatVND, normalizeText } from '@/data/products';
import { useAtelier } from '@/context/AtelierContext';

const SUB_CATEGORIES = [
  { label: 'Đầm maxi linen', count: 18 },
  { label: 'Áo sơ mi dệt thoi', count: 24 },
  { label: 'Quần suông ống rộng', count: 16 },
  { label: 'Váy xếp ly', count: 12 },
  { label: 'Blazer dáng rủ', count: 9 },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'Free Size'];

const COLORS = [
  { name: 'Xanh Matcha Đậm', hex: '#5c7a58', count: 45 },
  { name: 'Xanh Bạc Hà / Sage', hex: '#8a9e86', count: 32 },
  { name: 'Trắng Tinh Khôi', hex: '#ffffff', count: 28 },
  { name: 'Trắng Kem / Beige', hex: '#f4f2ea', count: 21 },
  { name: 'Xanh Olive Nhạt', hex: '#6d7d60', count: 14 },
  { name: 'Xám Khói Tự Nhiên', hex: '#b5b8b2', count: 9 },
];

const PRICE_RANGES = [
  { id: 'all', label: 'Tất cả mức giá' },
  { id: 'under-500', label: 'Dưới 500.000đ' },
  { id: '500-1000', label: '500.000đ - 1.000.000đ' },
  { id: '1000-2000', label: '1.000.000đ - 2.000.000đ' },
  { id: 'over-2000', label: 'Trên 2.000.000đ' },
];

const MATERIALS = [
  '100% Organic Linen',
  'Lụa Tơ Tằm Tự Nhiên',
  'Cotton Hữu Cơ Dệt Thủ Công',
  'Vải Sợi Đũi Sinh Thái',
];

const HERO_TABS = [
  { cat: '', label: 'Tất cả', count: 124 },
  { cat: 'dam-vay', label: 'Đầm & Váy', count: 38 },
  { cat: 'ao', label: 'Áo Sơ Mi & Top', count: 42 },
  { cat: 'quan', label: 'Quần & Chân Váy', count: 26 },
  { cat: 'blazer', label: 'Áo Khoác Blazer', count: 18 },
  { cat: 'phu-kien', label: 'Phụ Kiện', count: 12 },
];

function CollectionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlistIds } = useAtelier();

  const categoryParam = searchParams.get('cat') || '';
  const queryParam = searchParams.get('q') || '';

  const [showFilters, setShowFilters] = useState(true);
  const [gridCols, setGridCols] = useState(3);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedSubCats, setSelectedSubCats] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColor, setSelectedColor] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedMaterials, setSelectedMaterials] = useState([]);

  const toggleSubCat = (label) => {
    setSelectedSubCats((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
    );
  };

  const toggleMaterial = (mat) => {
    setSelectedMaterials((prev) =>
      prev.includes(mat) ? prev.filter((item) => item !== mat) : [...prev, mat]
    );
  };

  const clearAllFilters = () => {
    setSelectedSubCats([]);
    setSelectedSizes([]);
    setSelectedColor('');
    setPriceRange('all');
    setSelectedMaterials([]);
    if (categoryParam || queryParam) {
      router.push('/collection');
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (categoryParam) {
      const allowedIds = CATEGORY_FILTERS[categoryParam] ?? [];
      list = list.filter((item) => allowedIds.includes(item.id));
    }

    if (queryParam) {
      const q = normalizeText(queryParam);
      list = list.filter((item) =>
        normalizeText(`${item.name} ${item.material} ${item.colorName} ${item.subCategory}`).includes(q)
      );
    }

    if (selectedSubCats.length > 0) {
      list = list.filter((item) => selectedSubCats.includes(item.subCategory));
    }

    if (selectedSizes.length > 0) {
      list = list.filter((item) =>
        selectedSizes.some((s) =>
          s === 'Free Size' ? item.sizes.includes('Freesize') : item.sizes.includes(s)
        )
      );
    }

    if (selectedColor) {
      list = list.filter((item) =>
        item.swatches.some((sw) => sw.name === selectedColor)
      );
    }

    if (priceRange === 'under-500') {
      list = list.filter((item) => item.price < 500000);
    } else if (priceRange === '500-1000') {
      list = list.filter((item) => item.price >= 500000 && item.price <= 1000000);
    } else if (priceRange === '1000-2000') {
      list = list.filter((item) => item.price > 1000000 && item.price <= 2000000);
    } else if (priceRange === 'over-2000') {
      list = list.filter((item) => item.price > 2000000);
    }

    if (selectedMaterials.length > 0) {
      list = list.filter((item) => {
        const normMat = normalizeText(item.material);
        return selectedMaterials.some((m) => {
          const normSelected = normalizeText(m);
          if (normSelected.includes('linen')) return normMat.includes('linen');
          if (normSelected.includes('lua')) return normMat.includes('lua');
          if (normSelected.includes('cotton')) return normMat.includes('cotton');
          if (normSelected.includes('dui')) return normMat.includes('dui');
          return normMat === normSelected;
        });
      });
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'bestseller' || sortBy === 'favorite') {
      list.sort((a, b) => (b.sold || 0) - (a.sold || 0));
    }

    return list;
  }, [
    categoryParam,
    queryParam,
    selectedSubCats,
    selectedSizes,
    selectedColor,
    priceRange,
    selectedMaterials,
    sortBy,
  ]);

  const activeFilterCount =
    selectedSubCats.length +
    selectedSizes.length +
    (selectedColor ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    selectedMaterials.length;

  return (
    <>
      <Navbar />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-5 pb-3">
        <nav className="flex items-center space-x-2 text-body-sm font-body-sm text-outline">
          <Link className="hover:text-primary transition-colors" href="/">
            Trang chủ
          </Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <Link className="hover:text-primary transition-colors" href="/collection">
            Cửa hàng
          </Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-on-surface font-medium">Tất cả sản phẩm</span>
        </nav>
      </div>

      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-8">
        <div className="relative bg-surface-container-low rounded-xl p-8 md:p-14 border border-outline-variant/40 overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 -top-16 w-80 h-80 rounded-full bg-primary-fixed/20 blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-outline-variant/60 mb-4 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-label-caps font-label-caps text-primary tracking-widest uppercase">
                Spring / Summer 2025
              </span>
            </div>
            <h1 className="text-headline-lg font-headline-lg text-on-surface tracking-tight mb-4">
              Bộ Sưu Tập Mùa Xuân &amp; Hè 2025
            </h1>
            <p className="text-body-lg font-body-lg text-on-surface-variant max-w-xl mb-8 leading-relaxed">
              Tập trung vào tính bền vững và sự tối giản thanh khiết. Mỗi thiết kế được may đo thủ công từ 100% sợi đay hữu cơ, linen thoáng mát và bảng màu nhuộm tự nhiên lấy cảm hứng từ đồi chè matcha thanh tịnh.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {HERO_TABS.map((tab) => {
                const isActive = categoryParam === tab.cat;
                const href = tab.cat ? `/collection?cat=${tab.cat}` : '/collection';
                return (
                  <Link
                    key={tab.label}
                    href={href}
                    className={
                      isActive
                        ? 'px-4 py-2 rounded-full bg-secondary-container text-primary font-label-interactive text-label-interactive border border-primary/40 flex items-center gap-1.5 shadow-sm'
                        : 'px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:border-primary/50 font-label-interactive text-label-interactive border border-outline-variant/60 transition-colors flex items-center gap-1.5'
                    }
                  >
                    <span>{tab.label}</span>
                    <span className="text-xs opacity-75 font-normal">({tab.count})</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-3 border-y border-outline-variant/40 bg-surface">
          <div className="flex items-center gap-3">
            <span className="text-body-md font-body-md text-on-surface">
              Hiển thị <span className="font-semibold text-primary">{filteredProducts.length}</span> trong số{' '}
              {PRODUCTS.length} sản phẩm
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-outline-variant" />
            <span className="hidden sm:inline-block text-body-sm font-body-sm text-outline">
              Bộ sưu tập mùa này
            </span>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-outline-variant/70 text-on-surface hover:text-primary font-label-interactive text-label-interactive transition-colors ${
                showFilters ? 'bg-secondary-container' : 'bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-lg">tune</span>
              <span>Bộ lọc</span>
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-primary text-on-primary text-xs flex items-center justify-center font-medium">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="hidden sm:flex items-center border border-outline-variant/60 rounded-xl overflow-hidden bg-surface-container-low p-0.5">
              <button
                type="button"
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded-lg transition-colors ${
                  gridCols === 3
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-outline hover:text-on-surface'
                }`}
                title="Lưới 3 cột"
              >
                <span className="material-symbols-outlined text-lg">grid_view</span>
              </button>
              <button
                type="button"
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded-lg transition-colors ${
                  gridCols === 4
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-outline hover:text-on-surface'
                }`}
                title="Lưới 4 cột"
              >
                <span className="material-symbols-outlined text-lg">view_compact</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-body-sm font-body-sm text-outline hidden sm:inline" htmlFor="sort-select">
                Sắp xếp:
              </label>
              <div className="relative">
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-surface-container-low border border-outline-variant/70 text-on-surface text-body-sm font-body-sm rounded-xl py-2 pl-3.5 pr-8 focus:outline-none focus:border-primary transition-all cursor-pointer"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="bestseller">Bán chạy nhất</option>
                  <option value="price-asc">Giá: Thấp đến Cao</option>
                  <option value="price-desc">Giá: Cao đến Thấp</option>
                  <option value="favorite">Được yêu thích nhất</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-2.5 text-outline pointer-events-none text-base">
                  expand_more
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {showFilters && (
            <aside className="lg:col-span-3 space-y-7 lg:sticky lg:top-28 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/50 japandi-shadow">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant/40">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">filter_list</span>
                  <h2 className="text-title-editorial font-title-editorial uppercase text-on-surface">
                    Bộ Lọc Tìm Kiếm
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-label-caps font-label-caps text-outline hover:text-primary transition-colors underline underline-offset-2"
                >
                  Xóa tất cả
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                  Danh mục phụ
                </h3>
                <div className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                  {SUB_CATEGORIES.map((sub) => (
                    <label key={sub.label} className="flex items-center justify-between cursor-pointer group">
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedSubCats.includes(sub.label)}
                          onChange={() => toggleSubCat(sub.label)}
                          className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-0 focus:ring-offset-0"
                        />
                        <span className="group-hover:text-primary transition-colors">{sub.label}</span>
                      </span>
                      <span className="text-xs text-outline">({sub.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-outline-variant/40" />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                    Kích cỡ
                  </h3>
                  <span className="text-[11px] text-outline">Bảng số đo</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((size) => {
                    const active = selectedSizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleSize(size)}
                        className={
                          active
                            ? 'h-9 rounded-md border-2 border-primary bg-secondary-container text-primary font-semibold text-body-sm transition-all shadow-xs'
                            : 'h-9 rounded-md border border-outline-variant/70 text-body-sm font-body-sm bg-surface-container-lowest text-on-surface hover:border-primary transition-all'
                        }
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="h-px bg-outline-variant/40" />

              <div className="space-y-3">
                <h3 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                  Màu sắc tự nhiên
                </h3>
                <div className="space-y-2 text-body-sm font-body-sm">
                  {COLORS.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(active ? '' : color.name)}
                        className="w-full flex items-center justify-between cursor-pointer group text-left"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            style={{ backgroundColor: color.hex }}
                            className={`w-5 h-5 rounded-full border border-outline-variant/60 flex items-center justify-center ${
                              active ? 'ring-2 ring-primary ring-offset-2' : ''
                            }`}
                          >
                            {active && (
                              <span className="material-symbols-outlined text-[12px] text-primary font-bold">
                                check
                              </span>
                            )}
                          </span>
                          <span
                            className={`group-hover:text-primary transition-colors ${
                              active ? 'font-medium text-primary' : ''
                            }`}
                          >
                            {color.name}
                          </span>
                        </span>
                        <span className="text-xs text-outline">({color.count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="h-px bg-outline-variant/40" />

              <div className="space-y-3">
                <h3 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                  Khoảng giá
                </h3>
                <div className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                  {PRICE_RANGES.map((range) => (
                    <label key={range.id} className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={priceRange === range.id}
                        onChange={() => setPriceRange(range.id)}
                        className="w-4 h-4 text-primary focus:ring-0"
                      />
                      <span className={priceRange === range.id ? 'text-on-surface font-medium' : ''}>
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="h-px bg-outline-variant/40" />

              <div className="space-y-3">
                <h3 className="text-label-interactive font-label-interactive text-on-surface font-semibold">
                  Chất liệu bền vững
                </h3>
                <div className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
                  {MATERIALS.map((mat) => (
                    <label key={mat} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedMaterials.includes(mat)}
                        onChange={() => toggleMaterial(mat)}
                        className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-0"
                      />
                      <span className="group-hover:text-primary transition-colors">{mat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="w-full py-2.5 bg-surface-container-low hover:bg-secondary-container text-on-surface rounded-xl font-label-interactive text-label-interactive transition-colors"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            </aside>
          )}

          <section className={`${showFilters ? 'lg:col-span-9' : 'lg:col-span-12'} space-y-8`}>
            {(queryParam || categoryParam || activeFilterCount > 0) && (
              <div className="flex flex-wrap items-center gap-2 pb-2">
                <span className="text-body-sm font-body-sm text-outline mr-2">Đang lọc theo:</span>
                {queryParam && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-primary text-xs font-medium">
                    <span>Từ khóa: &ldquo;{queryParam}&rdquo;</span>
                    <button
                      type="button"
                      onClick={() => router.push('/collection')}
                      className="hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[13px]">close</span>
                    </button>
                  </span>
                )}
                {categoryParam && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-primary text-xs font-medium">
                    <span>Danh mục: {categoryParam}</span>
                    <button
                      type="button"
                      onClick={() => router.push('/collection')}
                      className="hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[13px]">close</span>
                    </button>
                  </span>
                )}
                {selectedColor && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-primary text-xs font-medium">
                    <span>Màu: {selectedColor}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedColor('')}
                      className="hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[13px]">close</span>
                    </button>
                  </span>
                )}
                {selectedSizes.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-primary text-xs font-medium">
                    <span>Size: {selectedSizes.join(', ')}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedSizes([])}
                      className="hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined text-[13px]">close</span>
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs text-primary hover:underline ml-2"
                >
                  Xóa tất cả
                </button>
              </div>
            )}

            <div
              className={`grid grid-cols-1 md:grid-cols-2 ${
                gridCols === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
              } gap-6`}
            >
              {filteredProducts.length === 0 ? (
                <div className="col-span-full py-16 text-center space-y-4 bg-surface-container-lowest rounded-xl border border-outline-variant/50">
                  <span className="material-symbols-outlined text-4xl text-outline">inventory_2</span>
                  <p className="text-body-md text-outline">
                    {categoryParam === 'phu-kien'
                      ? 'Danh mục phụ kiện đang được cập nhật thêm mẫu mới.'
                      : 'Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.'}
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-5 py-2.5 rounded-xl bg-primary text-on-primary text-label-interactive font-label-interactive hover:bg-tertiary transition-colors"
                  >
                    Xem toàn bộ bộ sưu tập
                  </button>
                </div>
              ) : (
                filteredProducts.map((product) => {
                  const wished = wishlistIds.includes(product.id);
                  return (
                    <article
                      key={product.id}
                      className="group bg-surface-container-lowest border border-outline-variant/60 rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/50 japandi-shadow"
                    >
                      <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
                        <Link href={`/product?id=${product.id}`} className="block w-full h-full">
                          <img
                            alt={product.name}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            src={product.image}
                          />
                        </Link>
                        {product.badge && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-label-caps font-label-caps bg-surface/85 backdrop-blur-md text-primary border border-outline-variant/40 shadow-xs">
                            {product.badge}
                          </span>
                        )}
                        <button
                          type="button"
                          aria-label="Thêm vào yêu thích"
                          onClick={() => toggleWishlist(product.id)}
                          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center transition-all shadow-xs hover:scale-110 ${
                            wished ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-base ${wished ? 'fill-icon' : ''}`}
                          >
                            favorite
                          </span>
                        </button>
                        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(product.id, product.sizes[0] || 'Freesize', 1)}
                            className="flex-1 py-2.5 bg-primary/95 hover:bg-primary text-on-primary rounded-lg text-label-interactive font-label-interactive shadow-md flex items-center justify-center gap-1.5 backdrop-blur-xs"
                          >
                            <span className="material-symbols-outlined text-base">shopping_bag</span>
                            <span>Thêm vào giỏ</span>
                          </button>
                          <Link
                            href={`/product?id=${product.id}`}
                            className="w-10 h-10 bg-surface/95 hover:bg-surface text-on-surface rounded-lg flex items-center justify-center border border-outline-variant/60 shadow-md"
                            title="Xem chi tiết"
                          >
                            <span className="material-symbols-outlined text-base">visibility</span>
                          </Link>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 mb-2">
                            {product.swatches.map((sw, idx) => (
                              <span
                                key={sw.hex + idx}
                                style={{ backgroundColor: sw.hex }}
                                className={`w-3 h-3 rounded-full border border-outline-variant ${
                                  idx === 0 ? 'ring-1 ring-primary ring-offset-1' : ''
                                }`}
                              />
                            ))}
                            {product.extraColorsCount ? (
                              <span className="text-[11px] text-outline ml-1">
                                +{product.extraColorsCount} màu
                              </span>
                            ) : null}
                          </div>
                          <h3 className="text-body-lg font-body-lg text-on-surface font-medium group-hover:text-primary transition-colors line-clamp-1">
                            <Link href={`/product?id=${product.id}`}>{product.name}</Link>
                          </h3>
                          <p className="text-label-caps font-label-caps text-outline uppercase tracking-wider mt-0.5">
                            {product.material}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-baseline justify-between">
                          <span className="text-body-lg font-body-lg font-semibold text-on-surface">
                            {formatVND(product.price)}
                          </span>
                          <span className="text-body-sm font-body-sm text-outline">
                            {product.sizeLabel}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            <div className="pt-8 flex flex-col items-center justify-center space-y-6">
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-8 py-3 bg-surface-container-lowest border border-primary text-primary hover:bg-secondary-container font-label-interactive text-label-interactive rounded-xl transition-all shadow-xs flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">refresh</span>
                <span>Hiển thị đầy đủ bộ sưu tập</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      <section className="w-full bg-surface-container-low border-t border-outline-variant/40 mt-16 py-12">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: 'local_shipping',
                title: 'Giao Hàng Toàn Quốc',
                desc: 'Miễn phí vận chuyển cho đơn hàng từ 500.000đ trở lên.',
              },
              {
                icon: 'published_with_changes',
                title: 'Đổi Hàng Dễ Dàng',
                desc: 'Hỗ trợ đổi size và mẫu miễn phí trong 14 ngày làm việc.',
              },
              {
                icon: 'eco',
                title: '100% Hữu Cơ Tự Nhiên',
                desc: 'Sợi đay, linen và bông hữu cơ được chứng nhận sinh thái OEKO-TEX.',
              },
              {
                icon: 'straighten',
                title: 'Tư Vấn Chuẩn Vóc Dáng',
                desc: 'Đội ngũ stylist luôn sẵn sàng hỗ trợ định cỡ trang phục 1:1.',
              },
            ].map((perk) => (
              <div
                key={perk.title}
                className="flex items-start gap-4 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-xs"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">{perk.icon}</span>
                </div>
                <div>
                  <h4 className="text-title-editorial font-title-editorial text-on-surface font-semibold text-sm">
                    {perk.title}
                  </h4>
                  <p className="text-body-sm font-body-sm text-outline mt-1 leading-snug">
                    {perk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function CollectionPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center text-outline">
          Đang tải bộ sưu tập...
        </div>
      }
    >
      <CollectionContent />
    </Suspense>
  );
}
