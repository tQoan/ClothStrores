'use client';

import { useState } from 'react';
import { useAtelier } from '@/context/AtelierContext';

const normalizePhone = (value) => {
  const digits = value.replace(/[^\d+]/g, '');
  return digits.startsWith('+') ? digits : `+84${digits.replace(/^0/, '')}`;
};

export default function LoginModal() {
  const { loginOpen, closeLogin, signIn } = useAtelier();
  const [channel, setChannel] = useState('email');
  const [to, setTo] = useState('');
  const [code, setCode] = useState('');
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!loginOpen) return null;

  const reset = () => {
    setToken('');
    setCode('');
    setError('');
  };

  const close = () => {
    reset();
    closeLogin();
  };

  const sendCode = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const target = channel === 'email' ? to.trim() : normalizePhone(to);
      const res = await fetch('/api/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel, to: target }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Không gửi được mã, vui lòng thử lại.');
        return;
      }
      setTo(target);
      setToken(data.token);
    } catch {
      setError('Không kết nối được máy chủ, vui lòng thử lại.');
    } finally {
      setBusy(false);
    }
  };

  const verifyCode = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, code: code.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Mã xác nhận không đúng.');
        return;
      }
      signIn({ channel: data.channel, to: data.to });
      reset();
    } catch {
      setError('Không kết nối được máy chủ, vui lòng thử lại.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="bg-surface-container-lowest max-w-md w-full rounded-2xl p-6 md:p-8 border border-outline-variant/60 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-primary tracking-widest">
              Thành viên Atelier
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1">
              Đăng nhập tài khoản
            </h3>
          </div>
          <button
            type="button"
            aria-label="Đóng"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface"
            onClick={close}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {token ? (
          <form className="space-y-4" onSubmit={verifyCode}>
            <p className="text-body-sm font-body-sm text-on-surface-variant">
              Đã gửi mã xác nhận tới <strong className="text-on-surface">{to}</strong>. Mã gồm 6 số,
              hết hạn sau 5 phút.
            </p>
            <div>
              <label className="block text-label-interactive text-on-surface mb-1" htmlFor="otp-code">
                Mã xác nhận
              </label>
              <input
                id="otp-code"
                required
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                className="w-full h-11 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md tracking-[0.4em] focus:border-primary focus:ring-0"
              />
            </div>
            {error ? <p className="text-body-sm text-error">{error}</p> : null}
            <button
              type="submit"
              disabled={busy || code.length !== 6}
              className="w-full py-3 bg-primary hover:bg-tertiary text-on-primary rounded-xl font-label-interactive text-label-interactive transition-colors disabled:opacity-50"
            >
              {busy ? 'Đang kiểm tra…' : 'Xác nhận'}
            </button>
            <button
              type="button"
              className="w-full text-center text-body-sm text-primary hover:underline"
              onClick={reset}
            >
              Đổi thông tin / gửi lại mã
            </button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={sendCode}>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'email', label: 'Email' },
                { value: 'sms', label: 'SMS' },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setChannel(option.value);
                    setTo('');
                    setError('');
                  }}
                  className={`py-2 rounded-xl border font-label-interactive text-label-interactive transition-colors ${
                    channel === option.value
                      ? 'bg-primary text-on-primary border-primary'
                      : 'border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div>
              <label className="block text-label-interactive text-on-surface mb-1" htmlFor="otp-to">
                {channel === 'email' ? 'Email' : 'Số điện thoại'}
              </label>
              <input
                id="otp-to"
                required
                type={channel === 'email' ? 'email' : 'tel'}
                placeholder={channel === 'email' ? 'tenban@matcha-atelier.vn' : '0912 345 678'}
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="w-full h-11 px-4 rounded-xl bg-surface-container-low border border-outline-variant text-body-md focus:border-primary focus:ring-0"
              />
            </div>
            {error ? <p className="text-body-sm text-error">{error}</p> : null}
            <button
              type="submit"
              disabled={busy || !to.trim()}
              className="w-full py-3 bg-primary hover:bg-tertiary text-on-primary rounded-xl font-label-interactive text-label-interactive transition-colors disabled:opacity-50"
            >
              {busy ? 'Đang gửi…' : 'Gửi mã xác nhận'}
            </button>
            <p className="text-body-sm font-body-sm text-outline text-center">
              Bắt buộc đăng nhập để thêm sản phẩm vào giỏ hàng.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
