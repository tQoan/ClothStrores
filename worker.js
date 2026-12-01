// OTP API for the static site. Deployed as the Worker that fronts ./out.
const TTL_MS = 5 * 60 * 1000;
const enc = new TextEncoder();
const dec = new TextDecoder();

const json = (data, status = 200) => Response.json(data, { status });
const bad = (error, status = 400) => json({ error }, status);

const b64u = (buf) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

const unb64u = (str) =>
  Uint8Array.from(atob(str.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function hmac(secret, text) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}

function sameSecret(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

async function sendEmail(env, to, code) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to,
      subject: 'Ma xac nhan dang nhap Matcha Atelier',
      html: `<p>Ma xac nhan cua ban la <b style="font-size:20px;letter-spacing:4px">${code}</b></p><p>Ma het han sau 5 phut.</p>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend: ${await res.text()}`);
}

async function sendSms(env, to, code) {
  const res = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${btoa(`${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        To: to,
        From: env.TWILIO_FROM,
        Body: `Matcha Atelier: ma xac nhan cua ban la ${code}. Het han sau 5 phut.`,
      }).toString(),
    }
  );
  if (!res.ok) throw new Error(`Twilio: ${await res.text()}`);
}

async function sendOtp(request, env) {
  const body = await readJson(request);
  const channel = body?.channel;
  const to = String(body?.to || '').trim();
  const valid = channel === 'email'
    ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)
    : /^\+[1-9]\d{8,14}$/.test(to);
  if (!valid) return bad(channel === 'email' ? 'Email khong hop le' : 'So dien thoai phai dang +84xxxxxxxxx');

  // shortcut: no rate limit on sending; add a Cloudflare rate-limiting rule on /api/otp/send if real SMS cost matters
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');
  const payload = {
    channel,
    to,
    exp: Date.now() + TTL_MS,
    h: (await hmac(env.OTP_SECRET, `${to}:${code}`)).slice(0, 16),
  };

  try {
    if (channel === 'email') await sendEmail(env, to, code);
    else await sendSms(env, to, code);
  } catch (error) {
    return bad(error.message, 502);
  }

  const raw = JSON.stringify(payload);
  return json({ token: `${b64u(enc.encode(raw))}.${await hmac(env.OTP_SECRET, raw)}` });
}

async function verifyOtp(request, env) {
  const body = await readJson(request);
  const [raw, sig] = String(body?.token || '').split('.');
  const code = String(body?.code || '').trim();
  if (!raw || !sig || !/^\d{6}$/.test(code)) return bad('Ma xac nhan khong hop le');

  let payload;
  try {
    payload = JSON.parse(dec.decode(unb64u(raw)));
  } catch {
    return bad('Phien xac nhan khong hop le');
  }

  if (!sameSecret(sig, await hmac(env.OTP_SECRET, JSON.stringify(payload)))) {
    return bad('Phien xac nhan khong hop le');
  }
  if (payload.exp < Date.now()) return bad('Ma da het han, vui long gui lai');
  if (!sameSecret(payload.h, (await hmac(env.OTP_SECRET, `${payload.to}:${code}`)).slice(0, 16))) {
    return bad('Ma xac nhan khong dung');
  }
  return json({ ok: true, channel: payload.channel, to: payload.to });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/otp/send' && request.method === 'POST') return sendOtp(request, env);
    if (pathname === '/api/otp/verify' && request.method === 'POST') return verifyOtp(request, env);
    return env.ASSETS.fetch(request);
  },
};
