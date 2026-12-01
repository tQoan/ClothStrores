'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { formatVND, productOf } from '@/data/products';
import { useAtelier } from '@/context/AtelierContext';

function ymd(date) {
  const value = new Date(date);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(
    value.getDate()
  ).padStart(2, '0')}`;
}

export default function DashboardPage() {
  const { orders, wishlistIds, subscribers, toggleWishlist, addToCart } = useAtelier();
  const [days, setDays] = useState(7);
  const [metric, setMetric] = useState('revenue');
  const [hoveredKey, setHoveredKey] = useState(null);

  const buckets = useMemo(() => {
    const result = Array.from({ length: days }, (_, index) => {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      date.setDate(date.getDate() - (days - 1 - index));
      return {
        key: ymd(date),
        label: `${date.getDate()}/${date.getMonth() + 1}`,
        fullLabel: `${date.getDate()} tháng ${date.getMonth() + 1}`,
        revenue: 0,
        orders: 0,
      };
    });

    orders.forEach((order) => {
      const bucket = result.find((item) => item.key === ymd(order.createdAt));
      if (!bucket) return;
      bucket.revenue += order.total;
      bucket.orders += 1;
    });

    return result;
  }, [orders, days]);

  const maxChartVal = useMemo(
    () => Math.max(...buckets.map((item) => item[metric]), 1),
    [buckets, metric]
  );

  const totalRevenue = buckets.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = buckets.reduce((sum, item) => sum + item.orders, 0);
  const avgOrderValue = totalOrders ? totalRevenue / totalOrders : 0;

  const topProducts = useMemo(() => {
    const ranking = new Map();
    const activeKeys = new Set(buckets.map((b) => b.key));
    orders
      .filter((order) => activeKeys.has(ymd(order.createdAt)))
      .forEach((order) => {
        (order.items || []).forEach((item) => {
          ranking.set(item.name, (ranking.get(item.name) || 0) + item.qty);
        });
      });
    return [...ranking.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [orders, buckets]);

  const maxSold = Math.max(...topProducts.map((item) => item[1]), 1);

  const recentOrders = useMemo(
    () => [...orders].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8),
    [orders]
  );

  const handleExportCsv = () => {
    const rows = [
      ['Mã đơn', 'Ngày', 'Khách hàng', 'Phương thức', 'Tổng tiền'],
      ...orders.map((order) => [
        order.id,
        ymd(order.createdAt),
        order.customer,
        order.method || '',
        order.total,
      ]),
    ];
    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const url = URL.createObjectURL(
      new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = 'matcha-atelier-orders.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Navbar />

      <main className="max-w-7xl w-full mx-auto px-6 md:px-10 py-10 space-y-8 flex-1">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-primary font-semibold">
              Atelier insights
            </p>
            <h1 className="font-display text-3xl md:text-4xl mt-2">
              Bảng điều khiển bán hàng
            </h1>
            <p className="text-on-surface-variant mt-2 text-sm">
              Dữ liệu được lưu ngay trên trình duyệt qua IndexedDB. Các đơn hàng đầu tiên là dữ liệu demo.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              className="text-sm px-4 py-2.5 rounded-xl border border-primary text-primary hover:bg-secondary-container transition-colors"
              href="/collection"
            >
              Tiếp tục mua sắm
            </Link>
            <button
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-outline-variant hover:border-primary hover:text-primary transition-colors text-sm bg-surface-container-lowest"
              onClick={handleExportCsv}
              type="button"
            >
              <span className="material-symbols-outlined text-lg">download</span>
              Xuất đơn hàng CSV
            </button>
          </div>
        </div>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Chỉ số chính">
          <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-outline">Doanh thu</p>
            <p className="text-2xl font-semibold text-primary mt-2">{formatVND(totalRevenue)}</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-outline">Đơn hàng</p>
            <p className="text-2xl font-semibold text-primary mt-2">{totalOrders}</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-outline">Giá trị đơn TB</p>
            <p className="text-2xl font-semibold text-primary mt-2">{formatVND(avgOrderValue)}</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-outline">Email đăng ký</p>
            <p className="text-2xl font-semibold text-primary mt-2">{subscribers.length}</p>
          </div>
        </section>

        <section className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5 md:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-xl">
                {metric === 'revenue' ? 'Doanh thu theo ngày' : 'Số đơn hàng theo ngày'}
              </h2>
              <p className="text-sm text-outline mt-1">
                Dữ liệu {days} ngày gần nhất · {totalOrders} đơn hàng
              </p>
            </div>
            <div className="flex gap-2">
              <label className="sr-only" htmlFor="chart-range">
                Khoảng thời gian
              </label>
              <select
                id="chart-range"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="rounded-xl border border-outline-variant bg-surface-container-low px-3 py-2 text-sm"
              >
                <option value={7}>7 ngày</option>
                <option value={14}>14 ngày</option>
                <option value={30}>30 ngày</option>
              </select>
              <label className="sr-only" htmlFor="chart-metric">
                Chỉ số
              </label>
              <select
                id="chart-metric"
                value={metric}
                onChange={(e) => setMetric(e.target.value)}
                className="rounded-xl border border-outline-variant bg-surface-container-low px-3 py-2 text-sm"
              >
                <option value="revenue">Doanh thu</option>
                <option value="orders">Số đơn</option>
              </select>
            </div>
          </div>

          <div className="relative h-72 pl-1">
            <div
              className="pointer-events-none absolute inset-0 flex flex-col justify-between"
              aria-hidden="true"
            >
              <div className="border-t border-outline-variant/40" />
              <div className="border-t border-outline-variant/40" />
              <div className="border-t border-outline-variant/40" />
              <div className="border-t border-outline-variant/40" />
            </div>
            <div
              className="absolute inset-0 flex items-end gap-2 md:gap-4"
              role="img"
              aria-label="Biểu đồ cột doanh thu theo ngày"
            >
              {buckets.map((item) => {
                const value = item[metric];
                const height = Math.max(3, (value / maxChartVal) * 100);
                const label = metric === 'revenue' ? formatVND(value) : `${value} đơn`;
                const isHovered = hoveredKey === item.key;
                return (
                  <div
                    key={item.key}
                    tabIndex={0}
                    aria-label={`${item.fullLabel}: ${label}`}
                    onMouseEnter={() => setHoveredKey(item.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    onFocus={() => setHoveredKey(item.key)}
                    onBlur={() => setHoveredKey(null)}
                    className="flex-1 flex flex-col items-center gap-1.5 min-w-0 h-full outline-none"
                  >
                    <div className="relative w-full flex-1 flex items-end justify-center">
                      <div
                        className={`absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-inverse-surface text-white text-[11px] pointer-events-none transition-opacity z-10 ${
                          isHovered ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {label}
                      </div>
                      <div
                        style={{ height: `${height}%` }}
                        className="w-full max-w-[3rem] rounded-t-xl bg-primary-container hover:bg-primary transition-all duration-500"
                      />
                    </div>
                    <span className="text-[11px] text-outline truncate max-w-full">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-outline mt-4">
            Di chuột hoặc dùng phím Tab trên từng cột để xem giá trị chính xác.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5 md:p-7">
            <h2 className="font-display text-xl mb-5">Sản phẩm bán chạy</h2>
            <div className="space-y-4">
              {topProducts.length > 0 ? (
                topProducts.map(([name, sold]) => (
                  <div key={name} className="space-y-1">
                    <div className="flex justify-between gap-4 text-sm">
                      <span>{name}</span>
                      <strong>{sold}</strong>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-container overflow-hidden">
                      <div
                        style={{ width: `${(sold / maxSold) * 100}%` }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-outline">Chưa có dữ liệu bán hàng.</p>
              )}
            </div>
          </section>

          <section
            className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5 md:p-7"
            id="wishlist"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-xl">Danh sách yêu thích</h2>
              <span className="material-symbols-outlined text-primary fill-icon">favorite</span>
            </div>
            <div>
              {wishlistIds.length > 0 ? (
                wishlistIds.map((id) => {
                  const product = productOf(id);
                  return (
                    <div
                      key={id}
                      className="flex gap-3 items-center py-2.5 border-b border-surface-container last:border-b-0"
                    >
                      <Link href={`/product?id=${id}`} className="shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-11 h-14 object-cover rounded-lg"
                        />
                      </Link>
                      <div className="min-w-0 flex-1 text-sm">
                        <Link
                          href={`/product?id=${id}`}
                          className="font-medium hover:text-primary line-clamp-1"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-outline">{formatVND(product.price)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(id, product.sizes[0] || 'Freesize', 1)}
                          className="text-xs px-3 py-1.5 rounded-lg bg-primary text-on-primary hover:bg-tertiary transition-colors"
                        >
                          Mua
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(id)}
                          aria-label="Xóa khỏi yêu thích"
                          className="p-1 text-outline hover:text-error"
                        >
                          <span className="material-symbols-outlined text-base">close</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-outline py-4">Chưa có sản phẩm yêu thích.</p>
              )}
            </div>
          </section>
        </div>

        <section className="bg-surface-container-lowest border border-outline-variant/50 rounded-2xl p-5 md:p-7">
          <h2 className="font-display text-xl mb-5">Đơn hàng gần đây</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-outline border-b border-outline-variant/50">
                  <th className="pb-3">Mã đơn</th>
                  <th className="pb-3">Khách hàng</th>
                  <th className="pb-3">Ngày</th>
                  <th className="pb-3">Thanh toán</th>
                  <th className="pb-3 text-right">Tổng</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-outline-variant/40">
                    <td className="py-3 font-medium">{order.id}</td>
                    <td className="py-3">{order.customer}</td>
                    <td className="py-3 text-outline">
                      {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="py-3">{order.method || '—'}</td>
                    <td className="py-3 text-right font-semibold text-primary">
                      {formatVND(order.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
