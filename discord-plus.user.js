// ==UserScript==
// @name               Discord Plus+ V1 — Bulk Delete, Msg Logger, Ghost Ping & Export
// @name:vi            Discord Plus+ V1 — Xóa tin nhắn hàng loạt, theo dõi xóa, ghost ping & xuất file
// @name:zh-CN         Discord Plus+ V1 — 批量删消息、消息记录、Ghost Ping 检测与导出
// @name:zh-TW         Discord Plus+ V1 — 批量刪訊息、訊息記錄、Ghost Ping 偵測與匯出
// @name:ru            Discord Plus+ V1 — Массовое удаление, логгер сообщений, Ghost Ping и экспорт
// @name:ja            Discord Plus+ V1 — 一括削除・メッセージログ・Ghost Ping 検出・エクスポート
// @name:ko            Discord Plus+ V1 — 대량 삭제, 메시지 로거, Ghost Ping 감지 및 내보내기
// @name:es            Discord Plus+ V1 — Borrado masivo, registro de mensajes, Ghost Ping y exportación
// @name:pt-BR         Discord Plus+ V1 — Exclusão em massa, logger de mensagens, Ghost Ping e exportação
// @name:fr            Discord Plus+ V1 — Suppression en masse, journal, Ghost Ping et export
// @name:de            Discord Plus+ V1 — Massenlöschung, Nachrichten-Logger, Ghost Ping & Export
// @name:tr            Discord Plus+ V1 — Toplu Silme, Mesaj Kaydedici, Ghost Ping ve Dışa Aktarma
// @name:id            Discord Plus+ V1 — Hapus Massal, Logger Pesan, Ghost Ping & Ekspor
// @name:pl            Discord Plus+ V1 — Masowe usuwanie, logger wiadomości, Ghost Ping i eksport
// @name:th            Discord Plus+ V1 — ลบข้อความจำนวนมาก, บันทึกข้อความ, Ghost Ping และส่งออก
// @name:ar            Discord Plus+ V1 — الحذف الجماعي, تسجيل الرسائل, Ghost Ping والتصدير

// @description        🗑 Bulk delete YOUR messages in any channel or DM using Discord API v10 (smart rate-limit, retry, date/content filters). 👁 Log deleted messages in real-time. 👻 Auto-detect ghost pings with toast alerts. 📦 Export channel history to HTML/JSON/TXT. 🔑 Automatic token capture + account info. Local data-package import/export. All-in-one Discord web toolkit — no data leaves your browser.
// @description:vi     🗑 Xóa hàng loạt TIN NHẮN CỦA BẠN trong bất kỳ kênh hoặc DM nào bằng Discord API v10 (giới hạn tốc độ thông minh, thử lại, bộ lọc ngày/nội dung). 👁 Ghi lại tin nhắn bị xóa theo thời gian thực. 👻 Tự động phát hiện ghost ping với thông báo. 📦 Xuất lịch sử kênh sang HTML/JSON/TXT. 🔑 Phát hiện token một cú nhấp + thông tin tài khoản. Bộ công cụ Discord web all-in-one — không có dữ liệu rời khỏi trình duyệt của bạn.
// @description:zh-CN  🗑 使用 Discord API v10 批量删除任意频道或私聊中的消息（智能限速、重试、日期/内容过滤）。👁 实时记录被删消息。👻 自动检测 Ghost Ping 并弹出提示。📦 将频道历史导出为 HTML/JSON/TXT。🔑 一键获取 Token + 账户信息。全能 Discord 工具包——数据不离开您的浏览器。
// @description:ru     🗑 Массовое удаление ВАШИХ сообщений в любом канале или ЛС через Discord API v10 (умный rate-limit, повторные попытки, фильтры по дате и содержимому). 👁 Логирование удалённых сообщений в реальном времени. 👻 Автодетект ghost ping с уведомлениями. 📦 Экспорт истории канала в HTML/JSON/TXT. 🔑 Автоопределение токена + информация об аккаунте.
// @description:ja     🗑 Discord API v10でチャンネルまたはDM内のメッセージを一括削除（スマートなレートリミット・リトライ・日付/内容フィルタ）。👁 削除されたメッセージをリアルタイムで記録。👻 Ghost Pingを自動検出しトースト通知。📦 チャンネル履歴をHTML/JSON/TXTへエクスポート。🔑 ワンクリックでトークン取得＆アカウント情報表示。
// @description:ko     🗑 Discord API v10으로 채널/DM에서 메시지 대량 삭제(스마트 rate-limit, 재시도, 날짜/내용 필터). 👁 삭제된 메시지 실시간 기록. 👻 Ghost Ping 자동 감지 + 토스트 알림. 📦 채널 기록을 HTML/JSON/TXT로 내보내기. 🔑 원클릭 토큰 감지 + 계정 정보.
// @description:zh-TW  🗑 使用 Discord API v10 批量刪除任意頻道或私聊中的訊息（智慧限速、重試、日期/內容過濾）。👁 即時記錄被刪訊息。👻 自動偵測 Ghost Ping 並彈出提示。📦 將頻道歷史匯出為 HTML/JSON/TXT。🔑 一鍵獲取 Token + 帳戶資訊。全能 Discord 工具包——資料不離開您的瀏覽器。
// @description:es     🗑 Elimina en masa TUS mensajes en cualquier canal o DM con Discord API v10 (límite de velocidad inteligente, reintentos, filtros de fecha/contenido). 👁 Registra mensajes eliminados en tiempo real. 👻 Detecta automáticamente ghost pings con alertas. 📦 Exporta el historial del canal a HTML/JSON/TXT. 🔑 Detector de token con un clic + info de cuenta. Cero datos salen de tu navegador.
// @description:pt-BR  🗑 Exclua em massa SUAS mensagens em qualquer canal ou DM via Discord API v10 (rate-limit inteligente, tentativas, filtros de data/conteúdo). 👁 Registre mensagens deletadas em tempo real. 👻 Detecte automaticamente ghost pings com alertas. 📦 Exporte o histórico do canal para HTML/JSON/TXT. 🔑 Detector de token com um clique + info da conta. Nenhum dado sai do seu navegador.
// @description:fr     🗑 Supprimez en masse VOS messages dans n'importe quel salon ou DM via Discord API v10 (rate-limit intelligent, nouvelles tentatives, filtres date/contenu). 👁 Enregistrez les messages supprimés en temps réel. 👻 Détectez automatiquement les ghost pings. 📦 Exportez l'historique du salon en HTML/JSON/TXT. 🔑 Détection de token en un clic + infos du compte. Aucune donnée ne quitte votre navigateur.
// @description:de     🗑 Massenlöschung DEINER Nachrichten in jedem Kanal oder DM via Discord API v10 (intelligentes Rate-Limit, Wiederholungen, Datum-/Inhaltsfilter). 👁 Gelöschte Nachrichten in Echtzeit protokollieren. 👻 Ghost Pings automatisch erkennen mit Benachrichtigung. 📦 Kanalverlauf als HTML/JSON/TXT exportieren. 🔑 Ein-Klick-Token-Erkennung + Kontoinformationen. Keine Daten verlassen Ihren Browser.
// @description:tr     🗑 Discord API v10 ile herhangi bir kanal veya DM'deki MESAJLARINIZI toplu silin (akıllı rate-limit, yeniden deneme, tarih/içerik filtreleri). 👁 Silinen mesajları gerçek zamanlı kaydedin. 👻 Ghost ping'leri otomatik tespit edin. 📦 Kanal geçmişini HTML/JSON/TXT olarak dışa aktarın. 🔑 Tek tıkla token tespiti + hesap bilgisi. Hiçbir veri tarayıcınızdan çıkmaz.
// @description:id     🗑 Hapus massal PESAN ANDA di channel atau DM mana pun menggunakan Discord API v10 (rate-limit cerdas, percobaan ulang, filter tanggal/konten). 👁 Catat pesan yang dihapus secara real-time. 👻 Deteksi ghost ping otomatis dengan notifikasi. 📦 Ekspor riwayat channel ke HTML/JSON/TXT. 🔑 Deteksi token satu klik + info akun. Tidak ada data yang keluar dari browser Anda.
// @description:pl     🗑 Masowe usuwanie TWOICH wiadomości na dowolnym kanale lub DM przez Discord API v10 (inteligentny rate-limit, ponowne próby, filtry daty/treści). 👁 Rejestruj usunięte wiadomości w czasie rzeczywistym. 👻 Automatyczne wykrywanie ghost pingów z powiadomieniami. 📦 Eksportuj historię kanału do HTML/JSON/TXT. 🔑 Wykrywanie tokena jednym kliknięciem + informacje o koncie.
// @description:th     🗑 ลบข้อความของคุณจำนวนมากในช่องหรือ DM ใดก็ได้โดยใช้ Discord API v10 (จำกัดอัตราอัจฉริยะ ลองใหม่ ตัวกรองวันที่/เนื้อหา) 👁 บันทึกข้อความที่ถูกลบแบบเรียลไทม์ 👻 ตรวจจับ ghost ping อัตโนมัติพร้อมแจ้งเตือน 📦 ส่งออกประวัติช่องเป็น HTML/JSON/TXT 🔑 ตรวจจับ token คลิกเดียว + ข้อมูลบัญชี ไม่มีข้อมูลออกจากเบราว์เซอร์ของคุณ
// @description:ar     🗑 احذف رسائلك بشكل جماعي في أي قناة أو DM باستخدام Discord API v10 (حد معدل ذكي، إعادة المحاولة، فلاتر التاريخ/المحتوى). 👁 سجّل الرسائل المحذوفة في الوقت الفعلي. 👻 اكتشف Ghost Ping تلقائيًا مع إشعارات. 📦 صدّر تاريخ القناة بصيغة HTML/JSON/TXT. 🔑 كشف التوكن بنقرة واحدة + معلومات الحساب. لا تغادر أي بيانات متصفحك.

// @namespace          https://github.com/realrandolph/Discord-Double-Plus-Good
// @version            3.2.8
// @author             Engram
// @license            MIT
// @homepageURL        https://discord.com/invite/gGXJVSyF8W
// @supportURL         https://discord.com/invite/gGXJVSyF8W

// @match              https://discord.com/*
// @match              https://discordapp.com/*
// @exclude            https://discord.com/developers/*

// @grant              none
// @run-at             document-start
// @compatible         firefox  Works without DevTools being open
// @compatible         chrome   Manifest V3 compatible
// @compatible         edge     
// @compatible         brave    
// ==/UserScript==

'use strict';

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const VERSION        = '3.2.8';
const API            = 'https://discord.com/api/v10';
const DISCORD_EPOCH  = 1420070400000n;
const COMMUNITY      = 'https://discord.com/invite/gGXJVSyF8W';
const MAX_RETRIES    = 5;
const PANEL_ID       = 'dp2_panel';
const TOGGLE_ID      = 'dp2_toggle';
const DATA_PACKAGE_URL = 'https://support.discord.com/hc/en-us/articles/360004027692-Requesting-a-Copy-of-your-Data';
const DELETE_STOP_KINDS = new Set(['auth', 'permission', 'security', 'rate_limit', 'network', 'server']);

// ─── STATE ───────────────────────────────────────────────────────────────────
const S = {
  token:       null,
  account:     null,
  activeTab:   'delete',
  delRunning:  false,
  delStopped:  false,
  delCount:    0,
  failCount:   0,
  scanCount:   0,
  deletedLog:  [],
  ghostPings:  [],
  observers:   [],
};

let C = null;

// ─── UTILS ───────────────────────────────────────────────────────────────────
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function increasePacingDelay(currentMs, stepMs = 250, maxMs = 5000) {
  const current = Math.max(0, Number(currentMs) || 0);
  const step = Math.max(0, Number(stepMs) || 0);
  const max = Math.max(0, Number(maxMs) || 0);
  return Math.min(max, current + step);
}

function applyJitter(baseMs, jitterMs = 0, random = Math.random) {
  const base = Math.max(0, Number(baseMs) || 0);
  const jitter = Math.max(0, Number(jitterMs) || 0);
  if (jitter <= 0) return base;
  const r = Number(random());
  const safeR = Number.isFinite(r) ? Math.max(0, Math.min(1, r)) : 0;
  return base + Math.floor(safeR * jitter);
}

function snowflakeFromDate(d) {
  return ((BigInt(d.getTime()) - DISCORD_EPOCH) << 22n).toString();
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtTime(d) {
  const date = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(date.getTime())) return String(d ?? '');
  return date.toLocaleTimeString('en-GB', { hour12: false });
}

function fmtDate(d) {
  const date = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(date.getTime())) return String(d ?? '');
  return date.toLocaleDateString('en-GB') + ' ' + fmtTime(date);
}

function addStyle(css) {
  if (typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.textContent = css;
  const parent = document.head || document.documentElement;
  if (parent) parent.appendChild(style);
  else document.addEventListener('DOMContentLoaded', () => addStyle(css), { once: true });
}

function downloadText(filename, text, mimeType) {
  if (typeof document === 'undefined') return;
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ─── TOKEN / SESSION CAPTURE ─────────────────────────────────────────────────
function parseTokenValue(raw) {
  if (typeof raw !== 'string') return null;
  let value = raw.trim();
  if (!value) return null;
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed === 'string') value = parsed.trim();
    } catch (_) {
      value = value.slice(1, -1).trim();
    }
  }
  value = value.replace(/^Bearer\s+/i, '').trim();
  if (!value || /^Bot\s+/i.test(value)) return null;
  return value;
}

function extractTokenFromStorage(storage) {
  try {
    return parseTokenValue(storage?.getItem?.('token'));
  } catch (_) {
    return null;
  }
}

function extractAuthorizationToken(headers) {
  if (!headers) return null;
  let value = null;
  try {
    if (typeof headers.get === 'function') {
      value = headers.get('authorization') ?? headers.get('Authorization');
    } else if (Array.isArray(headers)) {
      for (const pair of headers) {
        if (Array.isArray(pair) && String(pair[0]).toLowerCase() === 'authorization') value = pair[1];
      }
    } else if (typeof headers === 'object') {
      for (const key of Object.keys(headers)) {
        if (key.toLowerCase() === 'authorization') value = headers[key];
      }
    }
  } catch (_) {
    return null;
  }
  return typeof value === 'string' ? parseTokenValue(value) : null;
}

function extractTokenFromGatewayPayload(payload) {
  try {
    const data = typeof payload === 'string' ? JSON.parse(payload) : payload;
    if (data && Number(data.op) === 2 && typeof data.d?.token === 'string') {
      return parseTokenValue(data.d.token);
    }
  } catch (_) {}
  return null;
}

function extractLocationContext(location) {
  const pathname = typeof location?.pathname === 'string' ? location.pathname : '';
  const guildMatch = pathname.match(/^\/channels\/(\d+)\/(\d+)(?:\/|$)/);
  if (guildMatch) return { guildId: guildMatch[1], channelId: guildMatch[2], isDM: false };
  const dmMatch = pathname.match(/^\/channels\/@me\/(\d+)(?:\/|$)/);
  if (dmMatch) return { guildId: null, channelId: dmMatch[1], isDM: true };
  return { guildId: null, channelId: null, isDM: false };
}

function getChannelId() {
  const match = location.pathname.match(/channels\/(?:@me|\d+)\/(\d+)/);
  return match?.[1] || null;
}

