// ==UserScript==
// @name              Discord Double Plus Good
// @name:vi           Discord Double Plus Good
// @name:zh-CN        Discord Double Plus Good
// @name:zh-TW        Discord Double Plus Good
// @name:ru           Discord Double Plus Good
// @name:ja           Discord Double Plus Good
// @name:ko           Discord Double Plus Good
// @name:es           Discord Double Plus Good
// @name:pt-BR        Discord Double Plus Good
// @name:fr           Discord Double Plus Good
// @name:de           Discord Double Plus Good
// @name:tr           Discord Double Plus Good
// @name:id           Discord Double Plus Good
// @name:pl           Discord Double Plus Good
// @name:th           Discord Double Plus Good
// @name:ar           Discord Double Plus Good

// @description       Bulk delete your messages in any channel or DM with fast search/history fallback, filters, overwrite-before-delete and a persistent per-channel Bulldozer. Smart pacing, jitter and retry. Log deleted messages, track all ghost pings, export history to HTML/JSON/TXT and auto-capture your session. All-in-One Discord web toolkit. No data collection or telemetry. Escape Big Brother!
// @description:vi    Xóa hàng loạt tin nhắn của bạn trong mọi kênh hoặc DM với tìm kiếm nhanh/hoàn nguyên lịch sử, bộ lọc, ghi đè trước khi xóa và Bulldozer lưu theo từng kênh. Nhịp độ thông minh, jitter và thử lại. Ghi log tin nhắn đã xóa, theo dõi mọi ghost ping, xuất lịch sử HTML/JSON/TXT và tự động lấy phiên. Bộ công cụ Discord web tất-cả-trong-một. Không thu thập dữ liệu hay telemetry. Escape Big Brother!
// @description:zh-CN 在任意频道或私聊中批量删除你的消息，支持快速搜索/历史回退、筛选、删除前覆写及按频道持久化的 Bulldozer。智能限速、抖动与重试。记录已删消息、追踪全部 Ghost Ping、导出 HTML/JSON/TXT 历史并自动捕获会话。全能 Discord 网页工具包。无数据收集或遥测。Escape Big Brother!
// @description:ru    Массовое удаление ваших сообщений в любом канале или ЛС: быстрый поиск с откатом к истории, фильтры, перезапись перед удалением и постоянный по каналам Bulldozer. Умная пауза, джиттер и повторы. Лог удалённых, все ghost ping, экспорт HTML/JSON/TXT и авто-захват сессии. Универсальный веб-инструмент Discord. Без сбора данных и телеметрии. Escape Big Brother!
// @description:ja    あらゆるチャンネル・DMのメッセージを一括削除。高速検索/履歴フォールバック、フィルター、削除前上書き、チャンネル別に保存されるBulldozerに対応。スマートな間隔調整・ジッター・リトライ。削除ログ、全Ghost Ping追跡、HTML/JSON/TXTエクスポート、セッション自動取得。オールインワンDiscordウェブツールキット。データ収集・テレメトリなし。Escape Big Brother!
// @description:ko    모든 채널/DM 메시지 일괄 삭제 — 빠른 검색/기록 폴백, 필터, 삭제 전 덮어쓰기, 채널별 영구 Bulldozer. 스마트 페이싱·지터·재시도. 삭제 기록, 모든 Ghost Ping 추적, HTML/JSON/TXT 내보내기, 세션 자동 캡처. 올인원 Discord 웹 툴킷. 데이터 수집·텔레메트리 없음. Escape Big Brother!
// @description:zh-TW 在任意頻道或私聊中批次刪除你的訊息，支援快速搜尋/歷史回退、篩選、刪除前覆寫及依頻道保存的 Bulldozer。智慧限速、抖動與重試。記錄已刪訊息、追蹤所有 Ghost Ping、匯出 HTML/JSON/TXT 歷史並自動擷取工作階段。全方位 Discord 網頁工具包。無資料收集或遙測。Escape Big Brother!
// @description:es    Elimina en masa tus mensajes en cualquier canal o DM con búsqueda rápida/retorno al historial, filtros, sobrescritura antes de borrar y Bulldozer persistente por canal. Ritmo inteligente, jitter y reintentos. Registra borrados, rastrea todos los ghost pings, exporta a HTML/JSON/TXT y captura la sesión automáticamente. Kit web todo-en-uno para Discord. Sin recolección de datos ni telemetría. ¡Escape Big Brother!
// @description:pt-BR Exclua em massa suas mensagens em qualquer canal ou DM com busca rápida/fallback de histórico, filtros, sobrescrita antes de excluir e Bulldozer persistente por canal. Ritmo inteligente, jitter e tentativas. Registre exclusões, rastreie todos os ghost pings, exporte em HTML/JSON/TXT e capture a sessão automaticamente. Kit web tudo-em-um para Discord. Sem coleta de dados ou telemetria. Escape Big Brother!
// @description:fr    Supprimez en masse vos messages dans tout salon ou DM : recherche rapide/repli sur l'historique, filtres, écrasement avant suppression et Bulldozer persistant par salon. Cadence intelligente, jitter et nouvelles tentatives. Journal des suppressions, suivi de tous les ghost pings, export HTML/JSON/TXT et capture automatique de session. Boîte à outils web tout-en-un Discord. Aucune collecte de données ni télémétrie. Escape Big Brother !
// @description:de    Massenlöschung deiner Nachrichten in jedem Kanal oder DM: schnelle Suche/Verlaufs-Fallback, Filter, Überschreiben vor dem Löschen und kanalbezogener persistenter Bulldozer. Intelligentes Pacing, Jitter und Wiederholungen. Löschprotokoll, alle Ghost Pings, HTML/JSON/TXT-Export und automatische Sitzungserfassung. All-in-One-Discord-Web-Toolkit. Keine Datenerfassung oder Telemetrie. Escape Big Brother!
// @description:tr    Herhangi bir kanal veya DM'deki mesajlarınızı toplu silin: hızlı arama/geçmiş yedeği, filtreler, silmeden önce üzerine yazma ve kanal başına kalıcı Bulldozer. Akıllı zamanlama, jitter ve yeniden deneme. Silinen kayıtları, tüm ghost ping'leri izleyin, HTML/JSON/TXT dışa aktarın ve oturumu otomatik yakalayın. Hepsi bir arada Discord web araç seti. Veri toplama veya telemetri yok. Escape Big Brother!
// @description:id    Hapus massal pesan Anda di channel atau DM mana pun dengan pencarian cepat/fallback riwayat, filter, timpa sebelum hapus, dan Bulldozer permanen per channel. Pacing cerdas, jitter, dan percobaan ulang. Catat penghapusan, lacak semua ghost ping, ekspor riwayat HTML/JSON/TXT, tangkap sesi otomatis. Tool web Discord serba-ada. Tanpa pengumpulan data atau telemetri. Escape Big Brother!
// @description:pl    Masowe usuwanie Twoich wiadomości na dowolnym kanale lub DM: szybkie wyszukiwanie/fallback historii, filtry, nadpisywanie przed usunięciem i trwały Bulldozer per kanał. Inteligentne tempo, jitter i ponowienia. Rejestr usunięć, wszystkie ghost pingi, eksport HTML/JSON/TXT i automatyczne przechwytywanie sesji. Wszechstronny zestaw narzędzi web Discord. Brak zbierania danych i telemetrii. Escape Big Brother!
// @description:th    ลบข้อความทั้งหมดของคุณในช่องหรือ DM ใดก็ได้ พร้อมค้นหาด่วน/สำรองประวัติ ตัวกรอง เขียนทับก่อนลบ และ Bulldozer แบบถาวรแยกตามช่อง ปรับจังหวะอัจฉริยะ jitter และลองใหม่ บันทึกการลบ ติดตาม ghost ping ทั้งหมด ส่งออก HTML/JSON/TXT และจับเซสชันอัตโนมัติ ชุดเครื่องมือเว็บ Discord ครบจบในตัว ไม่เก็บข้อมูลหรือ telemetry Escape Big Brother!
// @description:ar    احذف رسائلك بشكل جماعي في أي قناة أو DM مع بحث سريع/رجوع إلى السجل، فلاتر، الكتابة فوق قبل الحذف، وBulldozer دائم لكل قناة. تنظيم ذكي، jitter وإعادة محاولة. سجّل المحذوف، تتبّع كل Ghost Pings، صدّر HTML/JSON/TXT والتقط الجلسة تلقائيًا. مجموعة أدوات ويب Discord شاملة. بلا جمع بيانات أو تتبّع. Escape Big Brother!


// @namespace          https://github.com/realrandolph/Discord-Double-Plus-Good
// @version            3.5.3
// @author             Engram
// @license            MIT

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
const VERSION        = '3.5.3';
const API            = 'https://discord.com/api/v10';
const DISCORD_EPOCH  = 1420070400000n;
const MAX_RETRIES    = 5;
const PANEL_ID       = 'dp2_panel';
const TOGGLE_ID      = 'dp2_toggle';
const DELETE_STOP_KINDS = new Set(['auth', 'permission', 'security', 'rate_limit', 'network', 'server']);
const EDIT_BEFORE_DELETE_TEXT = 'We have always been at war with Eastasia.\nSaved from Big Brother by Discord Double Plus Good, Greasy Fork and Violentmonkey.';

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
  selfDeletedIds: new Map(),
};

let C = null;
const autoFilledFields = { channel: null, guild: null, exportChannel: null };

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

function parseBulldozeDuration(input) {
  const raw = String(input ?? '').trim().toLowerCase().replace(/\s+/g, '');
  if (!raw) return null;
  if (/^\d+(?:\.\d+)?$/.test(raw)) {
    const minutes = Number(raw);
    return Number.isFinite(minutes) && minutes > 0 ? Math.floor(minutes * 60000) : null;
  }
  const units = { h: 3600000, m: 60000, s: 1000 };
  const re = /(\d+(?:\.\d+)?)([hms])/g;
  let match;
  let consumed = 0;
  let total = 0;
  let found = false;
  while ((match = re.exec(raw))) {
    if (match.index !== consumed) return null;
    consumed = re.lastIndex;
    const value = Number(match[1]);
    if (!Number.isFinite(value) || value < 0) return null;
    total += value * units[match[2]];
    found = true;
  }
  if (!found || consumed !== raw.length || total <= 0) return null;
  return Math.floor(total);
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
  editDelayMs = null,
  jitterMs = 0,
  editBeforeDelete = true,
  sleepImpl = sleep,
  onProgress,
  shouldStop,
}) {
  const isStopped = () => typeof shouldStop === 'function' && shouldStop();
  const resolveMs = value => (typeof value === 'function' ? value() : value);
  const messagePath = message => `/channels/${encodeURIComponent(channelId)}/messages/${encodeURIComponent(message.id)}`;
  let lastMutationAt = 0;
  let lastMutationType = null;

  const paceBeforeMutation = async () => {
    if (!lastMutationAt) return;
    const baseDelay = lastMutationType === 'edit' ? resolveMs(editDelayMs ?? delayMs) : resolveMs(delayMs);
    const targetSpacing = applyJitter(baseDelay, jitterMs);
    const elapsed = Date.now() - lastMutationAt;
    const wait = Math.max(0, targetSpacing - elapsed);
    if (wait > 0) await sleepImpl(wait);
  };
  const markMutationDone = type => { lastMutationAt = Date.now(); lastMutationType = type; };

  for (const message of messages) {
    if (isStopped()) {
      result.stopped = true;
      result.stopReason = { kind: 'cancelled', error: 'Stopped by user' };
      return false;
    }
    result.attempted++;

    if (editBeforeDelete && String(message.content ?? '') !== EDIT_BEFORE_DELETE_TEXT) {
      await paceBeforeMutation();
      const edit = await api.request(messagePath(message), {
        method: 'PATCH',
        body: { content: EDIT_BEFORE_DELETE_TEXT },
      });
      markMutationDone('edit');
      if (edit.ok) {
        if (onProgress) onProgress({ type: 'edited', message, progress: result });
      } else if (DELETE_STOP_KINDS.has(edit.kind)) {
        result.failed++;
        result.failures.push({ id: message.id, kind: edit.kind, status: edit.status, error: edit.error, phase: 'edit' });
        if (onProgress) onProgress({ type: 'failed', message, result: edit, progress: result });
        result.stopped = true;
        result.stopReason = { kind: edit.kind, status: edit.status, error: edit.error };
        return false;
      } else if (Number(edit.status) === 404) {
        result.failed++;
        result.failures.push({ id: message.id, kind: edit.kind, status: edit.status, error: edit.error, phase: 'edit' });
        if (onProgress) onProgress({ type: 'failed', message, result: edit, progress: result });
        continue;
      } else {
        if (onProgress) onProgress({ type: 'edit-failed', message, result: edit, progress: result });
      }
    }

    await paceBeforeMutation();
    const del = await api.request(messagePath(message), { method: 'DELETE' });
    markMutationDone('delete');
    if (del.ok) {
      result.deleted++;
      if (S?.selfDeletedIds) {
        S.selfDeletedIds.set(String(message.id), Date.now());
        if (S.selfDeletedIds.size > 5000) {
          const cutoff = Date.now() - 60000;
          for (const [id, timestamp] of S.selfDeletedIds) {
            if (timestamp < cutoff) S.selfDeletedIds.delete(id);
          }
        }
      }
      if (onProgress) onProgress({ type: 'deleted', message, progress: result });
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
  editDelayMs,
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
      editDelayMs,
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
  editDelayMs,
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
      editDelayMs,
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
  editDelayMs = null,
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
      editDelayMs,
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
    editDelayMs,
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
  let completedSuccessfully = false;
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
      editMs: opts.editDelayMs || 2500,
      fetchMs: opts.fetchDelayMs || 0,
      searchMs: opts.fetchDelayMs || 0,
    };
    const slowDownOnRateLimit = () => {
      pacing.deleteMs = increasePacingDelay(pacing.deleteMs, 250, 5000);
      pacing.editMs = increasePacingDelay(pacing.editMs, 250, 5000);
      pacing.fetchMs = increasePacingDelay(pacing.fetchMs, 250, 5000);
      pacing.searchMs = increasePacingDelay(pacing.searchMs, 250, 5000);
      updatePacingSliders(pacing);
      appendLog(`⏳ Rate limit hit — increasing delays to edit ${pacing.editMs}ms, delete ${pacing.deleteMs}ms, fetch/search ${pacing.fetchMs}ms`, 'warn');
    };
    const api = makeApi({ onRateLimit: slowDownOnRateLimit });
    const urlChannelId = getChannelId();
    const urlGuildId = getGuildId();
    let searchGuildId = opts.guildId || null;
    if (searchGuildId && urlGuildId && String(searchGuildId) === String(urlGuildId) &&
        (!urlChannelId || String(opts.channelId) !== String(urlChannelId))) {
      searchGuildId = null;
    }
    if (!searchGuildId && urlChannelId && String(opts.channelId) === String(urlChannelId)) {
      searchGuildId = urlGuildId;
    }
    const result = await deleteOwnMessagesInChannel({
      api,
      channelId: opts.channelId,
      guildId: searchGuildId,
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
      editDelayMs: () => pacing.editMs,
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
          appendLog(`✎ Edited ${event.message.id}`, 'info');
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
        if (typeof updateExportTokenHint === 'function') updateExportTokenHint();
      }
    } else {
      completedSuccessfully = true;
      appendLog(`✅ Done! Deleted: ${result.deleted} | Failed: ${result.failed} | Scanned: ${result.scanned}`, 'brand');
    }
  } catch (err) {
    S.failCount++;
    uiSync();
    appendLog(`Delete error: ${err?.message || 'Unknown error'}`, 'error');
    if (err?.kind === 'auth' || err?.kind === 'security') {
      S.token = null;
      S.account = null;
      loadedAccountToken = null;
      const tokenInput = document.getElementById('dp2-token');
      const tokenDisp = document.getElementById('dp2-tok-disp');
      if (tokenInput) tokenInput.value = '';
      if (tokenDisp) tokenDisp.value = '';
      if (C) C.clearToken();
      if (typeof updateExportTokenHint === 'function') updateExportTokenHint();
    }
  } finally {
    S.delRunning = false;
    setStatus(S.delStopped || !completedSuccessfully ? '' : 'done');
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
  if (!msgEl) return { mentionTexts: [], mentionIds: [] };
  let contentEl = null;
  try { contentEl = msgEl.querySelector?.('[id^="message-content-"]') || null; } catch (_) {}
  const scope = contentEl || msgEl;
  if (typeof scope.querySelectorAll !== 'function') return { mentionTexts: [], mentionIds: [] };
  let elements = [];
  try {
    elements = [...scope.querySelectorAll('[class*="mention"], [data-mention-id]')];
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
  if (mentionIds.some(value => String(value).trim().length > 0)) return true;
  if (mentionTexts.some(value => /^@\S/.test(String(value).trim()))) return true;
  if (/(?:^|\s)@(everyone|here)\b/i.test(String(content || ''))) return true;
  return false;
}

function startLogger() {
  const pending = new Set();
  const recorded = new Set();
  const verificationQueue = [];
  let verificationRunning = false;
  let verifierApi = null;
  let lastVerificationAt = 0;

  const markRecorded = key => {
    if (recorded.has(key)) return false;
    recorded.add(key);
    if (recorded.size > 5000) recorded.delete(recorded.values().next().value);
    return true;
  };

  const isMessageStillInDom = (elementId, messageId) => {
    if (elementId && document.getElementById(elementId)) return true;
    if (messageId && /^\d+$/.test(String(messageId))) {
      try {
        if (document.querySelector(`[id^="chat-messages-"][id$="-${messageId}"]`)) return true;
      } catch (_) {}
    }
    return false;
  };

  const recordEntry = item => {
    if (!markRecorded(item.dedupeKey)) return;
    const entry = { id: item.elementId, content: item.content, author: item.author, channel: item.channelId, time: Date.now() };
    S.deletedLog.unshift(entry);
    if (S.deletedLog.length > 500) S.deletedLog.pop();
    renderLogList();

    if (item.isGhostCandidate) {
      S.ghostPings.unshift({ author: item.author, channel: String(item.channelId || ''), content: item.content, time: entry.time });
      if (S.ghostPings.length > 200) S.ghostPings.pop();
      renderGhostList();
      showToast(`👻 Ghost ping by ${item.author}`, item.content.slice(0, 80), '#7a2f2f');
    }
  };

  const getVerifierApi = token => {
    if (!verifierApi || verifierApi.token !== token) {
      verifierApi = new DiscordApi({ token });
    }
    return verifierApi;
  };

  const processVerificationQueue = async () => {
    if (verificationRunning) return;
    verificationRunning = true;
    try {
      while (verificationQueue.length) {
        const item = verificationQueue.shift();
        const currentChannel = getChannelId() || location.pathname.split('/').pop();
        if (item.channelId && currentChannel && String(item.channelId) !== String(currentChannel)) continue;
        if (isMessageStillInDom(item.elementId, item.messageId)) continue;

        const wait = applyJitter(300, 150);
        if (lastVerificationAt > 0) await sleep(wait);
        lastVerificationAt = Date.now();

        let exists = null;
        const token = S.token || (C && C.token) || null;
        if (token && item.channelId && item.messageId) {
          try {
            const res = await getVerifierApi(token).request(
              `/channels/${encodeURIComponent(item.channelId)}/messages/${encodeURIComponent(item.messageId)}`,
            );
            if (res.ok) exists = true;
            else if (res.kind === 'request' && Number(res.status) === 404) exists = false;
          } catch (_) {}
        }
        if (exists !== false) continue; // only record when server confirms 404 (ignore exists/unknown/API errors)
        recordEntry(item);
      }
    } finally {
      verificationRunning = false;
    }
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
          const currentChannelAtRemoval = getChannelId() || location.pathname.split('/').pop();
          if (channelId && currentChannelAtRemoval && String(channelId) !== String(currentChannelAtRemoval)) continue;
          const dedupeKey = `${channelId || ''}:${messageId}`;
          if (pending.has(dedupeKey) || recorded.has(dedupeKey)) continue;
          pending.add(dedupeKey);

          const mentionInfo = extractMentionInfo(msgEl);
          const isGhostCandidate = detectGhostPing({
            content,
            mentionTexts: mentionInfo.mentionTexts,
            mentionIds: mentionInfo.mentionIds,
          });
          const item = {
            dedupeKey,
            elementId: msgEl.id,
            messageId,
            channelId,
            content,
            author,
            isGhostCandidate,
          };

          // Wait briefly so DOM re-renders/edits and channel navigation are not
          // mistaken for deleted messages before verification.
          setTimeout(() => {
            pending.delete(dedupeKey);
            const currentChannel = getChannelId() || location.pathname.split('/').pop();
            if (channelId && currentChannel && String(channelId) !== String(currentChannel)) return;
            if (isMessageStillInDom(item.elementId, item.messageId)) return;

            if (S.selfDeletedIds?.has(String(messageId))) {
              S.selfDeletedIds.delete(String(messageId));
              recordEntry(item);
              return;
            }

            const token = S.token || (C && C.token) || null;
            if (!token) {
              recordEntry(item);
              return;
            }
            verificationQueue.push(item);
            void processVerificationQueue();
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
      updatePacingSliders({ fetchMs: currentFetchDelay });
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
    if (!Array.isArray(d)) {
      appendLog('Export error: unexpected response from Discord', 'error');
      break;
    }
    if (!d.length) break;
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
function updatePacingSliders({ deleteMs, editMs, fetchMs } = {}) {
  if (typeof document === 'undefined') return;
  const sync = (sliderId, labelId, value) => {
    if (value == null || !Number.isFinite(Number(value))) return;
    const slider = document.getElementById(sliderId);
    if (!slider) return;
    const min = Number(slider.min) || 0;
    const max = Number(slider.max) || 5000;
    const clamped = Math.min(max, Math.max(min, Math.round(Number(value))));
    slider.value = String(clamped);
    const label = document.getElementById(labelId);
    if (label) label.textContent = `${clamped}ms`;
  };
  sync('dp2-delay', 'dp2-delay-lbl', deleteMs);
  sync('dp2-edit-delay', 'dp2-edit-delay-lbl', editMs);
  sync('dp2-fetch-delay', 'dp2-fetch-delay-lbl', fetchMs);
}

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
.dp2-bulldoze-help {
  display:inline-flex; align-items:center; justify-content:center;
  width:14px; height:14px; margin-left:5px; border-radius:50%;
  border:1px solid rgba(215,208,194,.3); color:rgba(215,208,194,.6);
  font-size:9px; font-weight:900; cursor:help; vertical-align:middle;
}
.dp2-bulldoze-help:hover, .dp2-bulldoze-help:focus { border-color:#c59a6b; color:#c59a6b; outline:none; }
.dp2-bulldoze-check {
  display:flex; align-items:center; gap:8px;
  background:rgba(215,208,194,.05); border:1px solid rgba(215,208,194,.08);
  border-radius:10px; padding:8px 10px; cursor:pointer;
  font-size:11.5px; font-weight:700; color:rgba(215,208,194,.55);
  transition:border-color .15s, background .15s, color .15s;
}
.dp2-bulldoze-check:hover { border-color:rgba(215,208,194,.15); }
.dp2-bulldoze-check.on { border-color:#7a2a2a44; background:rgba(122,42,42,.1); color:#d7d0c2; }
.dp2-bulldoze-check input[type="checkbox"] {
  accent-color:#7a2a2a; width:15px; height:15px; margin:0; cursor:pointer; flex:0 0 auto;
}
.dp2-bulldoze-check input[type="checkbox"]:disabled { cursor:not-allowed; opacity:.45; }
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
  tog.title = 'D++G — drag to reposition';
  const togIcon = document.createElement('span');
  togIcon.className = 'dp2-tog-icon';
  togIcon.textContent = 'D++G';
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
            <div class="dp2-chk on" id="chk-edit"><div class="dp2-chk-box"></div><span class="dp2-chk-lbl">Overwrite before delete</span></div>
          </div>
        </div>

        <div class="dp2-card">
          <div class="dp2-lbl">🚜 Bulldozer <span id="dp2-bulldoze-state" style="margin-left:6px;color:rgba(215,208,194,.35);font-weight:700;text-transform:none;letter-spacing:0">off</span></div>
          <div class="dp2-field" style="margin-bottom:8px">
            <label title="Format: ##h##m##s (e.g. 1h30m, 45s). A bare number is treated as minutes.">Delete my messages older than <span class="dp2-bulldoze-help" id="dp2-bulldoze-help" tabindex="0" data-tooltip="Format: ##h##m##s (e.g. 1h30m, 45s). A bare number is treated as minutes.">?</span></label>
            <input class="dp2-input" id="dp2-bulldoze-age" type="text" placeholder="e.g. 30m, 2h30m, 45s, or 30" title="Format: ##h##m##s (e.g. 1h30m, 45s). A bare number is treated as minutes." autocomplete="off" spellcheck="false">
          </div>
          <label class="dp2-bulldoze-check" id="dp2-bulldoze-check">
            <input type="checkbox" id="dp2-bulldoze-enabled">
            <span>Enable Bulldozer for this channel</span>
          </label>
          <div id="dp2-bulldoze-status" style="font-size:10.5px;color:rgba(215,208,194,.45);font-weight:700;line-height:1.5"></div>
        </div>

        <div class="dp2-card">
          <div class="dp2-lbl">Request pacing <span id="dp2-status-lbl" style="margin-left:6px;font-size:9px;color:rgba(215,208,194,.3)"><span class="dp2-status-dot" id="dp2-sdot"></span>Idle</span></div>
          <div class="dp2-slider-row">
            <span class="dp2-slider-name">Delete</span>
            <input class="dp2-slider" id="dp2-delay" type="range" min="300" max="5000" value="1000" step="50">
            <span class="dp2-slider-val" id="dp2-delay-lbl">1000ms</span>
          </div>
          <div class="dp2-slider-row" style="margin-top:8px">
            <span class="dp2-slider-name">Edit</span>
            <input class="dp2-slider" id="dp2-edit-delay" type="range" min="300" max="5000" value="2500" step="50">
            <span class="dp2-slider-val" id="dp2-edit-delay-lbl">2500ms</span>
          </div>
          <div class="dp2-slider-row" style="margin-top:8px">
            <span class="dp2-slider-name">Fetch/Search</span>
            <input class="dp2-slider" id="dp2-fetch-delay" type="range" min="100" max="5000" value="1000" step="50">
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
          <div class="dp2-about-title">DISCORD++GOOD</div>
          <div class="dp2-about-sub">v${VERSION} · by Engram</div>
          <ul class="dp2-feat-list">
            <li>Bulk delete — filters, search fallback, pacing</li>
            <li>Deleted-message logger, ghost pings, exports</li>
            <li>Automatic session capture — no DevTools needed</li>
            <li>Draggable panel · Alt+D toggle · 100% local</li>
          </ul>
          <div style="font-size:10px;color:rgba(215,208,194,.3);margin-top:10px;font-weight:700">
            ⚠ Use at your own risk.<br>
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
      const previousAccountId = S.account?.id ? String(S.account.id) : null;
      const me = await getMe();
      if (S.token !== lookupToken) return null;
      S.account = me;
      loadedAccountToken = lookupToken;
      C?.setAccount({ id: me.id, username: me.username });
      const authorIn = document.getElementById('dp2-author');
      if (authorIn && (!authorIn.value.trim() || authorIn.value.trim() === previousAccountId)) authorIn.value = me.id;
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

function setSessionToken(token, source = 'manual') {
  const normalized = parseTokenValue(token);
  if (!normalized) return false;
  const previousAccountId = S.account?.id ? String(S.account.id) : null;
  const changed = S.token !== normalized;
  S.token = normalized;
  if (changed) {
    S.account = null;
    loadedAccountToken = null;
    const authorIn = document.getElementById('dp2-author');
    if (authorIn && authorIn.value.trim() && authorIn.value.trim() === previousAccountId) authorIn.value = '';
  }
  if (C) {
    C.resumeCapture();
    C.setToken(normalized, source);
  }
  const tokenIn = document.getElementById('dp2-token');
  if (tokenIn) tokenIn.value = normalized;
  const tokDisp = document.getElementById('dp2-tok-disp');
  if (tokDisp) tokDisp.value = normalized;
  updateExportTokenHint();
  return true;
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

function autoFillField(elementId, autoValue, key) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const current = el.value.trim();
  if (!autoValue) {
    if (current && current === autoFilledFields[key]) {
      el.value = '';
      autoFilledFields[key] = null;
    }
    return;
  }
  if (!current || current === autoFilledFields[key]) {
    el.value = autoValue;
    autoFilledFields[key] = autoValue;
  }
}

function autoCaptureOnOpen() {
  if (!C) return;
  C.resumeCapture();
  const snap = captureSession(window, document, C, { scanWebpackCache: true });
  syncCapturedTokenToUi(snap, { forceInput: false });

  const autoCh = getChannelId();
  const autoGuild = getGuildId();
  autoFillField('dp2-channel', autoCh, 'channel');
  autoFillField('dp2-guild', autoGuild, 'guild');
  autoFillField('dp2-exp-ch', autoCh, 'exportChannel');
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

  // Repositionable floating D++G toggle (restores legacy initial bottom/right position)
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
        autoFillField('dp2-exp-ch', getChannelId(), 'exportChannel');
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
  const editSlider = panel.querySelector('#dp2-edit-delay');
  const editSlLbl = panel.querySelector('#dp2-edit-delay-lbl');
  editSlider.oninput = () => { editSlLbl.textContent = editSlider.value + 'ms'; };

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
    setSessionToken(t, 'manual');
    await loadAccountInfo({ silent: false });
  };

  // ── Bulldozer (per-channel persistent checkbox) ──
  const BULLDOZE_INTERVAL_MS = 30000;
  const BULLDOZE_INTERVAL_JITTER_MS = 5000;
  const BULLDOZE_EDIT_DELAY_MS = 3000;
  const BULLDOZER_SETTINGS_KEY = 'ddpg_bulldozer_channels_v1';
  const bulldozeAgeIn = panel.querySelector('#dp2-bulldoze-age');
  const bulldozeEnabledCheck = panel.querySelector('#dp2-bulldoze-enabled');
  const bulldozeCheckWrap = panel.querySelector('#dp2-bulldoze-check');
  const bulldozeStateEl = panel.querySelector('#dp2-bulldoze-state');
  const bulldozeStatusEl = panel.querySelector('#dp2-bulldoze-status');
  const bulldozeHelpEl = panel.querySelector('#dp2-bulldoze-help');
  let bulldozeRunning = false;
  let bulldozeStop = false;
  let bulldozeChannelId = null;
  let bulldozeDurationMs = 0;
  let bulldozeLabel = '';
  let bulldozeUiChannel = '';

  const loadBulldozerSettings = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(BULLDOZER_SETTINGS_KEY) || '{}');
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (_) {
      return {};
    }
  };
  const saveBulldozerSettings = all => {
    try { localStorage.setItem(BULLDOZER_SETTINGS_KEY, JSON.stringify(all)); } catch (_) {}
  };
  const getBulldozerChannelSetting = channelId => {
    const all = loadBulldozerSettings();
    const entry = all[String(channelId)];
    return entry && typeof entry === 'object' ? entry : {};
  };
  const setBulldozerChannelSetting = (channelId, patch) => {
    const all = loadBulldozerSettings();
    const key = String(channelId);
    all[key] = { ...(all[key] && typeof all[key] === 'object' ? all[key] : {}), ...patch };
    saveBulldozerSettings(all);
  };

  const updateBulldozeUi = () => {
    const checked = Boolean(bulldozeEnabledCheck?.checked);
    if (bulldozeStateEl) bulldozeStateEl.textContent = checked ? `ON · channel ${bulldozeChannelId || getChannelId() || ''}` : 'off';
    if (bulldozeCheckWrap) bulldozeCheckWrap.classList.toggle('on', checked);
  };

  const isBoundChannelCurrent = () => String(getChannelId() || '') === String(bulldozeChannelId || '');

  const disableBulldozerForChannel = (channelId, message) => {
    if (!channelId) return;
    setBulldozerChannelSetting(channelId, { enabled: false });
    if (String(getChannelId() || '') === String(channelId) && bulldozeEnabledCheck) {
      bulldozeEnabledCheck.checked = false;
    }
    if (bulldozeStatusEl && message) bulldozeStatusEl.textContent = message;
    updateBulldozeUi();
  };

  const runBulldozeLoop = async () => {
    const loopChannelId = String(bulldozeChannelId);
    let totalScanned = 0;
    let totalDeleted = 0;
    let totalFailed = 0;
    let stopMessage = '';
    try {
      while (!bulldozeStop) {
        if (!isBoundChannelCurrent()) {
          stopMessage = 'Paused: channel changed.';
          break;
        }

        let token = tokenIn.value.trim() || S.token || null;
        if (!token) token = grabToken();
        if (!token) {
          const msg = 'Stopped: no token captured.';
          disableBulldozerForChannel(loopChannelId, msg);
          appendLog('🚜 Bulldozer stopped: no token captured', 'error');
          stopMessage = msg;
          break;
        }
        if (S.token !== token) setSessionToken(token, 'bulldozer');

        let userId = S.account?.id ? String(S.account.id) : null;
        if (!userId) {
          try {
            const me = await getMe();
            if (!isBoundChannelCurrent()) {
              stopMessage = 'Paused: channel changed.';
              break;
            }
            S.account = me;
            userId = me.id;
            if (authorIn && !authorIn.value.trim()) authorIn.value = me.id;
          } catch (err) {
            const msg = `Stopped: ${err?.message || 'account lookup failed'}`;
            disableBulldozerForChannel(loopChannelId, msg);
            appendLog(`🚜 Bulldozer stopped: ${err?.message || 'account lookup failed'}`, 'error');
            stopMessage = msg;
            break;
          }
        }

        const cutoffMs = Date.now() - bulldozeDurationMs;
        const baseDelete = parseInt(slider.value, 10) || 0;
        const baseEdit = Math.max(parseInt(editSlider.value, 10) || 2500, BULLDOZE_EDIT_DELAY_MS);
        const baseFetch = parseInt(fetchSlider.value, 10) || 0;
        const editBeforeDelete = true; // Bulldozer always overwrites before deleting
        const pacing = { deleteMs: baseDelete, editMs: baseEdit, fetchMs: baseFetch, searchMs: baseFetch };
        const slowDown = () => {
          pacing.deleteMs = increasePacingDelay(pacing.deleteMs, 250, 5000);
          pacing.editMs = increasePacingDelay(pacing.editMs, 250, 5000);
          pacing.fetchMs = increasePacingDelay(pacing.fetchMs, 250, 5000);
          pacing.searchMs = increasePacingDelay(pacing.searchMs, 250, 5000);
          updatePacingSliders(pacing);
          appendLog(`⏳ Rate limit hit — increasing Bulldozer delays to edit ${pacing.editMs}ms, delete ${pacing.deleteMs}ms, fetch/search ${pacing.fetchMs}ms`, 'warn');
        };
        const api = makeApi({ onRateLimit: slowDown });
        let cycleDeleted = 0;

        const result = await deleteOwnMessagesInChannel({
          api,
          channelId: loopChannelId,
          guildId: getGuildId() || null,
          userId,
          filters: { maxDate: new Date(cutoffMs), nsfw: true },
          delayMs: () => pacing.deleteMs,
          editDelayMs: () => pacing.editMs,
          jitterMs: 250,
          editBeforeDelete,
          fetchDelayMs: () => pacing.fetchMs,
          searchDelayMs: () => pacing.searchMs,
          shouldStop: () => bulldozeStop || !isBoundChannelCurrent(),
          onProgress: event => {
            const p = event.progress;
            if (p) {
              S.scanCount = totalScanned + p.scanned;
              S.delCount = totalDeleted + p.deleted;
              S.failCount = totalFailed + p.failed;
              uiSync();
              if (String(getChannelId() || '') === loopChannelId) {
                bulldozeStatusEl.textContent = `Active in channel ${loopChannelId} · scanned ${S.scanCount} · deleted ${S.delCount}`;
              }
            }
            if (event.type === 'failed') appendLog(`🚜 Failed ${event.message.id}: ${event.result.error}`, 'error');
            else if (event.type === 'fetch-failed') appendLog(`🚜 Fetch error: ${event.result.error}`, 'error');
            else if (event.type === 'fallback') appendLog('🚜 Search unavailable; using history scanning', 'warn');
          },
        });
        cycleDeleted = result.deleted;
        totalScanned += result.scanned;
        totalDeleted += result.deleted;
        totalFailed += result.failed;
        S.scanCount = totalScanned;
        S.delCount = totalDeleted;
        S.failCount = totalFailed;
        uiSync();
        if (cycleDeleted > 0) {
          appendLog(`🚜 Bulldozer deleted ${cycleDeleted} message(s) older than ${bulldozeLabel}`, 'ok');
        }
        if (result.stopped) {
          if (!isBoundChannelCurrent()) {
            stopMessage = 'Paused: channel changed.';
            break;
          }
          if (bulldozeStop) {
            stopMessage = 'Stopped by user.';
            break;
          }
          const msg = `Stopped: ${result.stopReason?.error || 'request failed'}`;
          disableBulldozerForChannel(loopChannelId, msg);
          appendLog(`🚜 Bulldozer stopped (${result.stopReason?.kind || 'error'}): ${result.stopReason?.error || 'request failed'}`, 'error');
          stopMessage = msg;
          if (result.stopReason?.kind === 'auth' || result.stopReason?.kind === 'security') {
            S.token = null;
            S.account = null;
            loadedAccountToken = null;
            tokenIn.value = '';
            const tokenDisp = panel.querySelector('#dp2-tok-disp');
            if (tokenDisp) tokenDisp.value = '';
            if (C) C.clearToken();
            updateExportTokenHint();
          }
          break;
        }
        if (bulldozeStop) {
          stopMessage = 'Stopped by user.';
          break;
        }
        if (!isBoundChannelCurrent()) {
          stopMessage = 'Paused: channel changed.';
          break;
        }

        const nextAt = Date.now() + applyJitter(BULLDOZE_INTERVAL_MS, BULLDOZE_INTERVAL_JITTER_MS);
        let aborted = false;
        while (Date.now() < nextAt) {
          if (bulldozeStop) {
            stopMessage = 'Stopped by user.';
            aborted = true;
            break;
          }
          if (!isBoundChannelCurrent()) {
            stopMessage = 'Paused: channel changed.';
            aborted = true;
            break;
          }
          const remaining = Math.max(1, Math.ceil((nextAt - Date.now()) / 1000));
          if (String(getChannelId() || '') === loopChannelId) {
            bulldozeStatusEl.textContent = `Active in channel ${loopChannelId} · next check in ${remaining}s`;
          }
          await sleep(Math.min(1000, Math.max(0, nextAt - Date.now())));
        }
        if (aborted) break;
      }
    } catch (err) {
      const msg = `Stopped: ${err?.message || 'error'}`;
      disableBulldozerForChannel(loopChannelId, msg);
      appendLog(`🚜 Bulldozer error: ${err?.message || 'Unknown error'}`, 'error');
      stopMessage = msg;
    } finally {
      const currentStill = String(getChannelId() || '') === loopChannelId;
      if (bulldozeRunning && String(bulldozeChannelId) === loopChannelId) {
        bulldozeRunning = false;
        bulldozeStop = false;
        bulldozeChannelId = null;
      }
      updateBulldozeUi();
      if (currentStill && stopMessage && bulldozeStatusEl) {
        bulldozeStatusEl.textContent = stopMessage;
      }
    }
  };

  const startBulldoze = (channelId, ageText) => {
    const durationMs = parseBulldozeDuration(ageText);
    if (!durationMs) return false;
    if (bulldozeRunning) {
      if (String(bulldozeChannelId) === String(channelId)) {
        bulldozeDurationMs = durationMs;
        bulldozeLabel = String(ageText).trim();
        return true;
      }
      bulldozeStop = true;
      return false;
    }
    bulldozeDurationMs = durationMs;
    bulldozeLabel = String(ageText).trim();
    bulldozeChannelId = String(channelId);
    bulldozeStop = false;
    bulldozeRunning = true;
    S.delCount = 0;
    S.failCount = 0;
    S.scanCount = 0;
    uiSync();
    updateBulldozeUi();
    bulldozeStatusEl.textContent = `Active in channel ${bulldozeChannelId} · checking every 30s`;
    appendLog(`🚜 Bulldozer started for channel ${bulldozeChannelId}: messages older than ${bulldozeLabel} (overwrite before delete, >=3s edit pacing)`, 'brand');
    void runBulldozeLoop();
    return true;
  };

  const syncBulldozerToChannel = () => {
    const channelId = String(getChannelId() || '');
    if (!channelId) {
      if (bulldozeRunning) bulldozeStop = true;
      bulldozeUiChannel = '';
      if (bulldozeEnabledCheck) { bulldozeEnabledCheck.checked = false; bulldozeEnabledCheck.disabled = true; }
      if (bulldozeAgeIn) { bulldozeAgeIn.value = ''; bulldozeAgeIn.disabled = true; }
      if (!bulldozeRunning && bulldozeStatusEl) bulldozeStatusEl.textContent = 'Open a channel or DM first.';
      updateBulldozeUi();
      return;
    }

    if (channelId !== bulldozeUiChannel) {
      bulldozeUiChannel = channelId;
      const setting = getBulldozerChannelSetting(channelId);
      if (bulldozeEnabledCheck) {
        bulldozeEnabledCheck.disabled = false;
        bulldozeEnabledCheck.checked = Boolean(setting.enabled);
      }
      if (bulldozeAgeIn) {
        bulldozeAgeIn.disabled = false;
        bulldozeAgeIn.value = typeof setting.age === 'string' ? setting.age : '';
        bulldozeAgeIn.classList.remove('error');
      }
      if (bulldozeRunning && String(bulldozeChannelId) !== channelId) {
        bulldozeStop = true;
      }
      if (!setting.enabled && bulldozeStatusEl) {
        bulldozeStatusEl.textContent = '';
      }
      updateBulldozeUi();
    }

    if (bulldozeEnabledCheck?.checked && !bulldozeRunning && !bulldozeStop) {
      const ageText = bulldozeAgeIn.value.trim();
      if (!parseBulldozeDuration(ageText)) {
        bulldozeEnabledCheck.checked = false;
        bulldozeAgeIn.classList.add('error');
        setBulldozerChannelSetting(channelId, { enabled: false });
        if (bulldozeStatusEl) bulldozeStatusEl.textContent = 'Saved timeout is invalid. Enter a new timeout.';
        updateBulldozeUi();
      } else {
        startBulldoze(channelId, ageText);
      }
    }
  };

  if (bulldozeHelpEl) {
    bulldozeHelpEl.addEventListener('mouseenter', () => showFloatingTooltip(bulldozeHelpEl));
    bulldozeHelpEl.addEventListener('mouseleave', hideFloatingTooltip);
    bulldozeHelpEl.addEventListener('focus', () => showFloatingTooltip(bulldozeHelpEl));
    bulldozeHelpEl.addEventListener('blur', hideFloatingTooltip);
  }

  bulldozeEnabledCheck.addEventListener('change', () => {
    const channelId = String(getChannelId() || '');
    if (!channelId) {
      bulldozeEnabledCheck.checked = false;
      return;
    }
    if (bulldozeEnabledCheck.checked) {
      const ageText = bulldozeAgeIn.value.trim();
      if (!parseBulldozeDuration(ageText)) {
        bulldozeEnabledCheck.checked = false;
        bulldozeAgeIn.classList.add('error');
        bulldozeStatusEl.textContent = 'Invalid format. Use ##h##m##s (bare number = minutes).';
        updateBulldozeUi();
        return;
      }
      bulldozeAgeIn.classList.remove('error');
      setBulldozerChannelSetting(channelId, { enabled: true, age: ageText });
      if (bulldozeRunning && String(bulldozeChannelId) !== channelId) {
        bulldozeStop = true;
      } else if (!bulldozeRunning) {
        startBulldoze(channelId, ageText);
      }
      updateBulldozeUi();
    } else {
      setBulldozerChannelSetting(channelId, { enabled: false, age: bulldozeAgeIn.value });
      if (bulldozeRunning && String(bulldozeChannelId) === channelId) {
        bulldozeStop = true;
        bulldozeStatusEl.textContent = 'Stopping…';
      }
      updateBulldozeUi();
    }
  });

  bulldozeAgeIn.addEventListener('input', () => {
    const channelId = String(getChannelId() || '');
    if (!channelId) return;
    setBulldozerChannelSetting(channelId, { age: bulldozeAgeIn.value });
    if (bulldozeRunning && String(bulldozeChannelId) === channelId) {
      const durationMs = parseBulldozeDuration(bulldozeAgeIn.value);
      if (durationMs) {
        bulldozeAgeIn.classList.remove('error');
        bulldozeDurationMs = durationMs;
        bulldozeLabel = bulldozeAgeIn.value.trim();
      } else {
        bulldozeAgeIn.classList.add('error');
      }
    }
  });

  syncBulldozerToChannel();
  setInterval(syncBulldozerToChannel, 1000);
  updateBulldozeUi();

  panel.querySelector('#dp2-clear-btn').onclick = () => {
    if (S.delRunning) return;
    if (bulldozeRunning) { appendLog('Disable Bulldozer first', 'warn'); return; }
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
    if (bulldozeRunning) { appendLog('Disable Bulldozer first', 'warn'); return; }
    const token = tokenIn.value.trim() || grabToken();
    const ch = channelIn.value.trim() || getChannelId();
    if (!token) { appendLog('Token required', 'error'); return; }
    if (!ch) { channelIn.classList.add('error'); appendLog('Channel ID required', 'error'); return; }
    if (channelIn.value.trim() !== ch) channelIn.value = ch;
    panel.querySelectorAll('.dp2-input').forEach(i => i.classList.remove('error'));
    if (!setSessionToken(token, 'manual')) { appendLog('Token required', 'error'); return; }
    toggleBtn('start', false);
    toggleBtn('stop', true);
    try {
      await runDelete({
        channelId: ch,
        authorId: authorIn.value.trim() || S.account?.id || null,
        guildId: guildIn.value.trim() || null,
        content: panel.querySelector('#dp2-content').value.trim() || null,
        minDate: panel.querySelector('#dp2-from').value ? new Date(panel.querySelector('#dp2-from').value + 'T00:00:00') : null,
        maxDate: panel.querySelector('#dp2-to').value ? new Date(panel.querySelector('#dp2-to').value + 'T23:59:59.999') : null,
        hasLink: panel.querySelector('#chk-link').classList.contains('on'),
        hasFile: panel.querySelector('#chk-file').classList.contains('on'),
        nsfw: panel.querySelector('#chk-nsfw').classList.contains('on'),
        pinned: panel.querySelector('#chk-pin').classList.contains('on'),
        editBeforeDelete: panel.querySelector('#chk-edit').classList.contains('on'),
        delayMs: parseInt(slider.value, 10) || 0,
        editDelayMs: parseInt(editSlider.value, 10) || 2500,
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
  let exportRunning = false;
  const expStartBtn = panel.querySelector('#dp2-exp-start');
  expStartBtn.onclick = async () => {
    if (exportRunning) return;
    const t = tokenIn.value.trim() || grabToken();
    if (!t) { showToast('Error', 'No session token captured yet', '#c94f46'); return; }
    setSessionToken(t, 'manual');
    const ch = panel.querySelector('#dp2-exp-ch').value.trim() || getChannelId();
    const fmt = panel.querySelector('#dp2-exp-fmt').value;
    const lim = Math.max(1, Math.min(10000, parseInt(panel.querySelector('#dp2-exp-lim').value, 10) || 500));
    if (!ch) { showToast('Error', 'Channel ID required', '#c94f46'); return; }
    panel.querySelector('#dp2-exp-ch').value = ch;
    exportRunning = true;
    expStartBtn.disabled = true;
    try {
      await exportChannel(ch, fmt, lim, parseInt(fetchSlider.value, 10) || 0);
    } catch (err) {
      appendLog(`Export error: ${err?.message || 'Unknown error'}`, 'error');
    } finally {
      exportRunning = false;
      expStartBtn.disabled = false;
    }
  };

  // ── Token tab ──
  panel.querySelector('#dp2-tok-detect').onclick = async () => {
    const t = grabToken();
    if (!t) { showToast('Error', 'Could not detect token', '#c94f46'); return; }
    setSessionToken(t, C?.tokenSource || 'detect');
    await loadAccountInfo({ silent: false });
  };
  panel.querySelector('#dp2-tok-copy').onclick = () => {
    const t = S.token || panel.querySelector('#dp2-tok-disp').value;
    if (!t) return;
    navigator.clipboard.writeText(t)
      .then(() => showToast('Copied!', 'Token copied — keep it safe', '#6d875f'))
      .catch(() => showToast('Error', 'Could not copy token from this browser context', '#c94f46'));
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
    extractMentionInfo,
    detectGhostPing,
    matchesMessageFilters,
    snowflakeFromDate,
    increasePacingDelay,
    parseBulldozeDuration,
    EDIT_BEFORE_DELETE_TEXT,
    updatePacingSliders,
    applyJitter,
  };
}