function getGuildId() {
  const match = location.pathname.match(/channels\/(\d+)\//);
  return match?.[1] || null;
}

function getWebpackRequire(win) {
  try {
    const chunks = win?.webpackChunkdiscord_app;
    if (!chunks || typeof chunks.push !== 'function') return null;
    let req = null;
    const marker = `__ddpg_${Math.random().toString(36).slice(2)}`;
    const beforeLength = chunks.length;
    const maybeReq = chunks.push([[marker], {}, r => { req = r; }]);
    try {
      if (chunks.length > beforeLength) chunks.pop();
    } catch (_) {}
    if (typeof req === 'function') return req;
    if (typeof maybeReq === 'function') return maybeReq;
    return null;
  } catch (_) {
    return null;
  }
}

function scanWebpack(win, { needToken = true, needAccount = true } = {}) {
  const result = { token: null, account: null };
  if (!needToken && !needAccount) return result;
  const req = getWebpackRequire(win);
  if (!req) return result;
  const factories = req.m && typeof req.m === 'object' ? req.m : null;
  if (!factories) return result;
  const ids = Object.keys(factories);
  const safeCall = fn => {
    try {
      const value = fn();
      return typeof value === 'string' ? parseTokenValue(value) : value;
    } catch (_) {
      return null;
    }
  };

  for (const id of ids) {
    if ((!needToken || result.token) && (!needAccount || result.account)) break;
    let source = '';
    try { source = String(factories[id]); } catch (_) {}
    if (needToken && !result.token && source.includes('getToken')) {
      try {
        const mod = req(id);
        for (const candidate of [mod, mod?.default]) {
          if (candidate && typeof candidate.getToken === 'function') {
            const token = safeCall(() => candidate.getToken());
            if (token) {
              result.token = token;
              break;
            }
          }
        }
      } catch (_) {}
    }
    if (needAccount && !result.account && source.includes('getCurrentUser')) {
      try {
        const mod = req(id);
        for (const candidate of [mod, mod?.default]) {
          if (candidate && typeof candidate.getCurrentUser === 'function') {
            const user = safeCall(() => candidate.getCurrentUser());
            if (user && typeof user === 'object' && user.id && (user.username || user.globalName || user.global_name)) {
              result.account = {
                id: String(user.id),
                username: String(user.username || user.globalName || user.global_name),
              };
              break;
            }
          }
        }
      } catch (_) {}
    }
  }
  return result;
}

function createSessionStore() {
  const listeners = new Set();
  let suppressed = false;
  const state = {
    token: null,
    tokenSource: null,
    capturedAt: null,
    account: null,
    context: { guildId: null, channelId: null, isDM: false },
  };
  const emit = () => {
    for (const listener of listeners) {
      try { listener(snapshot()); } catch (_) {}
    }
  };
  const snapshot = () => ({
    ...state,
    context: { ...state.context },
    account: state.account ? { ...state.account } : null,
  });
  return {
    get token() { return state.token; },
    get account() { return state.account; },
    get context() { return { ...state.context }; },
    get captureSuppressed() { return suppressed; },
    snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    resumeCapture() { suppressed = false; },
    setToken(raw, source = 'unknown') {
      if (suppressed) return false;
      const token = parseTokenValue(raw);
      if (!token) return false;
      if (state.token !== token) {
        state.token = token;
        state.tokenSource = source;
        state.capturedAt = Date.now();
        state.account = null;
        emit();
      }
      return true;
    },
    setAccount(user) {
      if (suppressed) return false;
      if (!user || !user.id) return false;
      const next = { id: String(user.id), username: String(user.username || user.id) };
      if (!state.account || state.account.id !== next.id || state.account.username !== next.username) {
        state.account = next;
        emit();
      }
      return true;
    },
    setContext(context) {
      const next = {
        guildId: context?.guildId ?? null,
        channelId: context?.channelId ?? null,
        isDM: Boolean(context?.isDM),
      };
      if (state.context.guildId !== next.guildId || state.context.channelId !== next.channelId || state.context.isDM !== next.isDM) {
        state.context = next;
        emit();
      }
    },
    clearToken() {
      suppressed = true;
      if (state.token || state.account) {
        state.token = null;
        state.tokenSource = null;
        state.capturedAt = null;
        state.account = null;
        emit();
      }
    },
  };
}

function installCaptureHooks(win, store) {
  if (!win || !store) return;
  const originalFetch = win.fetch;
  if (typeof originalFetch === 'function' && !originalFetch.__ddpgWrapped) {
    const wrappedFetch = function(input, init) {
      try {
        const requestHeaders = input && typeof input === 'object' ? input.headers : null;
        const token = extractAuthorizationToken(init?.headers) || extractAuthorizationToken(requestHeaders);
        if (token) store.setToken(token, 'fetch');
      } catch (_) {}
      return originalFetch.apply(this, arguments);
    };
    wrappedFetch.__ddpgWrapped = true;
    win.fetch = wrappedFetch;
  }

  const xhrProto = win.XMLHttpRequest?.prototype;
  if (xhrProto && typeof xhrProto.setRequestHeader === 'function' && !xhrProto.__ddpgXhrPatched) {
    const originalSetRequestHeader = xhrProto.setRequestHeader;
    xhrProto.setRequestHeader = function(name, value) {
      try {
        if (String(name).toLowerCase() === 'authorization') store.setToken(value, 'xhr');
      } catch (_) {}
      return originalSetRequestHeader.apply(this, arguments);
    };
    xhrProto.__ddpgXhrPatched = true;
  }

  const wsProto = win.WebSocket?.prototype;
  if (wsProto && typeof wsProto.send === 'function' && !wsProto.__ddpgWsPatched) {
    const originalSend = wsProto.send;
    wsProto.send = function(data) {
      try {
        const token = extractTokenFromGatewayPayload(data);
        if (token) store.setToken(token, 'websocket');
      } catch (_) {}
      return originalSend.apply(this, arguments);
    };
    wsProto.__ddpgWsPatched = true;
  }
}

function captureSession(win, _doc, store, { scanWebpackCache = true } = {}) {
  const context = extractLocationContext(win?.location);
  store.setContext(context);

  let storageToken = null;
  try {
    storageToken = extractTokenFromStorage(win?.localStorage);
  } catch (_) {
    storageToken = null;
  }
  if (storageToken) store.setToken(storageToken, 'localStorage');

  if (scanWebpackCache && (!store.token || !store.account)) {
    const found = scanWebpack(win, { needToken: !store.token, needAccount: !store.account });
    if (found.token) store.setToken(found.token, 'webpack');
    if (found.account) store.setAccount(found.account);
  }
  return store.snapshot();
}

function grabToken() {
  try {
    if (C) {
      C.resumeCapture();
      const storageToken = extractTokenFromStorage(window.localStorage);
      if (storageToken) C.setToken(storageToken, 'localStorage');
      if (C.token) return C.token;
      const snap = captureSession(window, document, C, { scanWebpackCache: true });
      return snap?.token || null;
    }
  } catch (_) {}
  try {
    return extractTokenFromStorage(localStorage);
  } catch (_) {
    return null;
  }
}

// ─── DISCORD API CLIENT ──────────────────────────────────────────────────────
function rateLimitBucketKey(method, path) {
  const pathOnly = String(path || '').split('?')[0];
  const major = pathOnly.match(/^\/(?:channels|guilds|webhooks\/\d+)\/(\d+)/)?.[1] || '';
  const normalized = pathOnly.replace(/\/\d+/g, '/:id');
  return `${String(method || 'GET').toUpperCase()} ${normalized} ${major}`;
}

class DiscordApi {
  constructor({
    token,
    tokenType = '',
    fetchImpl = globalThis.fetch,
    sleepImpl = sleep,
    baseUrl = API,
    max429Retries = MAX_RETRIES,
    retryBufferMs = 250,
    retryJitterMs = 250,
    onRateLimit = null,
  } = {}) {
    this.token = token;
    this.tokenType = tokenType;
    this.fetchImpl = fetchImpl;
    this.sleepImpl = sleepImpl;
    this.baseUrl = baseUrl;
    this.max429Retries = max429Retries;
    this.retryBufferMs = retryBufferMs;
    this.retryJitterMs = retryJitterMs;
    this.onRateLimit = onRateLimit;
    this.cooldowns = new Map();
  }

  async request(path, { method = 'GET', body = null } = {}) {
    if (!this.token) return { ok: false, status: 0, kind: 'auth', error: 'Missing credentials' };
    if (typeof this.fetchImpl !== 'function') return { ok: false, status: 0, kind: 'network', error: 'Fetch is unavailable' };
    const url = `${this.baseUrl}${path}`;
    const headers = { Authorization: this.tokenType ? `${this.tokenType} ${this.token}` : this.token };
    if (body != null) headers['Content-Type'] = 'application/json';
    const bucketKey = rateLimitBucketKey(method, path);

    for (let attempt = 0; attempt <= this.max429Retries; attempt++) {
      const cooldownUntil = this.cooldowns.get(bucketKey);
      if (cooldownUntil && cooldownUntil > Date.now()) {
        await this.sleepImpl(cooldownUntil - Date.now());
        this.cooldowns.delete(bucketKey);
      }

      let res;
      try {
        res = await this.fetchImpl(url, {
          method,
          headers,
          body: body == null ? undefined : JSON.stringify(body),
          credentials: 'omit',
        });
      } catch (err) {
        return { ok: false, status: 0, kind: 'network', error: err?.message || 'Network request failed' };
      }

      let data = null;
      let bodyError = null;
      try {
        if (typeof res?.text === 'function') {
          const text = await res.text();
          if (text) {
            try { data = JSON.parse(text); } catch (_) { data = text; }
          }
        } else if (typeof res?.json === 'function') {
          data = await res.json();
        }
      } catch (err) {
        data = null;
        bodyError = err;
      }

      const status = Number(res?.status ?? 0);
      const getHeader = name => {
        try {
          if (typeof res?.headers?.get === 'function') return res.headers.get(name);
          if (res?.headers && typeof res.headers === 'object') {
            const key = Object.keys(res.headers).find(k => k.toLowerCase() === name.toLowerCase());
            return key ? res.headers[key] : null;
          }
        } catch (_) {}
        return null;
      };
      const apiMessage = data && typeof data === 'object' && typeof data.message === 'string' ? data.message : null;

      if (status === 429) {
        let waitSeconds = data && typeof data === 'object' ? Number(data.retry_after) : NaN;
        if (!Number.isFinite(waitSeconds)) waitSeconds = Number(getHeader('retry-after'));
        if (!Number.isFinite(waitSeconds)) waitSeconds = Number(getHeader('x-ratelimit-reset-after'));
        if (!Number.isFinite(waitSeconds) || waitSeconds < 0) waitSeconds = 1;
        if (this.onRateLimit) {
          try { this.onRateLimit(waitSeconds, status, apiMessage); } catch (_) {}
        }
        if (attempt < this.max429Retries) {
          const retryWait = waitSeconds * 1000 + Math.max(0, this.retryBufferMs) + applyJitter(0, this.retryJitterMs);
          await this.sleepImpl(retryWait);
          continue;
        }
        return { ok: false, status, kind: 'rate_limit', error: apiMessage || 'Rate limited — stopped after retries' };
      }

      if (status >= 200 && status < 300) {
        const remaining = getHeader('x-ratelimit-remaining');
        const resetAfter = Number(getHeader('x-ratelimit-reset-after'));
        if (remaining !== null && Number(remaining) === 0 && Number.isFinite(resetAfter) && resetAfter > 0) {
          this.cooldowns.set(bucketKey, Date.now() + resetAfter * 1000 + applyJitter(0, this.retryJitterMs));
        }
        if (bodyError) return { ok: false, status, kind: 'request', error: 'Could not read response body' };
        return { ok: true, status, data };
      }

      if (data && typeof data === 'object' && (data.captcha_key || data.captcha_sitekey)) {
        return { ok: false, status, kind: 'security', error: apiMessage || 'Security challenge presented' };
      }
      if (status === 401) return { ok: false, status, kind: 'auth', error: apiMessage || 'Authentication rejected' };
      if (status === 403) return { ok: false, status, kind: 'permission', error: apiMessage || 'Permission denied' };
      return {
        ok: false,
        status,
        kind: status >= 500 ? 'server' : 'request',
        error: apiMessage || `Request failed with status ${status}`,
      };
    }
    return { ok: false, status: 0, kind: 'rate_limit', error: 'Rate limit retries exhausted' };
  }
}

function makeApi({ onRateLimit = null } = {}) {
  return new DiscordApi({
    token: S.token,
    onRateLimit: (waitSeconds, status, message) => {
      appendLog(`⏳ Rate limited — waiting ${waitSeconds.toFixed(1)}s`, 'warn');
      if (typeof onRateLimit === 'function') onRateLimit(waitSeconds, status, message);
    },
  });
}

function apiError(result) {
  const err = new Error(result?.error || `Request failed (${result?.status || 0})`);
  err.kind = result?.kind || 'request';
  err.status = result?.status || 0;
  return err;
}

async function fetchCurrentUser(api) {
  const res = await api.request('/users/@me');
  if (!res.ok) return res;
  if (!res.data || !res.data.id) {
    return { ok: false, status: res.status, kind: 'request', error: 'Unexpected account response from Discord' };
  }
  const user = {
    id: String(res.data.id),
    username: String(res.data.username || res.data.global_name || res.data.id),
  };
  if (res.data.discriminator !== undefined) user.discriminator = res.data.discriminator;
  if ('email' in res.data) user.email = res.data.email;
  if (res.data.mfa_enabled !== undefined) user.mfa_enabled = res.data.mfa_enabled;
  return { ok: true, status: res.status, user };
}

async function getMe() {
  if (!S.token) throw apiError({ kind: 'auth', error: 'No token set' });
  const res = await fetchCurrentUser(makeApi());
  if (!res.ok) throw apiError(res);
  return res.user;
}

// ─── BULK DELETE CORE ────────────────────────────────────────────────────────
function matchesMessageFilters(message, filters = {}) {
  if (!message) return false;
  if (filters.authorId && String(message.author?.id ?? '') !== String(filters.authorId)) return false;
  const content = String(message.content || '');
  if (filters.content && !content.toLowerCase().includes(String(filters.content).toLowerCase())) return false;
  const timestamp = Date.parse(message.timestamp);
  if (filters.minDate) {
    const minMs = filters.minDate instanceof Date ? filters.minDate.getTime() : Number(filters.minDate);
    if (Number.isFinite(minMs) && (!Number.isFinite(timestamp) || timestamp < minMs)) return false;
  }
  if (filters.maxDate) {
    const maxMs = filters.maxDate instanceof Date ? filters.maxDate.getTime() : Number(filters.maxDate);
    if (Number.isFinite(maxMs) && (!Number.isFinite(timestamp) || timestamp > maxMs)) return false;
  }
  if (filters.hasLink) {
    const attachments = Array.isArray(message.attachments) ? message.attachments.map(a => a.url || '').join(' ') : '';
    if (!/https?:\/\/\S+/i.test(`${content} ${attachments}`)) return false;
  }
  if (filters.hasFile && !(Array.isArray(message.attachments) && message.attachments.length > 0)) return false;
  if (filters.pinned && !message.pinned) return false;
  return true;
}

function snowflakeForDateBound(value, { addOneMs = false } = {}) {
  if (!value) return null;
  const ms = value instanceof Date ? value.getTime() : Number(value);
  if (!Number.isFinite(ms)) return null;
  return snowflakeFromDate(new Date(ms + (addOneMs ? 1 : 0)));
}

function flattenSearchMessages(data) {
  const raw = Array.isArray(data?.messages) ? data.messages : [];
  const flattened = [];
  for (const entry of raw) {
    if (Array.isArray(entry)) {
      for (const item of entry) if (item && typeof item === 'object') flattened.push(item);
    } else if (entry && typeof entry === 'object') {
      flattened.push(entry);
    }
  }
  return flattened;
}

async function requestSearchPage(api, {
  guildId,
  channelId,
  userId,
  filters = {},
  maxId = null,
  sleepImpl = sleep,
  max202Retries = 3,
  jitterMs = 0,
  onSearchWait = null,
}) {
  const params = new URLSearchParams();
  params.set('author_id', String(userId));
  params.set('limit', '25');
  if (guildId) params.set('channel_id', String(channelId));
  if (maxId) params.set('max_id', maxId);
  if (filters.content) params.set('content', String(filters.content));
  const minId = snowflakeForDateBound(filters.minDate);
  if (minId) params.set('min_id', minId);
  if (filters.hasLink && !filters.hasFile) params.set('has', 'link');
  else if (filters.hasFile) params.set('has', 'file');
  params.set('include_nsfw', filters.nsfw ? 'true' : 'false');

  const endpoint = guildId
    ? `/guilds/${encodeURIComponent(guildId)}/messages/search?${params.toString()}`
    : `/channels/${encodeURIComponent(channelId)}/messages/search?${params.toString()}`;

  let res = await api.request(endpoint);
  let retries = 0;
  while (res.ok && Number(res.status) === 202 && retries < max202Retries) {
    retries++;
    const waitMs = applyJitter(2000, jitterMs);
    if (onSearchWait) onSearchWait(waitMs, retries);
    await sleepImpl(waitMs);
    res = await api.request(endpoint);
  }
  if (res.ok && Number(res.status) === 202) {
    return {
      ok: false,
      status: 202,
      kind: 'search_unavailable',
      error: 'Discord search index is still warming up',
      fallback: true,
    };
  }
  if (!res.ok) {
    return {
      ...res,
      fallback: res.kind === 'request' && [400, 404, 405, 422].includes(Number(res.status)),
    };
  }
  return res;
}

async function deleteMessageBatch({
  api,
  channelId,
  messages,
  result,
  delayMs = 0,
  jitterMs = 0,
  editBeforeDelete = true,
  sleepImpl = sleep,
  onProgress,
  shouldStop,
}) {
  const isStopped = () => typeof shouldStop === 'function' && shouldStop();
  const resolveMs = value => (typeof value === 'function' ? value() : value);
  const nextDelay = () => applyJitter(resolveMs(delayMs), jitterMs);
  const messagePath = message => `/channels/${encodeURIComponent(channelId)}/messages/${encodeURIComponent(message.id)}`;

  for (const message of messages) {
    if (isStopped()) {
      result.stopped = true;
      result.stopReason = { kind: 'cancelled', error: 'Stopped by user' };
      return false;
    }
    result.attempted++;

    if (editBeforeDelete && String(message.content ?? '') !== '.') {
      const edit = await api.request(messagePath(message), {
        method: 'PATCH',
        body: { content: '.' },
      });
      if (edit.ok) {
        if (onProgress) onProgress({ type: 'edited', message, progress: result });
        const wait = nextDelay();
        if (wait > 0) await sleepImpl(wait);
      } else {
        if (DELETE_STOP_KINDS.has(edit.kind)) {
          result.failed++;
          result.failures.push({ id: message.id, kind: edit.kind, status: edit.status, error: edit.error, phase: 'edit' });
          if (onProgress) onProgress({ type: 'failed', message, result: edit, progress: result });
          result.stopped = true;
          result.stopReason = { kind: edit.kind, status: edit.status, error: edit.error };
          return false;
        }
        if (Number(edit.status) === 404) {
          result.failed++;
          result.failures.push({ id: message.id, kind: edit.kind, status: edit.status, error: edit.error, phase: 'edit' });
          if (onProgress) onProgress({ type: 'failed', message, result: edit, progress: result });
          const wait = nextDelay();
          if (wait > 0) await sleepImpl(wait);
          continue;
        }
        if (onProgress) onProgress({ type: 'edit-failed', message, result: edit, progress: result });
        const wait = nextDelay();
        if (wait > 0) await sleepImpl(wait);
      }
    }

    const del = await api.request(messagePath(message), { method: 'DELETE' });
    if (del.ok) {
      result.deleted++;
      if (onProgress) onProgress({ type: 'deleted', message, progress: result });
      const wait = nextDelay();
      if (wait > 0) await sleepImpl(wait);
      continue;
    }
    result.failed++;
    result.failures.push({ id: message.id, kind: del.kind, status: del.status, error: del.error, phase: 'delete' });
    if (onProgress) onProgress({ type: 'failed', message, result: del, progress: result });
    if (DELETE_STOP_KINDS.has(del.kind)) {
      result.stopped = true;
      result.stopReason = { kind: del.kind, status: del.status, error: del.error };
      return false;
    }
    const wait = nextDelay();
    if (wait > 0) await sleepImpl(wait);
  }
  return true;
}

async function searchAndDeleteOwnMessages({
  api,
  channelId,
  guildId,
  userId,
  filters,
  delayMs,
  jitterMs,
  editBeforeDelete,
  searchDelayMs,
  sleepImpl,
  onProgress,
  shouldStop,
  result,
}) {
  const isStopped = () => typeof shouldStop === 'function' && shouldStop();
  const seen = new Set();
  let maxId = snowflakeForDateBound(filters.maxDate, { addOneMs: true });
  let firstRequest = true;

  while (true) {
    if (isStopped()) {
      result.stopped = true;
      result.stopReason = { kind: 'cancelled', error: 'Stopped by user' };
      break;
    }

    const searchRes = await requestSearchPage(api, {
      guildId,
      channelId,
      userId,
      filters,
      maxId,
      sleepImpl,
      jitterMs,
      onSearchWait: (waitMs, attempt) => {
        if (onProgress) onProgress({ type: 'search-wait', waitMs, attempt, progress: result });
      },
    });

    if (!searchRes.ok) {
      if (firstRequest && searchRes.fallback) return { fallback: true, reason: searchRes };
      result.stopped = true;
      result.stopReason = { kind: searchRes.kind, status: searchRes.status, error: searchRes.error };
      if (onProgress) onProgress({ type: 'fetch-failed', result: searchRes, progress: result });
      break;
    }
    firstRequest = false;

    const raw = flattenSearchMessages(searchRes.data);
    if (!raw.length) break;

    result.pages++;
    result.scanned += raw.length;
    const rawIds = raw.map(message => message.id).filter(Boolean);
    let oldestRawId = null;
    for (const id of rawIds) {
      if (!oldestRawId || BigInt(id) < BigInt(oldestRawId)) oldestRawId = id;
    }

    const matched = [];
    for (const message of raw) {
      if (!message || !message.id) continue;
      if (message.channel_id && String(message.channel_id) !== String(channelId)) continue;
      if (!matchesMessageFilters(message, { ...filters, authorId: userId })) continue;
      if (seen.has(String(message.id))) continue;
      seen.add(String(message.id));
      matched.push(message);
    }
    result.ownFound += matched.length;
    if (onProgress) onProgress({ type: 'page', pageSize: raw.length, progress: result });

    const keepGoing = await deleteMessageBatch({
      api,
      channelId,
      messages: matched,
      result,
      delayMs,
      jitterMs,
      editBeforeDelete,
      sleepImpl,
      onProgress,
      shouldStop,
    });
    if (!keepGoing) break;

    if (raw.length < 25) break;
    if (!oldestRawId) break;
    const nextMaxId = (BigInt(oldestRawId) - 1n).toString();
    if (maxId && BigInt(nextMaxId) >= BigInt(maxId)) break;
    maxId = nextMaxId;
    const currentSearchDelay = typeof searchDelayMs === 'function' ? searchDelayMs() : searchDelayMs;
    if (currentSearchDelay > 0 || jitterMs > 0) await sleepImpl(applyJitter(currentSearchDelay, jitterMs));
  }
  return { fallback: false };
}

async function historyAndDeleteOwnMessages({
  api,
  channelId,
  userId,
  filters,
  delayMs,
  jitterMs,
  editBeforeDelete,
  fetchDelayMs,
  sleepImpl,
  onProgress,
  shouldStop,
  result,
}) {
  const isStopped = () => typeof shouldStop === 'function' && shouldStop();
  const minId = snowflakeForDateBound(filters.minDate);
  let before = snowflakeForDateBound(filters.maxDate, { addOneMs: true });

  while (true) {
    if (isStopped()) {
      result.stopped = true;
      result.stopReason = { kind: 'cancelled', error: 'Stopped by user' };
      break;
    }
    const query = new URLSearchParams({ limit: '100' });
    if (before) query.set('before', before);
    const res = await api.request(`/channels/${encodeURIComponent(channelId)}/messages?${query.toString()}`);
    if (!res.ok) {
      result.stopped = true;
      result.stopReason = { kind: res.kind, status: res.status, error: res.error };
      if (onProgress) onProgress({ type: 'fetch-failed', result: res, progress: result });
      break;
    }
    if (!Array.isArray(res.data)) {
      result.stopped = true;
      result.stopReason = { kind: 'request', status: res.status, error: 'Unexpected message response from Discord' };
      break;
    }
    const page = res.data;
    if (!page.length) break;
    result.pages++;
    result.scanned += page.length;
    const pageOldestId = page[page.length - 1]?.id || null;
    before = pageOldestId;

    const ownMessages = page.filter(message => matchesMessageFilters(message, { ...filters, authorId: userId }));
    result.ownFound += ownMessages.length;
    if (onProgress) onProgress({ type: 'page', pageSize: page.length, progress: result });

    const keepGoing = await deleteMessageBatch({
      api,
      channelId,
      messages: ownMessages,
      result,
      delayMs,
      jitterMs,
      editBeforeDelete,
      sleepImpl,
      onProgress,
      shouldStop,
    });
    if (!keepGoing) break;

    if (minId && pageOldestId && BigInt(pageOldestId) < BigInt(minId)) break;
    if (!before || page.length < 100) break;
    const currentFetchDelay = typeof fetchDelayMs === 'function' ? fetchDelayMs() : fetchDelayMs;
    if (currentFetchDelay > 0 || jitterMs > 0) await sleepImpl(applyJitter(currentFetchDelay, jitterMs));
  }
}

async function deleteOwnMessagesInChannel({
  api,
  channelId,
  guildId = null,
  userId,
  filters = {},
  delayMs = 0,
  jitterMs = 0,
  editBeforeDelete = true,
  fetchDelayMs = 0,
  searchDelayMs = null,
  strategy = 'auto',
  sleepImpl = sleep,
  onProgress,
  shouldStop,
}) {
  const result = {
    strategy: null,
    pages: 0,
    scanned: 0,
    ownFound: 0,
    attempted: 0,
    deleted: 0,
    failed: 0,
    stopped: false,
    stopReason: null,
    failures: [],
  };

  if (strategy !== 'history') {
    result.strategy = guildId ? 'guild-search' : 'channel-search';
    const searchOutcome = await searchAndDeleteOwnMessages({
      api,
      channelId,
      guildId,
      userId,
      filters,
      delayMs,
      jitterMs,
      editBeforeDelete,
      searchDelayMs: searchDelayMs ?? fetchDelayMs,
      sleepImpl,
      onProgress,
      shouldStop,
      result,
    });
    if (!searchOutcome.fallback) return result;
    if (onProgress) onProgress({ type: 'fallback', result: searchOutcome.reason, progress: result });
  }

  result.strategy = 'history';
  await historyAndDeleteOwnMessages({
    api,
    channelId,
    userId,
    filters,
    delayMs,
    jitterMs,
    editBeforeDelete,
    fetchDelayMs,
    sleepImpl,
    onProgress,
    shouldStop,
    result,
  });
  return result;
}

async function runDelete(opts) {
  S.delRunning = true;
  S.delStopped = false;
  S.delCount = 0;
  S.failCount = 0;
  S.scanCount = 0;
  uiSync();
  setStatus('running');
  appendLog('🗑 Bulk delete started', 'brand');
  appendLog(`Channel: ${opts.channelId}${opts.guildId ? ` | Guild: ${opts.guildId}` : ''}`, 'info');

  try {
    let authorId = opts.authorId;
    if (!authorId) {
      appendLog('Author filter blank — resolving current account…', 'info');
      const me = await getMe();
      authorId = me.id;
      S.account = me;
      const authorIn = document.getElementById('dp2-author');
      if (authorIn && !authorIn.value.trim()) authorIn.value = me.id;
      appendLog(`Using current account: ${me.username} (${me.id})`, 'ok');
    }

    const pacing = {
      deleteMs: opts.delayMs,
      fetchMs: opts.fetchDelayMs || 0,
      searchMs: opts.fetchDelayMs || 0,
    };
    const slowDownOnRateLimit = () => {
      pacing.deleteMs = increasePacingDelay(pacing.deleteMs, 250, 5000);
      pacing.fetchMs = increasePacingDelay(pacing.fetchMs, 250, 5000);
      pacing.searchMs = increasePacingDelay(pacing.searchMs, 250, 5000);
      appendLog(`⏳ Rate limit hit — increasing delays to delete ${pacing.deleteMs}ms, fetch/search ${pacing.fetchMs}ms`, 'warn');
    };
    const api = makeApi({ onRateLimit: slowDownOnRateLimit });
    const result = await deleteOwnMessagesInChannel({
      api,
      channelId: opts.channelId,
      guildId: opts.guildId || getGuildId() || null,
      userId: authorId,
      filters: {
        content: opts.content,
        minDate: opts.minDate,
        maxDate: opts.maxDate,
        hasLink: opts.hasLink,
        hasFile: opts.hasFile,
        nsfw: opts.nsfw,
        pinned: opts.pinned,
      },
      delayMs: () => pacing.deleteMs,
      jitterMs: 250,
      editBeforeDelete: opts.editBeforeDelete !== false,
      fetchDelayMs: () => pacing.fetchMs,
      searchDelayMs: () => pacing.searchMs,
      shouldStop: () => S.delStopped,
      onProgress: event => {
        const p = event.progress;
        if (p) {
          S.scanCount = p.scanned;
          S.delCount = p.deleted;
          S.failCount = p.failed;
          uiSync();
          setStatus('running', `page ${p.pages} · scanned ${p.scanned} · deleted ${p.deleted}`);
        }
        if (event.type === 'page') {
          const mode = p?.strategy && String(p.strategy).includes('search') ? 'Search' : 'History';
          appendLog(`${mode} page ${p.pages}: scanned ${p.scanned}, ${p.ownFound} matching, ${p.deleted} deleted`, 'info');
        } else if (event.type === 'edited') {
          appendLog(`✎ Edited ${event.message.id} to '.'`, 'info');
        } else if (event.type === 'edit-failed') {
          appendLog(`⚠ Could not edit ${event.message.id} (${event.result.kind}): ${event.result.error}; trying delete`, 'warn');
        } else if (event.type === 'deleted') {
          appendLog(`✓ ${event.message.id}`, 'ok');
        } else if (event.type === 'failed') {
          appendLog(`✗ ${event.message.id}: ${event.result.error}`, 'error');
        } else if (event.type === 'fetch-failed') {
          appendLog(`Fetch error: ${event.result.error}`, 'error');
        } else if (event.type === 'fallback') {
          appendLog(`Search unavailable (${event.result?.error || 'unsupported'}); falling back to channel history scanning`, 'warn');
        } else if (event.type === 'search-wait') {
          appendLog(`Search indexing not ready — waiting ${(event.waitMs / 1000).toFixed(1)}s (attempt ${event.attempt})`, 'warn');
        }
      },
    });

    S.scanCount = result.scanned;
    S.delCount = result.deleted;
    S.failCount = result.failed;
    uiSync();

    if (result.stopped) {
      if (result.stopReason?.kind === 'cancelled') {
        appendLog('⏹ Stopped by user.', 'warn');
      } else {
        appendLog(`⏹ Stopped (${result.stopReason?.kind || 'error'}): ${result.stopReason?.error || 'request failed'}`, 'error');
      }
      if (result.stopReason?.kind === 'auth' || result.stopReason?.kind === 'security') {
        S.token = null;
        S.account = null;
        loadedAccountToken = null;
        const tokenInput = document.getElementById('dp2-token');
        const tokenDisp = document.getElementById('dp2-tok-disp');
        if (tokenInput) tokenInput.value = '';
        if (tokenDisp) tokenDisp.value = '';
        if (C) C.clearToken();
      }
    } else {
      appendLog(`✅ Done! Deleted: ${result.deleted} | Failed: ${result.failed} | Scanned: ${result.scanned}`, 'brand');
    }
  } catch (err) {
    S.failCount++;
    uiSync();
    appendLog(`Delete error: ${err?.message || 'Unknown error'}`, 'error');
  } finally {
    S.delRunning = false;
    setStatus(S.delStopped ? '' : 'done');
  }
}

// ─── FEATURE: DELETED MSG LOGGER / GHOST PINGS ───────────────────────────────
function parseMessageElementId(id) {
  const raw = String(id || '');
  const digits = raw.match(/\d+/g) || [];
  if (!digits.length) return { channelId: null, messageId: raw || null };
  if (digits.length === 1) return { channelId: null, messageId: digits[0] };
  return { channelId: digits[digits.length - 2], messageId: digits[digits.length - 1] };
}

function collectRemovedMessageElements(node) {
  if (!node || node.nodeType !== 1) return [];
  if (node.id?.startsWith('chat-messages-')) return [node];
  if (typeof node.querySelectorAll !== 'function') return [];
  return [...node.querySelectorAll('[id^="chat-messages-"]')];
}

function extractMentionInfo(msgEl) {
  const mentionTexts = new Set();
  const mentionIds = new Set();
  if (!msgEl || typeof msgEl.querySelectorAll !== 'function') {
    return { mentionTexts: [], mentionIds: [] };
  }
  let elements = [];
  try {
    elements = [...msgEl.querySelectorAll('[class*="mention"], [data-mention-id], [data-user-id]')];
  } catch (_) {}
  for (const el of elements) {
    let text = '';
    try { text = String(el.textContent || '').trim(); } catch (_) {}
    if (text && /^@\S/.test(text)) mentionTexts.add(text);
    for (const attr of ['data-mention-id', 'data-user-id']) {
      try {
        const value = el.getAttribute?.(attr);
        if (value) mentionIds.add(String(value));
      } catch (_) {}
    }
  }
  return { mentionTexts: [...mentionTexts], mentionIds: [...mentionIds] };
}

function detectGhostPing({ content = '', mentionTexts = [], mentionIds = [] } = {}) {
  // Any real Discord mention element/ID (user, role or @everyone/@here), regardless of target.
  if (mentionIds.some(value => String(value).trim().length > 0)) return true;
  if (mentionTexts.some(value => /^@\S/.test(String(value).trim()))) return true;
  // Boundary-checked fallback for everyone/here when rendered without a mention element.
  if (/(?:^|\s)@(everyone|here)\b/i.test(String(content || ''))) return true;
  return false;
}

function startLogger() {
  const pending = new Set();
  const recorded = new Set();
  const markRecorded = key => {
    if (recorded.has(key)) return false;
    recorded.add(key);
    if (recorded.size > 5000) {
      const first = recorded.values().next().value;
      recorded.delete(first);
    }
    return true;
  };

  const obs = new MutationObserver(muts => {
    for (const m of muts) {
      for (const node of m.removedNodes) {
        for (const msgEl of collectRemovedMessageElements(node)) {
          const contentEl = msgEl.querySelector('[id^="message-content-"]');
          const authorEl = msgEl.querySelector('h3 span[class*="username"]')
            || msgEl.querySelector('[class*="username"]');
          const content = contentEl?.innerText?.trim() || contentEl?.textContent?.trim() || '';
          const author = authorEl?.innerText?.trim() || authorEl?.textContent?.trim() || 'Unknown';
          if (content.length < 1) continue;

          const parsed = parseMessageElementId(msgEl.id);
          const channelId = parsed.channelId || getChannelId() || location.pathname.split('/').pop();
          const messageId = parsed.messageId || msgEl.id;
          const dedupeKey = `${channelId || ''}:${messageId}`;
          if (pending.has(dedupeKey) || recorded.has(dedupeKey)) continue;
          pending.add(dedupeKey);

          const mentionInfo = extractMentionInfo(msgEl);
          const isGhostCandidate = detectGhostPing({
            content,
            mentionTexts: mentionInfo.mentionTexts,
            mentionIds: mentionInfo.mentionIds,
          });
          const elementId = msgEl.id;

          // Wait briefly so DOM re-renders/edits (node re-added) and channel navigation
          // (different current channel) are not mistaken for deleted messages.
          setTimeout(() => {
            pending.delete(dedupeKey);
            const currentChannel = getChannelId() || location.pathname.split('/').pop();
            if (channelId && currentChannel && String(channelId) !== String(currentChannel)) return;
            if (elementId && document.getElementById(elementId)) return;
            if (!markRecorded(dedupeKey)) return;

            const entry = { id: elementId, content, author, channel: channelId, time: Date.now() };
            S.deletedLog.unshift(entry);
            if (S.deletedLog.length > 500) S.deletedLog.pop();
            renderLogList();

            if (isGhostCandidate) {
              S.ghostPings.unshift({ author, channel: String(channelId || ''), content, time: entry.time });
              if (S.ghostPings.length > 200) S.ghostPings.pop();
              renderGhostList();
              showToast(`👻 Ghost ping by ${author}`, content.slice(0, 80), '#7a2f2f');
            }
          }, 1200);
        }
      }
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });
  S.observers.push(obs);
}

// ─── FEATURE: EXPORT ─────────────────────────────────────────────────────────
async function exportChannel(channelId, format, limit, fetchDelayMs = 100, jitterMs = 250) {
  appendLog(`Fetching up to ${limit} messages…`, 'info');
  let currentFetchDelay = fetchDelayMs;
  const api = makeApi({
    onRateLimit: () => {
      currentFetchDelay = increasePacingDelay(currentFetchDelay, 250, 5000);
      appendLog(`⏳ Rate limit hit — increasing export fetch delay to ${currentFetchDelay}ms`, 'warn');
    },
  });
  let all = [];
  let before = null;
  let remaining = limit;

  while (remaining > 0) {
    const batch = Math.min(remaining, 100);
    const qs = `limit=${batch}${before ? `&before=${encodeURIComponent(before)}` : ''}`;
    const res = await api.request(`/channels/${encodeURIComponent(channelId)}/messages?${qs}`);
    if (!res.ok) {
      appendLog(`Export stopped (${res.kind}): ${res.error}`, 'error');
      break;
    }
    const d = res.data;
    if (!Array.isArray(d) || !d.length) break;
    all = all.concat(d);
    before = d[d.length - 1].id;
    remaining -= d.length;
    appendLog(`Fetched ${all.length}…`, 'info');
    if (currentFetchDelay > 0 || jitterMs > 0) await sleep(applyJitter(currentFetchDelay, jitterMs));
  }

  appendLog(`Collected ${all.length} messages.`, 'ok');
  if (!all.length) return;

  if (format === 'json') {
    downloadText(`discord-${channelId}.json`, JSON.stringify(all, null, 2), 'application/json');
  } else if (format === 'txt') {
    const lines = all.map(m => `[${fmtDate(m.timestamp)}] ${m.author?.username || 'Unknown'}: ${m.content || ''}`).join('\n');
    downloadText(`discord-${channelId}.txt`, lines, 'text/plain');
  } else {
    const rows = all.map(m => `<tr><td>${esc(fmtDate(m.timestamp))}</td><td style="color:#7a2a2a;font-weight:700">${esc(m.author?.username || 'Unknown')}</td><td>${esc(m.content || '')}</td></tr>`).join('');
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Export · ${esc(channelId)}</title><style>
      body{font-family:Whitney,sans-serif;background:#111212;color:#d7d0c2;margin:0;padding:20px}
      h2{color:#fff;font-size:18px;margin-bottom:4px}p{color:#9c927f;font-size:12px;margin-bottom:16px}
      table{border-collapse:collapse;width:100%}th,td{padding:8px 12px;border-bottom:1px solid #2a2622;font-size:13px;text-align:left;vertical-align:top}
      th{color:#9c927f;font-size:11px;text-transform:uppercase;letter-spacing:.5px}
      tr:hover td{background:#242220}td:first-child{white-space:nowrap;color:#777066;width:160px}
    </style></head><body><h2>Discord Export · #${esc(channelId)}</h2>
    <p>${all.length} messages · ${fmtDate(Date.now())}</p>
    <table><thead><tr><th>Time</th><th>Author</th><th>Content</th></tr></thead><tbody>${rows}</tbody></table>
    </body></html>`;
    downloadText(`discord-${channelId}.html`, html, 'text/html');
  }
  appendLog(`✅ Saved as discord-${channelId}.${format === 'json' ? 'json' : format === 'txt' ? 'txt' : 'html'}`, 'ok');
}

// ─── LOCAL DATA PACKAGE IMPORT / EXPORT ──────────────────────────────────────
function parseCsv(text) {
  if (typeof text !== 'string' || !text) return [];
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += ch;
      continue;
    }
    if (ch === '"') inQuotes = true;
    else if (ch === ',') { row.push(field); field = ''; }
    else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += ch;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  const nonEmpty = rows.filter(r => r.some(cell => String(cell).trim() !== ''));
  if (!nonEmpty.length) return [];
  const headers = nonEmpty[0].map(header => String(header).replace(/^\uFEFF/, '').trim());
  return nonEmpty.slice(1).map(cells => {
    const obj = {};
    headers.forEach((header, index) => { obj[header] = cells[index] ?? ''; });
    return obj;
  });
}

function findField(obj, names) {
  if (!obj || typeof obj !== 'object') return undefined;
  const lowerNames = new Set(names.map(name => name.toLowerCase()));
  for (const key of Object.keys(obj)) if (lowerNames.has(key.toLowerCase())) return obj[key];
  return undefined;
}

function stringifyField(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  try { return JSON.stringify(value); } catch (_) { return String(value); }
}

function channelIdFromPath(path) {
  const match = String(path || '').match(/(?:^|\/|c)(\d{5,})(?:\/|$)/);
  return match ? match[1] : null;
}

function normalizeMessageRecord(raw, meta = {}) {
  if (!raw || typeof raw !== 'object') return null;
  const authorObj = raw.author && typeof raw.author === 'object' ? raw.author : null;
  const idValue = findField(raw, ['id', 'message_id', 'message id']);
  const contentValue = findField(raw, ['content', 'contents', 'message', 'text']);
  const timestampValue = findField(raw, ['timestamp', 'time', 'date', 'created_at']);
  const authorIdValue = findField(raw, ['author_id', 'authorid', 'author id', 'user_id', 'userid']);
  const authorNameValue = findField(raw, ['author', 'author_name', 'author_username', 'username', 'nickname']);
  const channelIdValue = findField(raw, ['channel_id', 'channelid', 'channel id']);
  const attachmentsValue = findField(raw, ['attachments']);
  const content = stringifyField(contentValue);
  const id = stringifyField(idValue);
  const timestamp = stringifyField(timestampValue);
  if (!id && !content && !timestamp) return null;
  const authorId = authorObj?.id != null ? String(authorObj.id) : stringifyField(authorIdValue);
  let author = authorObj
    ? String(authorObj.global_name || authorObj.globalName || authorObj.username || authorObj.id || 'Unknown')
    : stringifyField(authorNameValue);
  if (!author && authorId) author = authorId;
  if (!author) author = 'Unknown';
  const channelId = stringifyField(channelIdValue) || meta.channelId || channelIdFromPath(meta.sourceFile) || '';
  const channelName = meta.channelNames?.[channelId] || meta.channelName || '';
  return {
    id: id || `${meta.sourceFile || 'import'}:${meta.rowIndex ?? 0}`,
    timestamp,
    authorId,
    author,
    content,
    channelId,
    channelName,
    attachments: attachmentsValue == null ? '' : stringifyField(attachmentsValue),
    sourceFile: meta.sourceFile || '',
  };
}

function extractMessageArray(json) {
  if (Array.isArray(json)) {
    if (json.some(item => item && typeof item === 'object' && (
      'content' in item || 'Contents' in item || 'Content' in item || 'message' in item || 'timestamp' in item || 'Timestamp' in item
    ))) return json;
    return [];
  }
  if (!json || typeof json !== 'object') return [];
  if (Array.isArray(json.messages)) return json.messages;
  if (json.data && Array.isArray(json.data.messages)) return json.data.messages;
  if ('content' in json || 'Contents' in json || 'Content' in json || 'message' in json) return [json];
  return [];
}

function parseChannelIndex(json) {
  const map = {};
  const entries = Array.isArray(json) ? json : (Array.isArray(json?.channels) ? json.channels : []);
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object' || entry.id == null) continue;
    const recipients = Array.isArray(entry.recipients)
      ? entry.recipients.map(r => r?.global_name || r?.globalName || r?.username).filter(Boolean).join(', ')
      : '';
    map[String(entry.id)] = String(entry.name || entry.channel_name || recipients || `Channel ${entry.id}`);
  }
  return map;
}

function importPackageTexts(fileTexts) {
  const inputs = Array.isArray(fileTexts) ? fileTexts : [];
  const channelNames = {};
  const errors = [];
  const parsedFiles = [];
  for (const input of inputs) {
    const name = String(input?.name || 'import');
    const text = typeof input?.text === 'string' ? input.text : '';
    const lower = name.toLowerCase();
    try {
      if (lower.endsWith('.json') && /(?:^|\/)index\.json$/.test(lower)) {
        Object.assign(channelNames, parseChannelIndex(JSON.parse(text)));
        continue;
      }
    } catch (err) {
      errors.push(`${name}: ${err?.message || 'Invalid JSON'}`);
      continue;
    }
    parsedFiles.push({ name, text, lower });
  }
  const messages = [];
  const seen = new Set();
  for (const file of parsedFiles) {
    const { name, text, lower } = file;
    let records = [];
    try {
      if (lower.endsWith('.json')) records = extractMessageArray(JSON.parse(text));
      else if (lower.endsWith('.csv')) records = parseCsv(text);
      else if (lower.endsWith('.txt')) records = text.split(/\r?\n/).filter(line => line.trim()).map((line, index) => ({ id: `${name}:${index}`, content: line }));
      else continue;
    } catch (err) {
      errors.push(`${name}: ${err?.message || 'Could not read file'}`);
      continue;
    }
    records.forEach((record, index) => {
      const normalized = normalizeMessageRecord(record, { sourceFile: name, rowIndex: index, channelNames });
      if (!normalized) return;
      const key = normalized.channelId && normalized.id && !normalized.id.startsWith(`${name}:`)
        ? `${normalized.channelId}:${normalized.id}`
        : `${name}:${normalized.id}`;
      if (seen.has(key)) return;
      seen.add(key);
      messages.push(normalized);
    });
  }
  const channels = [...new Set(messages.map(m => m.channelId).filter(Boolean))];
  return { messages, channelNames, channels, errors };
}

function formatExport(messages, format, { generatedAt = new Date().toISOString() } = {}) {
  const list = Array.isArray(messages) ? messages : [];
  if (format === 'json') {
    return JSON.stringify({
      exportedAt: generatedAt,
      count: list.length,
      messages: list.map(m => ({
        id: m.id, timestamp: m.timestamp, authorId: m.authorId, author: m.author,
        channelId: m.channelId, channelName: m.channelName, content: m.content,
        attachments: m.attachments, sourceFile: m.sourceFile,
      })),
    }, null, 2);
  }
  if (format === 'txt') {
    const lines = [`Discord history export — ${generatedAt}`, `Messages: ${list.length}`, ''];
    for (const m of list) {
      const where = m.channelName || m.channelId || '';
      lines.push(`[${m.timestamp || 'unknown time'}] ${m.author || 'Unknown'}${where ? ` (${where})` : ''}: ${m.content || ''}`);
    }
    return lines.join('\n');
  }
  if (format === 'html') {
    const rows = list.map(m => `<tr>
      <td>${esc(m.timestamp)}</td>
      <td>${esc(m.author)}${m.authorId ? ` <span class="muted">(${esc(m.authorId)})</span>` : ''}</td>
      <td>${esc(m.channelName || m.channelId || '')}</td>
      <td class="content">${esc(m.content).replace(/\n/g, '<br>')}</td>
      <td><code>${esc(m.id)}</code></td>
    </tr>`).join('\n');
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Discord history export</title>
<style>
body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;margin:24px;color:#1f2328;background:#fff}
h1{font-size:20px} .muted{color:#656d76;font-size:12px}
table{border-collapse:collapse;width:100%;font-size:13px}
th,td{border:1px solid #d0d7de;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#f6f8fa;position:sticky;top:0}
.content{white-space:normal;word-break:break-word}
code{font-size:11px;color:#57606a}
</style>
</head>
<body>
<h1>Discord history export</h1>
<p class="muted">Exported ${esc(generatedAt)} · ${list.length} message${list.length === 1 ? '' : 's'}</p>
<table>
<thead><tr><th>Timestamp</th><th>Author</th><th>Channel</th><th>Content</th><th>Message ID</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
</body>
</html>`;
  }
  throw new Error(`Unsupported export format: ${format}`);
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function showToast(title, body, color = '#7a2a2a') {
  document.getElementById('dp2_toast')?.remove();
  const el = document.createElement('div');
  el.id = 'dp2_toast';
  Object.assign(el.style, {
    position: 'fixed', bottom: '90px', right: '80px',
    background: color, color: '#fff', padding: '10px 16px',
    borderRadius: '12px', fontSize: '12px', fontWeight: '700',
    zIndex: '1000001', pointerEvents: 'none', maxWidth: '260px',
    boxShadow: '0 8px 24px rgba(0,0,0,.4)', lineHeight: '1.4',
    animation: 'dp2fade 3s forwards',
  });
  el.innerHTML = `<div>${esc(title)}</div><div style="font-weight:400;opacity:.85;font-size:11px">${esc(body)}</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3100);
}

// ─── FEATURE: UI HELPERS ─────────────────────────────────────────────────────
function uiSync() {
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set('dp2-s-del', S.delCount);
  set('dp2-s-fail', S.failCount);
  set('dp2-s-scan', S.scanCount);
  set('dp2-v-del', S.delCount);
  set('dp2-v-fail', S.failCount);
  set('dp2-v-scan', S.scanCount);
}

function appendLog(msg, type = 'info') {
  ['#dp2-log', '#dp2-exp-log'].forEach(sel => {
    const el = document.querySelector(sel);
    if (!el) return;
    const t = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const line = document.createElement('div');
    line.className = 'dp2-ll ' + type;
    line.textContent = `[${t}] ${msg}`;
    el.appendChild(line);
    el.scrollTop = el.scrollHeight;
    while (el.childElementCount > 300) el.removeChild(el.firstChild);
  });
}

function setStatus(state, detail = '') {
  const dot = document.getElementById('dp2-sdot');
  const lbl = document.getElementById('dp2-status-lbl');
  const bar = document.getElementById('dp2-bar');
  if (dot) dot.className = 'dp2-status-dot' + (state ? ' ' + state : '');
  if (lbl) {
    const labels = { running: detail ? `Running… ${detail}` : 'Running…', done: 'Done ✓', '': 'Idle' };
    lbl.innerHTML = `<span class="dp2-status-dot${state ? ' ' + state : ''}" id="dp2-sdot"></span>${labels[state] || 'Idle'}`;
  }
  if (bar) {
    bar.classList.toggle('running', state === 'running');
    if (state === 'done') bar.style.width = '100%';
    if (!state) bar.style.width = '0';
  }
}

function toggleBtn(id, show) {
  const el = document.getElementById(id === 'start' ? 'dp2-start-btn' : 'dp2-stop-btn');
  if (!el) return;
  if (id === 'start') el.disabled = !show;
  el.style.display = show ? '' : 'none';
}

function renderLogList() {
  const list = document.getElementById('dp2-del-list');
  const cnt = document.getElementById('dp2-log-cnt');
  if (!list) return;
  if (cnt) cnt.textContent = `(${S.deletedLog.length})`;
  if (!S.deletedLog.length) {
    list.innerHTML = '<div class="dp2-list-empty">No deleted messages captured yet.<br>Open a channel and wait.</div>';
    return;
  }
  list.innerHTML = S.deletedLog.slice(0, 100).map(e => `
    <div class="dp2-li">
      <div class="dp2-li-head">
        <span class="dp2-li-author">${esc(e.author)}</span>
        <span class="dp2-li-time">${fmtTime(e.time)}</span>
      </div>
      <div class="dp2-li-body">${esc(e.content.slice(0, 200))}${e.content.length > 200 ? '…' : ''}</div>
    </div>`).join('');
}

function renderGhostList() {
  const list = document.getElementById('dp2-ghost-list');
  const cnt = document.getElementById('dp2-ghost-cnt');
  if (!list) return;
  if (cnt) cnt.textContent = `(${S.ghostPings.length})`;
  if (!S.ghostPings.length) {
    list.innerHTML = '<div class="dp2-list-empty">No ghost pings detected.</div>';
    return;
  }
  list.innerHTML = S.ghostPings.slice(0, 50).map(e => `
    <div class="dp2-li ghost">
      <div class="dp2-li-head">
        <span class="dp2-li-author">👻 ${esc(e.author)}</span>
        <span class="dp2-li-time">${fmtTime(e.time)}</span>
      </div>
      <div class="dp2-li-body">${esc(e.content.slice(0, 200))}</div>
    </div>`).join('');
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
addStyle(`
@keyframes dp2fade {
  0%   { opacity:1; transform:translateY(0); }
  75%  { opacity:1; }
  100% { opacity:0; transform:translateY(-8px); }
}
@keyframes dp2pulse {
  0%,100% { opacity:1; }
  50%      { opacity:.35; }
}
@keyframes dp2spin {
  to { transform:rotate(360deg); }
}
@keyframes dp2bar {
  0%   { margin-left:-40%; width:40%; }
  60%  { margin-left:100%; width:40%; }
  100% { margin-left:100%; width:40%; }
}

#${PANEL_ID}, #${PANEL_ID} * {
  box-sizing:border-box;
  font-family:'Nunito', 'Courier New', system-ui, sans-serif;
}

/* ── Float toggle button ──────────────────────────────────── */
#${TOGGLE_ID} {
  position:fixed; bottom:90px; right:18px;
  width:56px; height:36px; border-radius:999px;
  background:rgba(18,16,15,0.62);
  border:1px solid rgba(196,150,120,0.32);
  box-shadow:0 8px 24px rgba(0,0,0,.45);
  color:#efe7d8;
  z-index:99998; cursor:pointer;
  display:flex; align-items:center; justify-content:center;
  backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px);
  transition:transform .18s, box-shadow .18s;
}
#${TOGGLE_ID}:hover { transform:translateY(-2px); box-shadow:0 12px 30px rgba(0,0,0,.32); }
#${TOGGLE_ID}:active { transform:scale(.97); }
.dp2-tog-icon { font-size:20px; transition:transform .3s; }
#${TOGGLE_ID}.dp2-active .dp2-tog-icon { transform:rotate(20deg); }

/* ── Panel ────────────────────────────────────────────────── */
#${PANEL_ID} {
  position:fixed; top:0; left:0;
  width:370px; max-width:94vw;
  max-height:min(580px, calc(100vh - 120px));
  display:flex; flex-direction:column;
  background:repeating-linear-gradient(0deg, rgba(255,255,255,.018) 0 1px, transparent 1px 3px), rgba(10,11,12,0.94);
  backdrop-filter:blur(8px) saturate(115%);
  -webkit-backdrop-filter:blur(8px) saturate(115%);
  border:1px solid rgba(180,70,55,0.26);
  border-radius:14px;
  box-shadow:0 24px 64px rgba(0,0,0,.78), 0 0 0 1px rgba(180,70,55,.08) inset;
  z-index:99999; overflow:hidden;
  opacity:0; pointer-events:none;
  transform:translateY(18px) scale(.97);
  transition:opacity .32s ease, transform .38s cubic-bezier(.25,.46,.45,.94);
}
#${PANEL_ID}.dp2-show { opacity:1; pointer-events:all; transform:translateY(0) scale(1); }
#${PANEL_ID}.dp2-dragging { transition:none !important; }

/* ── Header ───────────────────────────────────────────────── */
.dp2-hdr {
  background:linear-gradient(135deg, #2b1717, #0a0b0b);
  padding:13px 15px 12px; cursor:move; user-select:none;
  display:flex; align-items:center; justify-content:space-between;
  flex:0 0 auto; border-radius:14px 14px 0 0;
  border-bottom:1px solid rgba(180,70,55,.45);
  box-shadow:0 2px 18px rgba(120,30,25,.25);
}
.dp2-hdr-l { display:flex; align-items:center; gap:10px; }
.dp2-logo {
  width:38px; height:38px;
  background:rgba(180,70,55,0.16);
  border:1px solid rgba(180,70,55,0.35);
  border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:20px;
}
.dp2-hdr-title { color:#efe7d8; font-size:15px; font-weight:900; letter-spacing:1.4px; line-height:1.2; font-family:'Courier New',monospace; text-shadow:0 0 10px rgba(190,70,60,.35); }
.dp2-hdr-sub { color:#b08a6a; font-size:10px; font-weight:900; letter-spacing:2.4px; margin-top:2px; text-transform:uppercase; font-family:'Courier New',monospace; }
.dp2-close-btn {
  width:28px; height:28px; border-radius:6px;
  border:1px solid rgba(215,208,194,.18);
  background:rgba(0,0,0,.25); color:#efe7d8;
  font:900 18px/1 'Courier New',monospace;
  cursor:pointer; padding:0;
  display:flex; align-items:center; justify-content:center;
  transition:background .15s, border-color .15s, color .15s;
}
.dp2-close-btn:hover { background:rgba(168,58,50,.45); border-color:rgba(215,208,194,.35); color:#fff; }

/* ── Stat pills ───────────────────────────────────────────── */
.dp2-pills {
  display:flex; gap:6px; padding:8px 14px;
  background:rgba(0,0,0,.18); border-bottom:1px solid rgba(215,208,194,.07);
  flex:0 0 auto;
}
.dp2-pill {
  flex:1; display:flex; align-items:center; justify-content:center; gap:4px;
  background:rgba(215,208,194,.10); border:1px solid rgba(215,208,194,.08);
  border-radius:999px; padding:5px 10px;
  font-size:11px; font-weight:800; color:#d7d0c2;
}
.dp2-pill span { font-size:13px; font-weight:900; color:#efe7d8; }

/* ── Tabs ─────────────────────────────────────────────────── */
.dp2-tabs {
  display:flex; gap:0; padding:0 8px;
  background:rgba(0,0,0,.14); border-bottom:1px solid rgba(215,208,194,.07);
  flex:0 0 auto; overflow-x:auto; overflow-y:hidden;
  scrollbar-width:thin; scrollbar-color:rgba(196,150,120,.45) transparent;
  -webkit-overflow-scrolling:touch; overscroll-behavior-x:contain;
}
.dp2-tabs::-webkit-scrollbar { height:4px; }
.dp2-tabs::-webkit-scrollbar-thumb { background:rgba(196,150,120,.45); border-radius:999px; }
.dp2-tabs::-webkit-scrollbar-track { background:transparent; }
.dp2-tab {
  flex:0 0 auto;
  padding:9px 7px 8px; font-size:10.5px; font-weight:800;
  color:rgba(215,208,194,.35); cursor:pointer; white-space:nowrap;
  border-bottom:2px solid transparent; letter-spacing:.1px;
  transition:color .15s, border-color .15s;
}
.dp2-tab:hover { color:rgba(215,208,194,.65); }
.dp2-tab.active { color:#efe7d8; border-bottom-color:#7a2a2a; }

/* ── Body ─────────────────────────────────────────────────── */
.dp2-body {
  padding:14px; overflow-y:auto; flex:1 1 auto;
  scrollbar-width:thin; scrollbar-color:rgba(215,208,194,.15) transparent;
  display:flex; flex-direction:column; gap:10px;
}
.dp2-body::-webkit-scrollbar { width:6px; }
.dp2-body::-webkit-scrollbar-thumb { background:rgba(215,208,194,.15); border-radius:999px; }

.dp2-pane { display:none; flex-direction:column; gap:10px; }
.dp2-pane.active { display:flex; }

/* ── Section label ────────────────────────────────────────── */
.dp2-lbl {
  font-size:9.5px; font-weight:900; letter-spacing:.9px;
  text-transform:uppercase; color:rgba(215,208,194,.3); margin-bottom:4px;
}

/* ── Cards ────────────────────────────────────────────────── */
.dp2-card {
  background:rgba(215,208,194,.06);
  border:1px solid rgba(215,208,194,.09);
  border-radius:16px; padding:12px;
}

/* ── Inputs ───────────────────────────────────────────────── */
.dp2-field { position:relative; flex:1; }
.dp2-field label {
  display:block; font-size:9.5px; font-weight:800; letter-spacing:.6px;
  text-transform:uppercase; color:rgba(215,208,194,.3); margin-bottom:4px;
}
.dp2-row { display:flex; gap:7px; }
.dp2-input {
  width:100%; background:rgba(0,0,0,.25);
  border:1px solid rgba(215,208,194,.10);
  border-radius:10px; padding:8px 10px;
  color:#d7d0c2; font-family:inherit; font-size:12px;
  font-weight:700; outline:none;
  transition:border-color .15s, box-shadow .15s;
}
.dp2-input:focus { border-color:#7a2a2a; box-shadow:0 0 0 3px rgba(122,42,42,.2); }
.dp2-input::placeholder { color:rgba(215,208,194,.18); font-weight:600; }
.dp2-input.error { border-color:#c94f46; }
.dp2-input[type="password"] { letter-spacing:3px; }
.dp2-input[type="password"]::placeholder { letter-spacing:normal; }
.dp2-inline-btn {
  position:absolute; right:7px; top:50%; transform:translateY(-50%);
  background:rgba(122,42,42,.25); border:none; border-radius:6px;
  color:#c59a6b; font-size:9.5px; font-weight:900; font-family:inherit;
  padding:2px 6px; cursor:pointer; letter-spacing:.3px;
  transition:background .15s;
}
.dp2-inline-btn:hover { background:rgba(122,42,42,.45); }

/* ── Checkbox grid ────────────────────────────────────────── */
.dp2-chk-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.dp2-chk {
  display:flex; align-items:center; gap:7px;
  background:rgba(215,208,194,.05); border:1px solid rgba(215,208,194,.08);
  border-radius:10px; padding:8px 10px; cursor:pointer;
  transition:border-color .15s;
}
.dp2-chk:hover { border-color:rgba(215,208,194,.15); }
.dp2-chk.on { border-color:#7a2a2a44; background:rgba(122,42,42,.1); }
.dp2-chk-box {
  width:14px; height:14px; border-radius:4px;
  border:1.5px solid rgba(215,208,194,.2); background:rgba(0,0,0,.25);
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
  transition:all .15s;
}
.dp2-chk.on .dp2-chk-box { background:#7a2a2a; border-color:#7a2a2a; }
.dp2-chk.on .dp2-chk-box::after {
  content:''; width:5px; height:3px;
  border-left:1.5px solid #efe7d8; border-bottom:1.5px solid #efe7d8;
  transform:rotate(-45deg) translate(.5px,-.5px);
}
.dp2-chk-lbl { font-size:11.5px; font-weight:700; color:rgba(215,208,194,.45); }
.dp2-chk.on .dp2-chk-lbl { color:#d7d0c2; }

/* ── Slider ───────────────────────────────────────────────── */
.dp2-slider-row { display:flex; align-items:center; gap:10px; }
.dp2-slider {
  flex:1; -webkit-appearance:none;
  height:3px; border-radius:2px;
  background:rgba(215,208,194,.12); outline:none; cursor:pointer;
}
.dp2-slider::-webkit-slider-thumb {
  -webkit-appearance:none; width:14px; height:14px; border-radius:50%;
  background:#7a2a2a; cursor:pointer;
  box-shadow:0 0 8px rgba(122,42,42,.6);
  transition:transform .15s;
}
.dp2-slider::-webkit-slider-thumb:hover { transform:scale(1.2); }
.dp2-slider-val {
  font-size:11.5px; font-weight:800;
  color:#c59a6b; min-width:42px; text-align:right;
}

/* ── Stats row ────────────────────────────────────────────── */
.dp2-stats-row {
  display:grid; grid-template-columns:1fr 1fr 1fr;
  background:rgba(215,208,194,.05);
  border:1px solid rgba(215,208,194,.08);
  border-radius:14px; padding:10px;
  gap:0;
}
.dp2-stat { text-align:center; }
.dp2-stat-val {
  font-size:20px; font-weight:900;
  color:#efe7d8; line-height:1;
}
.dp2-stat-lbl {
  font-size:9px; font-weight:800; text-transform:uppercase;
  letter-spacing:.6px; color:rgba(215,208,194,.3); margin-top:3px;
}

/* ── Progress bar ─────────────────────────────────────────── */
.dp2-bar-track {
  height:3px; background:rgba(215,208,194,.08);
  border-radius:2px; overflow:hidden; margin-top:6px;
}
.dp2-bar-fill {
  height:100%;
  background:linear-gradient(90deg, #7a2a2a, #c59a6b);
  border-radius:2px; width:0; transition:width .3s;
}
.dp2-bar-fill.running { animation:dp2bar 1.5s ease infinite; }

/* ── Log ──────────────────────────────────────────────────── */
.dp2-log {
  background:rgba(0,0,0,.3);
  border:1px solid rgba(215,208,194,.07);
  border-radius:10px; padding:8px 10px;
  height:80px; overflow-y:auto;
  font-family:'JetBrains Mono','Courier New',monospace;
  font-size:10px; color:rgba(215,208,194,.3);
}
.dp2-log::-webkit-scrollbar { width:3px; }
.dp2-log::-webkit-scrollbar-thumb { background:rgba(215,208,194,.1); border-radius:2px; }
.dp2-ll { margin:1px 0; line-height:1.55; }
.dp2-ll.info  { color:rgba(215,208,194,.4); }
.dp2-ll.ok    { color:#7d9b6f; }
.dp2-ll.warn  { color:#c2a14a; }
.dp2-ll.error { color:#c94f46; }
.dp2-ll.brand { color:#c59a6b; }

/* ── Buttons ──────────────────────────────────────────────── */
.dp2-btn-row { display:flex; gap:7px; }
.dp2-btn {
  flex:1; padding:10px 12px; border:none; border-radius:12px;
  font-family:inherit; font-size:12px; font-weight:900; cursor:pointer;
  transition:all .15s; letter-spacing:.2px;
  display:flex; align-items:center; justify-content:center; gap:6px;
}
.dp2-btn:active { transform:scale(.97); }
.dp2-btn-primary {
  background:linear-gradient(135deg, #7a2a2a, #1c1111);
  color:#efe7d8; box-shadow:0 4px 16px rgba(122,42,42,.35);
}
.dp2-btn-primary:hover { filter:brightness(1.1); box-shadow:0 6px 22px rgba(122,42,42,.5); }
.dp2-btn-primary:disabled { background:rgba(215,208,194,.08); color:rgba(215,208,194,.25); box-shadow:none; cursor:not-allowed; }
.dp2-btn-secondary {
  background:rgba(215,208,194,.08);
  border:1px solid rgba(215,208,194,.10);
  color:rgba(215,208,194,.5);
}
.dp2-btn-secondary:hover { background:rgba(215,208,194,.12); color:#d7d0c2; }
.dp2-btn-danger {
  background:rgba(201,79,70,.15); color:#c94f46;
  border:1px solid rgba(201,79,70,.25);
}
.dp2-btn-danger:hover { background:rgba(201,79,70,.25); border-color:#c94f46; }
.dp2-btn-green {
  background:linear-gradient(135deg, #6d875f, #3d4d36);
  color:#efe7d8; box-shadow:0 4px 14px rgba(109,135,95,.3);
}
.dp2-btn-green:hover { filter:brightness(1.08); }

/* ── Toggle cards (3-col) ─────────────────────────────────── */
.dp2-tc-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:7px; }
.dp2-tc {
  background:rgba(215,208,194,.06);
  border:1px solid rgba(215,208,194,.09);
  border-radius:14px; padding:10px 9px;
  display:flex; flex-direction:column; gap:7px;
  transition:transform .15s, border-color .2s;
}
.dp2-tc.on { border-color:#7a2a2a44; background:rgba(122,42,42,.1); }
.dp2-tc:hover { transform:translateY(-1px); }
.dp2-tc-top { display:flex; align-items:center; justify-content:space-between; }
.dp2-tc-ico { font-size:18px; line-height:1; }
.dp2-tc-bot { display:flex; align-items:center; justify-content:space-between; }
.dp2-tc-title { font-size:11px; font-weight:900; color:#d7d0c2; }
.dp2-tc-state { font-size:10px; font-weight:800; color:rgba(215,208,194,.3); letter-spacing:.3px; }
.dp2-tc.on .dp2-tc-state { color:#c59a6b; }

/* Mac-style switch */
.dp2-sw {
  width:38px; height:22px; border-radius:999px; border:none;
  background:rgba(215,208,194,.15); position:relative; cursor:pointer;
  flex-shrink:0; transition:background .18s;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.15);
}
.dp2-sw.on { background:#7a2a2a; }
.dp2-sw-thumb {
  position:absolute; top:2px; left:2px;
  width:18px; height:18px; border-radius:50%;
  background:#efe7d8; box-shadow:0 3px 8px rgba(0,0,0,.2);
  transition:transform .18s;
}
.dp2-sw.on .dp2-sw-thumb { transform:translateX(16px); }

/* ── Warning box ──────────────────────────────────────────── */
.dp2-warn {
  background:rgba(184,148,68,.07);
  border:1px solid rgba(184,148,68,.22);
  border-radius:10px; padding:8px 10px;
  font-size:10.5px; font-weight:700;
  color:rgba(184,148,68,.75); line-height:1.5;
}
.dp2-input-wrap { position:relative; }
.dp2-input-wrap .dp2-input { padding-right:48px; }
.dp2-input-wrap.dp2-export-input-wrap .dp2-input { padding-right:88px; }
.dp2-input-wrap .dp2-inline-btn { top:50%; transform:translateY(-50%); }
.dp2-export-token-status {
  position:absolute; right:52px; top:50%; transform:translateY(-50%);
  display:inline-flex; align-items:center; justify-content:center;
  width:22px; height:22px; border-radius:5px; cursor:default;
  border:1px solid transparent; z-index:2;
}
.dp2-export-token-status.ok { color:#7d9b6f; border-color:rgba(125,155,111,.38); background:rgba(125,155,111,.10); }
.dp2-export-token-status.missing { color:#d18b3f; border-color:rgba(209,139,63,.42); background:rgba(209,139,63,.10); }
.dp2-token-icon { display:flex; align-items:center; justify-content:center; line-height:0; }
.dp2-floating-tooltip {
  position:fixed; z-index:2147483002; display:none; pointer-events:none;
  max-width:min(230px, calc(100vw - 16px));
  background:#111214; color:#d7d0c2;
  border:1px solid rgba(215,208,194,.18); border-radius:6px;
  padding:6px 8px; font:700 10px/1.4 'Nunito', system-ui, sans-serif;
  white-space:normal; overflow-wrap:anywhere; text-align:left;
  box-shadow:0 8px 24px rgba(0,0,0,.45);
}

/* ── Message lists ────────────────────────────────────────── */
.dp2-list {
  display:flex; flex-direction:column; gap:5px;
  max-height:240px; overflow-y:auto;
}
.dp2-list::-webkit-scrollbar { width:4px; }
.dp2-list::-webkit-scrollbar-thumb { background:rgba(215,208,194,.1); border-radius:2px; }
.dp2-list-empty {
  text-align:center; color:rgba(215,208,194,.2);
  font-size:11.5px; padding:24px 0; font-weight:700; line-height:1.6;
}
.dp2-li {
  background:rgba(215,208,194,.05);
  border:1px solid rgba(215,208,194,.08);
  border-radius:10px; padding:8px 10px; font-size:11.5px;
}
.dp2-li-head { display:flex; justify-content:space-between; margin-bottom:3px; }
.dp2-li-author { font-weight:900; color:#c59a6b; font-size:11px; }
.dp2-li-time { font-size:10px; color:rgba(215,208,194,.25); font-family:monospace; }
.dp2-li-body { color:rgba(215,208,194,.55); line-height:1.45; word-break:break-word; font-weight:600; }
.dp2-li.ghost { border-color:rgba(122,47,47,.4); background:rgba(122,47,47,.1); }
.dp2-li.ghost .dp2-li-author { color:#c97c6c; }

/* ── Select ───────────────────────────────────────────────── */
.dp2-select {
  width:100%; background:rgba(0,0,0,.25);
  border:1px solid rgba(215,208,194,.10);
  border-radius:10px; padding:8px 10px;
  color:#d7d0c2; font-family:inherit; font-size:12px;
  font-weight:700; outline:none; appearance:none; cursor:pointer;
}
.dp2-select:focus { border-color:#7a2a2a; box-shadow:0 0 0 3px rgba(122,42,42,.2); }

/* ── About card ───────────────────────────────────────────── */
.dp2-about {
  background:rgba(215,208,194,.05);
  border:1px solid rgba(215,208,194,.09);
  border-radius:18px; padding:18px; text-align:center;
}
.dp2-about-logo {
  width:52px; height:52px; margin:0 auto 12px;
  background:linear-gradient(135deg, #7a2a2a, #1c1111);
  border-radius:16px; display:flex; align-items:center; justify-content:center;
  font-size:26px; box-shadow:0 6px 20px rgba(122,42,42,.4);
}
.dp2-about-title { font-size:18px; font-weight:900; color:#efe7d8; }
.dp2-about-sub { font-size:10.5px; color:rgba(215,208,194,.35); margin:4px 0 14px; font-weight:700; }
.dp2-feat-list { text-align:left; margin-bottom:14px; }
.dp2-feat-list li {
  list-style:none; font-size:11.5px; font-weight:700;
  color:rgba(215,208,194,.55); padding:3px 0; line-height:1.45;
}
.dp2-feat-list li::before { content:'→ '; color:#7a2a2a; font-weight:900; }
.dp2-community-btn {
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  width:100%; padding:11px 16px; border-radius:12px;
  background:linear-gradient(135deg, #7a2a2a, #1c1111);
  color:#efe7d8; font-size:13px; font-weight:900;
  text-decoration:none; cursor:pointer;
  box-shadow:0 4px 16px rgba(122,42,42,.35);
  transition:filter .15s, transform .15s;
}
.dp2-community-btn:hover { filter:brightness(1.1); transform:translateY(-1px); }
.dp2-foot {
  padding:9px 14px;
  background:rgba(0,0,0,.15);
  border-top:1px solid rgba(215,208,194,.06);
  border-radius:0 0 14px 14px;
  text-align:center; flex:0 0 auto;
}
.dp2-foot-txt { font-size:10px; font-weight:700; color:rgba(215,208,194,.38); letter-spacing:.8px; }

/* ── User info card ───────────────────────────────────────── */
.dp2-user-card {
  background:rgba(0,0,0,.25);
  border:1px solid rgba(215,208,194,.08);
  border-radius:12px; padding:12px;
  font-size:12px; font-weight:700;
}
.dp2-status-dot {
  display:inline-block; width:8px; height:8px; border-radius:50%;
  background:rgba(215,208,194,.15); margin-right:4px;
  vertical-align:middle; transition:background .3s, box-shadow .3s;
}
.dp2-status-dot.running { background:#c2a14a; box-shadow:0 0 6px #c2a14a; animation:dp2pulse 1.2s ease infinite; }
.dp2-status-dot.ok      { background:#7d9b6f; box-shadow:0 0 6px #7d9b6f; }
.dp2-slider-name {
  font-size:10px; font-weight:800; color:rgba(215,208,194,.35);
  min-width:68px; letter-spacing:.3px; white-space:nowrap;
}
.dp2-btn:disabled { opacity:.4; cursor:not-allowed; }
#dp2_toggle { touch-action:none; opacity:.78; }
#dp2_toggle:hover { opacity:1; }
#dp2_toggle.dp2-dragging { transition:none; opacity:1; cursor:grabbing; }
.dp2-tog-icon { font-size:11px; font-weight:900; letter-spacing:.2px; }
`);

// ─── BUILD UI ─────────────────────────────────────────────────────────────────
function buildPanel() {
  const tog = document.createElement('div');
  tog.id = TOGGLE_ID;
  tog.title = 'DDPG — drag to reposition';
  const togIcon = document.createElement('span');
  togIcon.className = 'dp2-tog-icon';
  togIcon.textContent = 'DDPG';
  tog.appendChild(togIcon);
  document.body.appendChild(tog);

  const panel = document.createElement('div');
  panel.id = PANEL_ID;
  panel.innerHTML = `
    <!-- Header -->
    <div class="dp2-hdr">
      <div class="dp2-hdr-l">
        <div class="dp2-logo">🛠️</div>
        <div>
          <div class="dp2-hdr-title">DISCORD++GOOD</div>
          <div class="dp2-hdr-sub">ESCAPE BIG BROTHER</div>
        </div>
      </div>
      <button type="button" class="dp2-close-btn" id="dp2-close" aria-label="Close" title="Close">×</button>
    </div>

    <!-- Stats pills -->
    <div class="dp2-pills">
      <div class="dp2-pill">🗑 Deleted: <span id="dp2-s-del">0</span></div>
      <div class="dp2-pill">✗ Failed: <span id="dp2-s-fail">0</span></div>
      <div class="dp2-pill">🔍 Scanned: <span id="dp2-s-scan">0</span></div>
    </div>

    <!-- Tabs -->
    <div class="dp2-tabs">
      <div class="dp2-tab active" data-tab="delete">🗑 Delete</div>
      <div class="dp2-tab" data-tab="logger">👁 Logger</div>
      <div class="dp2-tab" data-tab="ghost">👻 Ghost</div>
      <div class="dp2-tab" data-tab="export">📦 Export</div>
      <div class="dp2-tab" data-tab="token">🔑 Token</div>
      <div class="dp2-tab" data-tab="local">📂 Local</div>
      <div class="dp2-tab" data-tab="about">ℹ About</div>
    </div>

    <!-- Body -->
    <div class="dp2-body">

      <!-- ═══ DELETE ═══ -->
      <div class="dp2-pane active" id="dp2-pane-delete">

        <div class="dp2-card">
          <div class="dp2-lbl">Authentication</div>
          <div class="dp2-field">
            <label>Auth Token</label>
            <div class="dp2-input-wrap">
              <input class="dp2-input" id="dp2-token" type="password" placeholder="auto-detected or paste here">
              <button class="dp2-inline-btn" id="dp2-auto-tok">AUTO</button>
            </div>
          </div>
        </div>

        <div class="dp2-card">
          <div class="dp2-lbl">Target</div>
          <div class="dp2-row">
            <div class="dp2-field">
              <label>Channel ID</label>
              <div class="dp2-input-wrap">
                <input class="dp2-input" id="dp2-channel" placeholder="from URL">
                <button class="dp2-inline-btn" id="dp2-auto-ch">AUTO</button>
              </div>
            </div>
            <div class="dp2-field">
              <label>Guild ID (opt)</label>
              <div class="dp2-input-wrap">
                <input class="dp2-input" id="dp2-guild" placeholder="server">
                <button class="dp2-inline-btn" id="dp2-auto-guild">AUTO</button>
              </div>
            </div>
          </div>
          <div class="dp2-field" style="margin-top:7px">
            <label>Author ID (defaults to you)</label>
            <div class="dp2-input-wrap">
              <input class="dp2-input" id="dp2-author" placeholder="your user ID">
              <button class="dp2-inline-btn" id="dp2-auto-me">ME</button>
            </div>
          </div>
        </div>

        <div class="dp2-card">
          <div class="dp2-lbl">Filters</div>
          <div class="dp2-row" style="margin-bottom:7px">
            <div class="dp2-field"><label>From date</label><input class="dp2-input" id="dp2-from" type="date"></div>
            <div class="dp2-field"><label>To date</label><input class="dp2-input" id="dp2-to" type="date"></div>
          </div>
          <div class="dp2-field" style="margin-bottom:8px">
            <label>Contains text</label>
            <input class="dp2-input" id="dp2-content" placeholder="keyword…">
          </div>
          <div class="dp2-chk-grid">
            <div class="dp2-chk" id="chk-link"><div class="dp2-chk-box"></div><span class="dp2-chk-lbl">Has Link</span></div>
            <div class="dp2-chk" id="chk-file"><div class="dp2-chk-box"></div><span class="dp2-chk-lbl">Has File</span></div>
            <div class="dp2-chk" id="chk-nsfw"><div class="dp2-chk-box"></div><span class="dp2-chk-lbl">NSFW</span></div>
            <div class="dp2-chk" id="chk-pin"><div class="dp2-chk-box"></div><span class="dp2-chk-lbl">Pinned</span></div>
            <div class="dp2-chk on" id="chk-edit"><div class="dp2-chk-box"></div><span class="dp2-chk-lbl">Edit to '.' first</span></div>
          </div>
        </div>

        <div class="dp2-card">
          <div class="dp2-lbl">Request pacing <span id="dp2-status-lbl" style="margin-left:6px;font-size:9px;color:rgba(215,208,194,.3)"><span class="dp2-status-dot" id="dp2-sdot"></span>Idle</span></div>
          <div class="dp2-slider-row">
            <span class="dp2-slider-name">Delete</span>
            <input class="dp2-slider" id="dp2-delay" type="range" min="300" max="3000" value="1000" step="50">
            <span class="dp2-slider-val" id="dp2-delay-lbl">1000ms</span>
          </div>
          <div class="dp2-slider-row" style="margin-top:8px">
            <span class="dp2-slider-name">Fetch/Search</span>
            <input class="dp2-slider" id="dp2-fetch-delay" type="range" min="100" max="3000" value="1000" step="50">
            <span class="dp2-slider-val" id="dp2-fetch-delay-lbl">1000ms</span>
          </div>
        </div>

        <div class="dp2-stats-row">
          <div class="dp2-stat"><div class="dp2-stat-val" id="dp2-v-del">0</div><div class="dp2-stat-lbl">Deleted</div></div>
          <div class="dp2-stat"><div class="dp2-stat-val" id="dp2-v-fail" style="color:#c94f46">0</div><div class="dp2-stat-lbl">Failed</div></div>
          <div class="dp2-stat"><div class="dp2-stat-val" id="dp2-v-scan" style="color:rgba(215,208,194,.5)">0</div><div class="dp2-stat-lbl">Scanned</div></div>
        </div>
        <div class="dp2-bar-track"><div class="dp2-bar-fill" id="dp2-bar"></div></div>

        <div class="dp2-log" id="dp2-log"></div>

        <div class="dp2-btn-row">
          <button class="dp2-btn dp2-btn-secondary" id="dp2-clear-btn">Clear</button>
          <button class="dp2-btn dp2-btn-primary"   id="dp2-start-btn">🗑 Start</button>
          <button class="dp2-btn dp2-btn-danger"    id="dp2-stop-btn" style="display:none">⏹ Stop</button>
        </div>
      </div>

      <!-- ═══ LOGGER ═══ -->
      <div class="dp2-pane" id="dp2-pane-logger">
        <div class="dp2-card">
          <div class="dp2-lbl">Deleted Message Log <span id="dp2-log-cnt" style="color:#c59a6b"></span></div>
          <p style="font-size:11px;color:rgba(215,208,194,.3);font-weight:700;margin-bottom:8px">
            Captures messages removed from the DOM while you're in a channel.
          </p>
          <div class="dp2-list" id="dp2-del-list"><div class="dp2-list-empty">No deleted messages captured yet.<br>Open a channel and wait.</div></div>
        </div>
        <div class="dp2-btn-row">
          <button class="dp2-btn dp2-btn-secondary" id="dp2-clear-log">Clear</button>
          <button class="dp2-btn dp2-btn-green"     id="dp2-export-log">📥 Export JSON</button>
        </div>
      </div>

      <!-- ═══ GHOST ═══ -->
      <div class="dp2-pane" id="dp2-pane-ghost">
        <div class="dp2-card">
          <div class="dp2-lbl">Ghost Ping Tracker <span id="dp2-ghost-cnt" style="color:#c97c6c"></span></div>
          <p style="font-size:11px;color:rgba(215,208,194,.3);font-weight:700;margin-bottom:8px">
            Detects @mentions deleted immediately — shows toast notification.
          </p>
          <div class="dp2-list" id="dp2-ghost-list"><div class="dp2-list-empty">No ghost pings detected.</div></div>
        </div>
        <div class="dp2-btn-row">
          <button class="dp2-btn dp2-btn-secondary" id="dp2-clear-ghost">Clear</button>
        </div>
      </div>

      <!-- ═══ EXPORT ═══ -->
      <div class="dp2-pane" id="dp2-pane-export">
        <div class="dp2-card">
          <div class="dp2-lbl">Export Channel Messages</div>
          <div class="dp2-field" style="margin-bottom:8px">
            <label>Channel ID</label>
            <div class="dp2-input-wrap dp2-export-input-wrap">
              <input class="dp2-input" id="dp2-exp-ch" placeholder="channel to export">
              <div class="dp2-export-token-status missing" id="dp2-exp-token-status" role="status" aria-live="polite" tabindex="0">
                <span class="dp2-token-icon" id="dp2-exp-token-icon" aria-hidden="true"></span>
              </div>
              <button class="dp2-inline-btn" id="dp2-exp-auto">AUTO</button>
            </div>
          </div>
          <div class="dp2-row" style="margin-bottom:8px">
            <div class="dp2-field">
              <label>Format</label>
              <select class="dp2-select" id="dp2-exp-fmt">
                <option value="html">HTML (pretty)</option>
                <option value="json">JSON (raw)</option>
                <option value="txt">TXT (plain)</option>
              </select>
            </div>
            <div class="dp2-field">
              <label>Limit</label>
              <input class="dp2-input" id="dp2-exp-lim" type="number" value="500" min="1" max="10000">
            </div>
          </div>
        </div>
        <div class="dp2-log" id="dp2-exp-log"></div>
        <div class="dp2-btn-row">
          <button class="dp2-btn dp2-btn-primary" id="dp2-exp-start">📦 Export</button>
        </div>
      </div>

      <!-- ═══ LOCAL DATA ═══ -->
      <div class="dp2-pane" id="dp2-pane-local">
        <div class="dp2-card">
          <div class="dp2-lbl">Local Data Package Import</div>
          <p style="font-size:11px;color:rgba(215,208,194,.3);font-weight:700;margin-bottom:8px">
            Import messages JSON/CSV files from Discord's official data package. Everything is processed locally in your browser.
          </p>
          <div class="dp2-field" style="margin-bottom:8px">
            <label>Extracted package folder (recommended)</label>
            <input class="dp2-input" id="dp2-local-dir" type="file" webkitdirectory multiple style="padding:6px">
          </div>
          <div class="dp2-field">
            <label>Or individual package files</label>
            <input class="dp2-input" id="dp2-local-files" type="file" multiple accept=".json,.csv,.txt" style="padding:6px">
          </div>
          <div class="dp2-warn" style="margin-top:8px">Local processing only. <a href="${DATA_PACKAGE_URL}" target="_blank" rel="noopener" style="color:#c59a6b">Request your data package</a>.</div>
        </div>
        <div class="dp2-card">
          <div class="dp2-lbl">Imported Messages <span id="dp2-local-cnt" style="color:#c59a6b"></span></div>
          <div class="dp2-field" style="margin-bottom:8px">
            <label>Filter</label>
            <input class="dp2-input" id="dp2-local-search" type="search" placeholder="Search author, channel or content">
          </div>
          <div id="dp2-local-status" style="font-size:10.5px;color:rgba(215,208,194,.4);font-weight:700;margin-bottom:6px"></div>
          <div class="dp2-list" id="dp2-local-list"><div class="dp2-list-empty">No messages imported yet.</div></div>
        </div>
        <div class="dp2-btn-row">
          <button class="dp2-btn dp2-btn-secondary" id="dp2-local-clear">Clear</button>
          <button class="dp2-btn dp2-btn-secondary" id="dp2-export-json" disabled>JSON</button>
          <button class="dp2-btn dp2-btn-secondary" id="dp2-export-html" disabled>HTML</button>
          <button class="dp2-btn dp2-btn-secondary" id="dp2-export-txt" disabled>TXT</button>
        </div>
      </div>

      <!-- ═══ TOKEN ═══ -->
      <div class="dp2-pane" id="dp2-pane-token">
        <div class="dp2-card">
          <div class="dp2-lbl">Your Token</div>
          <div class="dp2-field" style="margin-bottom:8px">
            <label>Token (hidden)</label>
            <input class="dp2-input" id="dp2-tok-disp" type="password" placeholder="not loaded" readonly>
          </div>
          <div class="dp2-btn-row" style="margin-bottom:8px">
            <button class="dp2-btn dp2-btn-secondary" id="dp2-tok-detect">🔍 Detect</button>
            <button class="dp2-btn dp2-btn-secondary" id="dp2-tok-copy">📋 Copy</button>
            <button class="dp2-btn dp2-btn-danger"    id="dp2-tok-clear">🗑 Clear</button>
          </div>
          <div class="dp2-warn">⚠ <strong>NEVER share your token.</strong> It gives full access to your account. If exposed — logout, change password, enable 2FA immediately.</div>
        </div>
        <div class="dp2-user-card" id="dp2-userinfo" style="color:rgba(215,208,194,.3);font-weight:700">
          Detect token to see account info.
        </div>
      </div>

      <!-- ═══ ABOUT ═══ -->
      <div class="dp2-pane" id="dp2-pane-about">
        <div class="dp2-about">
          <div class="dp2-about-logo">🛠️</div>
          <div class="dp2-about-title">Discord Plus+ V1</div>
          <div class="dp2-about-sub">v${VERSION} · The all-in-one Discord web toolkit</div>
          <ul class="dp2-feat-list">
            <li>Bulk Message Deleter — Discord API v10, smart rate-limit & retry</li>
            <li>Deleted Message Logger — real-time DOM capture, 500 msg buffer</li>
            <li>Ghost Ping Detector — auto-alert with toast notification</li>
            <li>Message Exporter — HTML / JSON / TXT download</li>
            <li>Automatic session capture — works in Firefox without DevTools</li>
            <li>Local data package import/export — HTML / JSON / TXT</li>
            <li>Draggable panel — tabbed UI, glassmorphism design</li>
            <li>Alt+D shortcut — toggle panel anytime</li>
            <li>100% local — zero external requests</li>
          </ul>
          <a class="dp2-community-btn" href="${COMMUNITY}" target="_blank" rel="noopener">
            💬 Join Community · discord.com/invite/gGXJVSyF8W
          </a>
          <div style="font-size:10px;color:rgba(215,208,194,.2);margin-top:10px;font-weight:700">
            ⚠ Self-bot actions may violate Discord TOS. Use at your own risk.<br>
            MIT License · Works with Tampermonkey & Violentmonkey
          </div>
        </div>
      </div>

    </div><!-- /body -->

    <!-- Footer -->
    <div class="dp2-foot">
      <div class="dp2-foot-txt">DISCORD++GOOD v${VERSION} by Engram · Alt+D to toggle</div>
    </div>
  `;

  document.body.appendChild(panel);
  return { panel, tog };
}


// ─── WIRE EVENTS ──────────────────────────────────────────────────────────────
// ─── WIRE EVENTS ──────────────────────────────────────────────────────────────
let accountLookupPromise = null;
let accountLookupToken = null;
let loadedAccountToken = null;

function renderTokenUserInfo(me) {
  const el = document.getElementById('dp2-userinfo');
  if (!el || !me) return;
  el.style.color = '';
  el.innerHTML = `
    <div style="color:#efe7d8;font-size:14px;font-weight:900;margin-bottom:6px">${esc(me.username)}<span style="color:rgba(215,208,194,.42)">#${esc(me.discriminator || '0')}</span></div>
    <div style="color:rgba(215,208,194,.55);margin-bottom:2px">ID: <span style="color:#c59a6b">${esc(me.id)}</span></div>
    <div style="color:rgba(215,208,194,.55);margin-bottom:2px">Email: <span style="color:#c59a6b">${esc(me.email || 'hidden')}</span></div>
    <div style="color:rgba(215,208,194,.5)">2FA: <span style="color:${me.mfa_enabled ? '#7d9b6f' : '#c94f46'}">${me.mfa_enabled ? 'Enabled ✓' : 'Disabled ✗'}</span></div>
  `;
}

function renderTokenError(err) {
  const el = document.getElementById('dp2-userinfo');
  if (!el) return;
  el.style.color = '';
  el.innerHTML = `<span style="color:#c94f46">${esc(err?.message || 'Could not load account info')}</span>`;
}

async function loadAccountInfo({ silent = false } = {}) {
  const tokenIn = document.getElementById('dp2-token');
  const token = S.token || tokenIn?.value.trim() || grabToken();
  if (!token) return null;
  if (accountLookupPromise && accountLookupToken === token) return accountLookupPromise;
  const lookupToken = token;
  accountLookupToken = token;
  S.token = token;
  accountLookupPromise = (async () => {
    try {
      const me = await getMe();
      if (S.token !== lookupToken) return null;
      S.account = me;
      loadedAccountToken = lookupToken;
      C?.setAccount({ id: me.id, username: me.username });
      const authorIn = document.getElementById('dp2-author');
      if (authorIn && !authorIn.value.trim()) authorIn.value = me.id;
      renderTokenUserInfo(me);
      if (!silent) appendLog(`Author: ${me.id} (${me.username})`, 'ok');
      return me;
    } catch (err) {
      if (S.token === lookupToken) renderTokenError(err);
      if (!silent) appendLog('Error: ' + (err?.message || 'Account lookup failed'), 'error');
      return null;
    } finally {
      accountLookupPromise = null;
    }
  })();
  return accountLookupPromise;
}

function showFloatingTooltip(anchor) {
  const text = anchor?.dataset?.tooltip;
  if (!text) return;
  let tip = document.getElementById('ddpg_floating_tooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.id = 'ddpg_floating_tooltip';
    tip.className = 'dp2-floating-tooltip';
    document.body.appendChild(tip);
  }
  tip.textContent = text;
  tip.style.display = 'block';
  const rect = anchor.getBoundingClientRect();
  const tipRect = tip.getBoundingClientRect();
  const margin = 8;
  let left = rect.right - tipRect.width;
  if (left < margin) left = margin;
  if (left + tipRect.width > innerWidth - margin) left = innerWidth - margin - tipRect.width;
  let top = rect.bottom + 8;
  if (top + tipRect.height > innerHeight - margin) top = Math.max(margin, rect.top - tipRect.height - 8);
  tip.style.left = `${Math.max(margin, left)}px`;
  tip.style.top = `${Math.max(margin, top)}px`;
}

function hideFloatingTooltip() {
  const tip = document.getElementById('ddpg_floating_tooltip');
  if (tip) tip.style.display = 'none';
}

function updateExportTokenHint() {
  const el = document.getElementById('dp2-exp-token-status');
  const icon = document.getElementById('dp2-exp-token-icon');
  if (!el || !icon) return;
  const token = (document.getElementById('dp2-token')?.value.trim()) || S.token || (C && C.token) || '';
  if (token) {
    el.classList.remove('missing');
    el.classList.add('ok');
    icon.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 12 10 18 20 6"/></svg>';
    const tip = 'Session token captured automatically.';
    el.dataset.tooltip = tip;
    el.setAttribute('aria-label', tip);
  } else {
    el.classList.remove('ok');
    el.classList.add('missing');
    icon.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 L22 20 H2 Z"/><line x1="12" y1="9" x2="12" y2="14"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg>';
    const tip = 'No session token captured yet. Wait a moment for automatic capture, or set it in the Delete tab.';
    el.dataset.tooltip = tip;
    el.setAttribute('aria-label', tip);
  }
}

function syncCapturedTokenToUi(snap, { forceInput = false } = {}) {
  if (!snap?.token) return false;
  const changed = S.token !== snap.token;
  S.token = snap.token;
  const tokenIn = document.getElementById('dp2-token');
  if (tokenIn && (forceInput || !tokenIn.value || changed || tokenIn.value === snap.token)) tokenIn.value = snap.token;
  const tokDisp = document.getElementById('dp2-tok-disp');
  if (tokDisp) tokDisp.value = snap.token;
  if (snap.account) {
    S.account = snap.account;
    const authorIn = document.getElementById('dp2-author');
    if (authorIn && !authorIn.value.trim()) authorIn.value = snap.account.id;
  }
  updateExportTokenHint();
  return true;
}

function autoCaptureOnOpen() {
  if (!C) return;
  C.resumeCapture();
  const snap = captureSession(window, document, C, { scanWebpackCache: true });
  syncCapturedTokenToUi(snap, { forceInput: false });

  const autoCh = getChannelId();
  const autoGuild = getGuildId();
  const chIn = document.getElementById('dp2-channel');
  const guildIn = document.getElementById('dp2-guild');
  const expChIn = document.getElementById('dp2-exp-ch');
  if (chIn && autoCh) chIn.value = autoCh;
  if (guildIn) guildIn.value = autoGuild || '';
  if (expChIn && autoCh) expChIn.value = autoCh;
  updateExportTokenHint();

  const token = snap.token || grabToken();
  if (token) {
    syncCapturedTokenToUi({ token, account: snap.account });
    if (snap.account && !document.querySelector('#dp2-author')?.value.trim()) {
      const authorIn = document.getElementById('dp2-author');
      if (authorIn) authorIn.value = snap.account.id;
    }
    if (loadedAccountToken !== token || !S.account) void loadAccountInfo({ silent: false });
  } else if (!S.token) {
    appendLog('Could not detect token automatically — use AUTO or paste manually', 'warn');
  }
  updateExportTokenHint();
}

function wire(panel, tog) {
  // Panel drag
  const hdr = panel.querySelector('.dp2-hdr');
  let drag = false, ox = 0, oy = 0, cx, cy;
  const vw = innerWidth, vh = innerHeight;
  cx = Math.max(8, vw - 390);
  cy = Math.max(8, vh - 620);
  panel.style.transform = `translate3d(${cx}px,${cy}px,0)`;

  hdr.addEventListener('pointerdown', e => {
    if (e.target.closest?.('button')) return;
    drag = true;
    panel.classList.add('dp2-dragging');
    const r = panel.getBoundingClientRect();
    ox = e.clientX - r.left;
    oy = e.clientY - r.top;
    try { hdr.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
  }, { passive: false });
  hdr.addEventListener('pointermove', e => {
    if (!drag) return;
    e.preventDefault();
    const maxX = innerWidth - panel.offsetWidth - 8;
    const maxY = innerHeight - panel.offsetHeight - 8;
    cx = Math.max(8, Math.min(maxX, e.clientX - ox));
    cy = Math.max(8, Math.min(maxY, e.clientY - oy));
    panel.style.transform = `translate3d(${cx}px,${cy}px,0)`;
  }, { passive: false });
  hdr.addEventListener('pointerup', () => { drag = false; panel.classList.remove('dp2-dragging'); });
  hdr.addEventListener('pointercancel', () => { drag = false; panel.classList.remove('dp2-dragging'); });

  // Repositionable floating DDPG toggle (restores legacy initial bottom/right position)
  const TOGGLE_POS_KEY = 'ddpg_toggle_pos_v1';
  let togDrag = false, togMoved = false, togOx = 0, togOy = 0, togStartX = 0, togStartY = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(TOGGLE_POS_KEY) || 'null');
    if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      tog.style.left = `${saved.x}px`;
      tog.style.top = `${saved.y}px`;
      tog.style.right = 'auto';
      tog.style.bottom = 'auto';
    }
  } catch (_) {}

  const clampToggle = () => {
    const rect = tog.getBoundingClientRect();
    const maxX = Math.max(0, innerWidth - rect.width);
    const maxY = Math.max(0, innerHeight - rect.height);
    const x = Math.max(0, Math.min(maxX, rect.left));
    const y = Math.max(0, Math.min(maxY, rect.top));
    tog.style.left = `${x}px`;
    tog.style.top = `${y}px`;
    tog.style.right = 'auto';
    tog.style.bottom = 'auto';
    return { x, y };
  };

  tog.addEventListener('pointerdown', e => {
    if (e.button != null && e.button !== 0) return;
    togDrag = true;
    togMoved = false;
    const r = tog.getBoundingClientRect();
    togOx = e.clientX - r.left;
    togOy = e.clientY - r.top;
    togStartX = e.clientX;
    togStartY = e.clientY;
    tog.classList.add('dp2-dragging');
    try { tog.setPointerCapture(e.pointerId); } catch (_) {}
  });
  tog.addEventListener('pointermove', e => {
    if (!togDrag) return;
    if (Math.abs(e.clientX - togStartX) > 3 || Math.abs(e.clientY - togStartY) > 3) togMoved = true;
    const rect = tog.getBoundingClientRect();
    const maxX = Math.max(0, innerWidth - rect.width);
    const maxY = Math.max(0, innerHeight - rect.height);
    tog.style.left = `${Math.max(0, Math.min(maxX, e.clientX - togOx))}px`;
    tog.style.top = `${Math.max(0, Math.min(maxY, e.clientY - togOy))}px`;
    tog.style.right = 'auto';
    tog.style.bottom = 'auto';
  });
  const endToggleDrag = () => {
    if (!togDrag) return;
    togDrag = false;
    tog.classList.remove('dp2-dragging');
    const pos = clampToggle();
    if (togMoved) {
      try { localStorage.setItem(TOGGLE_POS_KEY, JSON.stringify(pos)); } catch (_) {}
    }
  };
  tog.addEventListener('pointerup', endToggleDrag);
  tog.addEventListener('pointercancel', endToggleDrag);

  // Visibility / toggle
  let vis = false;
  const setVisible = show => {
    vis = show;
    panel.classList.toggle('dp2-show', vis);
    tog.classList.toggle('dp2-active', vis);
    if (vis) autoCaptureOnOpen();
    else hideFloatingTooltip();
  };
  tog.addEventListener('click', () => {
    if (togMoved) { togMoved = false; return; }
    setVisible(!vis);
  });

  panel.querySelector('#dp2-close').onclick = () => setVisible(false);

  // Tabs (scrollable horizontally with wheel/trackpad or scrollbar)
  const tabsEl = panel.querySelector('.dp2-tabs');
  tabsEl.addEventListener('wheel', e => {
    if (tabsEl.scrollWidth <= tabsEl.clientWidth) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (!delta) return;
    const previous = tabsEl.scrollLeft;
    tabsEl.scrollLeft += delta;
    if (tabsEl.scrollLeft !== previous) e.preventDefault();
  }, { passive: false });
  panel.querySelectorAll('.dp2-tab').forEach(tab => {
    tab.onclick = () => {
      panel.querySelectorAll('.dp2-tab').forEach(t => t.classList.remove('active'));
      panel.querySelectorAll('.dp2-pane').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      panel.querySelector(`#dp2-pane-${tab.dataset.tab}`).classList.add('active');
      try { tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (_) {}
      if (tab.dataset.tab === 'export') {
        const ch = getChannelId();
        const expCh = panel.querySelector('#dp2-exp-ch');
        if (ch && expCh) expCh.value = ch;
        updateExportTokenHint();
      }
      if (tab.dataset.tab === 'token') {
        const token = S.token || grabToken();
        if (token) {
          syncCapturedTokenToUi({ token, account: C?.account || S.account });
          if (loadedAccountToken !== token || !S.account) void loadAccountInfo({ silent: true });
        }
      }
    };
  });

  // Checkboxes
  panel.querySelectorAll('.dp2-chk').forEach(c => c.onclick = () => c.classList.toggle('on'));

  // Sliders
  const slider = panel.querySelector('#dp2-delay');
  const slLbl = panel.querySelector('#dp2-delay-lbl');
  slider.oninput = () => { slLbl.textContent = slider.value + 'ms'; };
  const fetchSlider = panel.querySelector('#dp2-fetch-delay');
  const fetchSlLbl = panel.querySelector('#dp2-fetch-delay-lbl');
  fetchSlider.oninput = () => { fetchSlLbl.textContent = fetchSlider.value + 'ms'; };

  // ── Delete tab ──
  const tokenIn = panel.querySelector('#dp2-token');
  tokenIn.addEventListener('input', updateExportTokenHint);
  const channelIn = panel.querySelector('#dp2-channel');
  const guildIn = panel.querySelector('#dp2-guild');
  const authorIn = panel.querySelector('#dp2-author');

  panel.querySelector('#dp2-auto-tok').onclick = () => {
    const t = grabToken();
    if (t) {
      S.token = t;
      tokenIn.value = t;
      syncCapturedTokenToUi({ token: t, account: C?.account || S.account }, { forceInput: true });
      appendLog('Token auto-detected ✓', 'ok');
      void loadAccountInfo({ silent: false });
    } else appendLog('Could not detect — paste manually', 'warn');
  };
  panel.querySelector('#dp2-auto-ch').onclick = () => {
    const ch = getChannelId();
    if (ch) { channelIn.value = ch; appendLog(`Channel: ${ch}`, 'ok'); }
    else appendLog('Navigate to a channel first', 'warn');
  };
  panel.querySelector('#dp2-auto-guild').onclick = () => {
    const g = getGuildId();
    if (g) { guildIn.value = g; appendLog(`Guild: ${g}`, 'ok'); }
    else appendLog('Not in a guild', 'warn');
  };
  panel.querySelector('#dp2-auto-me').onclick = async () => {
    const t = tokenIn.value.trim() || grabToken();
    if (!t) { appendLog('Set token first', 'warn'); return; }
    S.token = t;
    await loadAccountInfo({ silent: false });
  };

  panel.querySelector('#dp2-clear-btn').onclick = () => {
    if (S.delRunning) return;
    ['#dp2-token', '#dp2-channel', '#dp2-guild', '#dp2-author', '#dp2-content', '#dp2-from', '#dp2-to']
      .forEach(s => { const el = panel.querySelector(s); if (el) el.value = ''; });
    panel.querySelectorAll('.dp2-chk').forEach(c => c.classList.toggle('on', c.id === 'chk-edit'));
    panel.querySelector('#dp2-log').innerHTML = '';
    setStatus('');
    S.token = null;
    S.delCount = S.failCount = S.scanCount = 0;
    uiSync();
  };

  panel.querySelector('#dp2-stop-btn').onclick = () => { S.delStopped = true; };

  panel.querySelector('#dp2-start-btn').onclick = async () => {
    if (S.delRunning) return;
    const token = tokenIn.value.trim() || grabToken();
    const ch = channelIn.value.trim() || getChannelId();
    if (!token) { appendLog('Token required', 'error'); return; }
    if (!ch) { channelIn.classList.add('error'); appendLog('Channel ID required', 'error'); return; }
    if (channelIn.value.trim() !== ch) channelIn.value = ch;
    panel.querySelectorAll('.dp2-input').forEach(i => i.classList.remove('error'));
    S.token = token;
    if (C && !C.captureSuppressed) C.setToken(token, 'manual');
    toggleBtn('start', false);
    toggleBtn('stop', true);
    try {
      await runDelete({
        channelId: ch,
        authorId: authorIn.value.trim() || S.account?.id || null,
        guildId: guildIn.value.trim() || null,
        content: panel.querySelector('#dp2-content').value.trim() || null,
        minDate: panel.querySelector('#dp2-from').value ? new Date(panel.querySelector('#dp2-from').value + 'T00:00:00') : null,
        maxDate: panel.querySelector('#dp2-to').value ? new Date(panel.querySelector('#dp2-to').value + 'T23:59:59') : null,
        hasLink: panel.querySelector('#chk-link').classList.contains('on'),
        hasFile: panel.querySelector('#chk-file').classList.contains('on'),
        nsfw: panel.querySelector('#chk-nsfw').classList.contains('on'),
        pinned: panel.querySelector('#chk-pin').classList.contains('on'),
        editBeforeDelete: panel.querySelector('#chk-edit').classList.contains('on'),
        delayMs: parseInt(slider.value, 10) || 0,
        fetchDelayMs: parseInt(fetchSlider.value, 10) || 0,
      });
    } finally {
      toggleBtn('stop', false);
      toggleBtn('start', true);
    }
  };

  // ── Logger tab ──
  panel.querySelector('#dp2-clear-log').onclick = () => { S.deletedLog = []; renderLogList(); };
  panel.querySelector('#dp2-export-log').onclick = () => {
    downloadText('deleted-messages.json', JSON.stringify(S.deletedLog, null, 2), 'application/json');
  };

  // ── Ghost tab ──
  panel.querySelector('#dp2-clear-ghost').onclick = () => { S.ghostPings = []; renderGhostList(); };

  // ── Export tab ──
  panel.querySelector('#dp2-exp-auto').onclick = () => {
    const ch = getChannelId();
    if (ch) panel.querySelector('#dp2-exp-ch').value = ch;
  };
  panel.querySelector('#dp2-exp-start').onclick = async () => {
    const t = tokenIn.value.trim() || grabToken();
    if (!t) { showToast('Error', 'Set token in Delete tab first', '#c94f46'); return; }
    S.token = t;
    const ch = panel.querySelector('#dp2-exp-ch').value.trim() || getChannelId();
    const fmt = panel.querySelector('#dp2-exp-fmt').value;
    const lim = parseInt(panel.querySelector('#dp2-exp-lim').value, 10) || 500;
    if (!ch) { showToast('Error', 'Channel ID required', '#c94f46'); return; }
    panel.querySelector('#dp2-exp-ch').value = ch;
    await exportChannel(ch, fmt, lim, parseInt(fetchSlider.value, 10) || 0);
  };

  // ── Token tab ──
  panel.querySelector('#dp2-tok-detect').onclick = async () => {
    const t = grabToken();
    if (!t) { showToast('Error', 'Could not detect token', '#c94f46'); return; }
    S.token = t;
    syncCapturedTokenToUi({ token: t, account: C?.account || S.account }, { forceInput: true });
    await loadAccountInfo({ silent: false });
  };
  panel.querySelector('#dp2-tok-copy').onclick = () => {
    const t = S.token || panel.querySelector('#dp2-tok-disp').value;
    if (t) navigator.clipboard.writeText(t).then(() => showToast('Copied!', 'Token copied — keep it safe', '#6d875f'));
  };
  panel.querySelector('#dp2-tok-clear').onclick = () => {
    S.token = null;
    S.account = null;
    loadedAccountToken = null;
    tokenIn.value = '';
    panel.querySelector('#dp2-tok-disp').value = '';
    const ui = panel.querySelector('#dp2-userinfo');
    ui.textContent = 'Detect token to see account info.';
    ui.style.color = 'rgba(215,208,194,.45)';
    if (C) C.clearToken();
    updateExportTokenHint();
  };

  // ── Local data tab ──
  let importedMessages = [];
  const localDirInput = panel.querySelector('#dp2-local-dir');
  const localFilesInput = panel.querySelector('#dp2-local-files');
  const localSearchInput = panel.querySelector('#dp2-local-search');
  const localStatusEl = panel.querySelector('#dp2-local-status');
  const localListEl = panel.querySelector('#dp2-local-list');
  const localCntEl = panel.querySelector('#dp2-local-cnt');
  const exportButtons = {
    json: panel.querySelector('#dp2-export-json'),
    html: panel.querySelector('#dp2-export-html'),
    txt: panel.querySelector('#dp2-export-txt'),
  };

  const getFilteredLocal = () => {
    const query = localSearchInput.value.trim().toLowerCase();
    return importedMessages.filter(message => {
      if (!query) return true;
      return [message.author, message.authorId, message.channelName, message.channelId, message.content, message.id]
        .some(value => String(value || '').toLowerCase().includes(query));
    });
  };

  const renderLocal = (extraNote = '') => {
    const filtered = getFilteredLocal();
    const total = importedMessages.length;
    const channels = new Set(importedMessages.map(m => m.channelId).filter(Boolean)).size;
    if (localCntEl) localCntEl.textContent = `(${total})`;
    localStatusEl.textContent = total
      ? `Imported ${total} message(s) from ${channels} channel(s).${extraNote}`
      : `No messages imported yet.${extraNote}`;
    for (const button of Object.values(exportButtons)) button.disabled = !total;
    if (!filtered.length) {
      localListEl.innerHTML = '<div class="dp2-list-empty">No messages to show.</div>';
      return;
    }
    localListEl.innerHTML = filtered.slice(0, 100).map(message => `
      <div class="dp2-li">
        <div class="dp2-li-head">
          <span class="dp2-li-author">${esc(message.author)}</span>
          <span class="dp2-li-time">${esc(fmtTime(message.timestamp))}</span>
        </div>
        <div class="dp2-li-body">${esc(message.channelName || message.channelId || '')} · ${esc(String(message.content || '').slice(0, 300))}</div>
      </div>`).join('');
  };

  const handleLocalFiles = async input => {
    const files = [...(input.files || [])];
    if (!files.length) return;
    localStatusEl.textContent = 'Reading selected files locally…';
    try {
      const fileTexts = await Promise.all(files.map(async file => ({
        name: file.webkitRelativePath || file.name,
        text: await file.text(),
      })));
      const result = importPackageTexts(fileTexts);
      importedMessages = result.messages;
      const errorNote = result.errors.length ? ` Skipped ${result.errors.length} file(s): ${result.errors.join('; ')}` : '';
      renderLocal(errorNote);
    } catch (err) {
      localStatusEl.textContent = `Import error: ${err?.message || 'Could not read files'}`;
    } finally {
      input.value = '';
    }
  };

  localDirInput.addEventListener('change', () => handleLocalFiles(localDirInput));
  localFilesInput.addEventListener('change', () => handleLocalFiles(localFilesInput));
  localSearchInput.addEventListener('input', () => renderLocal());
  panel.querySelector('#dp2-local-clear').onclick = () => {
    importedMessages = [];
    renderLocal();
  };
  for (const [format, button] of Object.entries(exportButtons)) {
    button.addEventListener('click', () => {
      if (!importedMessages.length) return;
      try {
        const mime = format === 'json' ? 'application/json' : (format === 'html' ? 'text/html' : 'text/plain');
        const stamp = new Date().toISOString().slice(0, 10);
        downloadText(`discord-history-${stamp}.${format}`, formatExport(importedMessages, format), `${mime};charset=utf-8`);
      } catch (err) {
        localStatusEl.textContent = `Export error: ${err?.message || 'Export failed'}`;
      }
    });
  }
  renderLocal();

  // Alt+D shortcut
  document.addEventListener('keydown', e => {
    if (e.altKey && (e.key === 'd' || e.key === 'D')) {
      e.preventDefault();
      setVisible(!vis);
    }
  });

  // Keep captured token/account synchronized while panel is open
  if (C) {
    C.subscribe(snap => {
      if (snap.token) {
        syncCapturedTokenToUi(snap);
        if (loadedAccountToken !== snap.token) void loadAccountInfo({ silent: true });
      }
      if (snap.account) {
        S.account = snap.account;
        if (authorIn && !authorIn.value.trim()) authorIn.value = snap.account.id;
      }
    });
  }

  updateExportTokenHint();

  const exportTokenStatus = panel.querySelector('#dp2-exp-token-status');
  if (exportTokenStatus) {
    exportTokenStatus.addEventListener('mouseenter', () => showFloatingTooltip(exportTokenStatus));
    exportTokenStatus.addEventListener('mouseleave', hideFloatingTooltip);
    exportTokenStatus.addEventListener('focus', () => showFloatingTooltip(exportTokenStatus));
    exportTokenStatus.addEventListener('blur', hideFloatingTooltip);
  }
  window.addEventListener('resize', hideFloatingTooltip);

  // Auto-detect on load
  setTimeout(() => {
    const snap = captureSession(window, document, C, { scanWebpackCache: true });
    if (syncCapturedTokenToUi(snap) && loadedAccountToken !== snap.token) {
      void loadAccountInfo({ silent: true });
    }
  }, 1500);
}

// ─── BOOT ─────────────────────────────────────────────────────────────────────
function boot() {
  if (document.getElementById(PANEL_ID)) return;
  const { panel, tog } = buildPanel();
  wire(panel, tog);
  setTimeout(() => startLogger(), 2000);
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  C = createSessionStore();
  installCaptureHooks(window, C);
  const startBoot = () => setTimeout(boot, 1200);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startBoot, { once: true });
  else startBoot();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    VERSION,
    API,
    parseTokenValue,
    extractTokenFromStorage,
    extractAuthorizationToken,
    extractTokenFromGatewayPayload,
    extractLocationContext,
    scanWebpack,
    createSessionStore,
    installCaptureHooks,
    captureSession,
    DiscordApi,
    fetchCurrentUser,
    deleteOwnMessagesInChannel,
    requestSearchPage,
    flattenSearchMessages,
    parseMessageElementId,
    collectRemovedMessageElements,
    detectGhostPing,
    matchesMessageFilters,
    snowflakeFromDate,
    increasePacingDelay,
    applyJitter,
    parseCsv,
    normalizeMessageRecord,
    extractMessageArray,
    parseChannelIndex,
    importPackageTexts,
    formatExport,
  };
}
