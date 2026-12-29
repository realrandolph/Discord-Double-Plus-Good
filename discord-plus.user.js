// ==UserScript==
// @name               Discord Double Plus Good — Bulk Delete & Local History
// @namespace          https://github.com/realrandolph/Discord-Double-Plus-Good
// @version            2.1.0
// @description        One-button deletion of all messages sent by the logged-in account in the current Discord channel, with reliable automatic in-memory token/account/channel capture, live progress, stop control and local data-package history import/export. No data leaves your browser.
// @author             2pixel (original Discord Plus+ V1); modified by Discord Double Plus Good contributors
// @license            MIT
// @match              https://discord.com/*
// @match              https://discordapp.com/*
// @exclude            https://discord.com/developers/*
// @run-at             document-start
// @grant              none
// @compatible         firefox  Works without DevTools being open
// @compatible         chrome   Manifest V3 compatible
// @compatible         edge     
// @compatible         brave    
// ==/UserScript==

'use strict';

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const VERSION = '2.1.0';
const API_BASE = 'https://discord.com/api/v10';
const PANEL_ID = 'ddpg_panel';
const TOGGLE_ID = 'ddpg_toggle';
const DATA_PACKAGE_URL = 'https://support.discord.com/hc/en-us/articles/360004027692-Requesting-a-Copy-of-your-Data';
const DELETE_STOP_KINDS = new Set(['auth', 'permission', 'security', 'rate_limit', 'network', 'server']);

// ─── GENERAL UTILS ───────────────────────────────────────────────────────────
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtTime(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value ?? '');
  return date.toLocaleString('en-GB', { hour12: false });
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
  if (guildMatch) {
    return { guildId: guildMatch[1], channelId: guildMatch[2], isDM: false };
  }
  const dmMatch = pathname.match(/^\/channels\/@me\/(\d+)(?:\/|$)/);
  if (dmMatch) {
    return { guildId: null, channelId: dmMatch[1], isDM: true };
  }
  return { guildId: null, channelId: null, isDM: false };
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
        const candidates = [mod, mod?.default];
        for (const candidate of candidates) {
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
        const candidates = [mod, mod?.default];
        for (const candidate of candidates) {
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
    resumeCapture() {
      suppressed = false;
    },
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
    baseUrl = API_BASE,
    max429Retries = 3,
  } = {}) {
    this.token = token;
    this.tokenType = tokenType;
    this.fetchImpl = fetchImpl;
    this.sleepImpl = sleepImpl;
    this.baseUrl = baseUrl;
    this.max429Retries = max429Retries;
    this.cooldowns = new Map();
  }

  async request(path, { method = 'GET', body = null } = {}) {
    if (!this.token) {
      return { ok: false, status: 0, kind: 'auth', error: 'Missing credentials' };
    }
    if (typeof this.fetchImpl !== 'function') {
      return { ok: false, status: 0, kind: 'network', error: 'Fetch is unavailable' };
    }
    const url = `${this.baseUrl}${path}`;
    const headers = {
      Authorization: this.tokenType ? `${this.tokenType} ${this.token}` : this.token,
    };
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
        if (attempt < this.max429Retries) {
          let waitSeconds = data && typeof data === 'object' ? Number(data.retry_after) : NaN;
          if (!Number.isFinite(waitSeconds)) waitSeconds = Number(getHeader('retry-after'));
          if (!Number.isFinite(waitSeconds)) waitSeconds = Number(getHeader('x-ratelimit-reset-after'));
          if (!Number.isFinite(waitSeconds) || waitSeconds < 0) waitSeconds = 1;
          await this.sleepImpl(waitSeconds * 1000);
          continue;
        }
        return { ok: false, status, kind: 'rate_limit', error: apiMessage || 'Rate limited — stopped after retries' };
      }

      if (status >= 200 && status < 300) {
        const remaining = getHeader('x-ratelimit-remaining');
        const resetAfter = Number(getHeader('x-ratelimit-reset-after'));
        if (remaining !== null && Number(remaining) === 0 && Number.isFinite(resetAfter) && resetAfter > 0) {
          this.cooldowns.set(bucketKey, Date.now() + resetAfter * 1000);
        }
        if (bodyError) {
          return { ok: false, status, kind: 'request', error: 'Could not read response body' };
        }
        return { ok: true, status, data };
      }

      if (data && typeof data === 'object' && (data.captcha_key || data.captcha_sitekey)) {
        return { ok: false, status, kind: 'security', error: apiMessage || 'Security challenge presented' };
      }
      if (status === 401) {
        return { ok: false, status, kind: 'auth', error: apiMessage || 'Authentication rejected' };
      }
      if (status === 403) {
        return { ok: false, status, kind: 'permission', error: apiMessage || 'Permission denied' };
      }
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

// ─── BULK DELETION ───────────────────────────────────────────────────────────
async function fetchCurrentUser(api) {
  const res = await api.request('/users/@me');
  if (!res.ok) return res;
  if (!res.data || !res.data.id) {
    return { ok: false, status: res.status, kind: 'request', error: 'Unexpected account response from Discord' };
  }
  return {
    ok: true,
    status: res.status,
    user: {
      id: String(res.data.id),
      username: String(res.data.username || res.data.global_name || res.data.id),
    },
  };
}

async function deleteOwnMessagesInChannel({ api, channelId, userId, onProgress, shouldStop }) {
  const result = {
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
  const isStopped = () => typeof shouldStop === 'function' && shouldStop();
  let before = null;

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
    before = page[page.length - 1]?.id || null;

    const ownMessages = page.filter(message => message && String(message.author?.id) === String(userId));
    result.ownFound += ownMessages.length;

    for (const message of ownMessages) {
      if (isStopped()) {
        result.stopped = true;
        result.stopReason = { kind: 'cancelled', error: 'Stopped by user' };
        break;
      }
      result.attempted++;
      const del = await api.request(
        `/channels/${encodeURIComponent(channelId)}/messages/${encodeURIComponent(message.id)}`,
        { method: 'DELETE' },
      );
      if (del.ok) {
        result.deleted++;
        if (onProgress) onProgress({ type: 'deleted', message, progress: result });
        continue;
      }
      result.failed++;
      result.failures.push({ id: message.id, kind: del.kind, status: del.status, error: del.error });
      if (onProgress) onProgress({ type: 'failed', message, result: del, progress: result });
      if (DELETE_STOP_KINDS.has(del.kind)) {
        result.stopped = true;
        result.stopReason = { kind: del.kind, status: del.status, error: del.error };
        break;
      }
    }

    if (result.stopped) break;
    if (!before || page.length < 100) break;
  }
  return result;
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
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }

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
  for (const key of Object.keys(obj)) {
    if (lowerNames.has(key.toLowerCase())) return obj[key];
  }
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
    ))) {
      return json;
    }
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
  const entries = Array.isArray(json)
    ? json
    : (Array.isArray(json?.channels) ? json.channels : []);
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object' || entry.id == null) continue;
    const recipients = Array.isArray(entry.recipients)
      ? entry.recipients.map(r => r?.global_name || r?.globalName || r?.username).filter(Boolean).join(', ')
      : '';
    const name = entry.name || entry.channel_name || recipients || `Channel ${entry.id}`;
    map[String(entry.id)] = String(name);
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
        const json = JSON.parse(text);
        Object.assign(channelNames, parseChannelIndex(json));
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
      if (lower.endsWith('.json')) {
        const json = JSON.parse(text);
        records = extractMessageArray(json);
      } else if (lower.endsWith('.csv')) {
        records = parseCsv(text);
      } else if (lower.endsWith('.txt')) {
        records = text.split(/\r?\n/).filter(line => line.trim()).map((line, index) => ({ id: `${name}:${index}`, content: line }));
      } else {
        continue;
      }
    } catch (err) {
      errors.push(`${name}: ${err?.message || 'Could not read file'}`);
      continue;
    }

    records.forEach((record, index) => {
      const normalized = normalizeMessageRecord(record, {
        sourceFile: name,
        rowIndex: index,
        channelNames,
      });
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
        id: m.id,
        timestamp: m.timestamp,
        authorId: m.authorId,
        author: m.author,
        channelId: m.channelId,
        channelName: m.channelName,
        content: m.content,
        attachments: m.attachments,
        sourceFile: m.sourceFile,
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

// ─── UI HELPERS ──────────────────────────────────────────────────────────────
function downloadText(filename, text, mimeType) {
  if (typeof document === 'undefined') return;
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function maskToken(token) {
  if (!token) return 'Not captured';
  return `••••••••${token.slice(-4)}`;
}

const PANEL_CSS = `
#ddpg_toggle{position:fixed;right:16px;bottom:16px;z-index:2147483000;width:54px;height:54px;border-radius:50%;border:0;background:#5865f2;color:#fff;font:700 12px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)}
#ddpg_toggle:hover{background:#4752c4}
#ddpg_panel{position:fixed;right:16px;bottom:82px;z-index:2147483001;width:min(560px,calc(100vw - 32px));max-height:min(760px,calc(100vh - 100px));display:none;flex-direction:column;background:#1e1f22;color:#f2f3f5;border:1px solid #3f4147;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.5);font:13px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;overflow:hidden}
#ddpg_panel.ddpg-open{display:flex}
.ddpg-header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;background:#2b2d31;border-bottom:1px solid #3f4147}
.ddpg-title{font-size:15px;font-weight:700}
.ddpg-sub{font-size:11px;color:#b5bac1;margin-top:2px}
.ddpg-close{background:transparent;border:0;color:#b5bac1;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px}
.ddpg-close:hover{color:#fff}
.ddpg-tabs{display:flex;gap:2px;padding:8px 10px 0;background:#2b2d31;border-bottom:1px solid #3f4147;flex-wrap:wrap}
.ddpg-tab{background:transparent;border:0;border-bottom:2px solid transparent;color:#b5bac1;padding:8px 10px;cursor:pointer;font:inherit;font-weight:600}
.ddpg-tab:hover{color:#fff}
.ddpg-tab.ddpg-active{color:#fff;border-bottom-color:#5865f2}
.ddpg-body{padding:14px;overflow-y:auto}
.ddpg-pane{display:none}
.ddpg-pane.ddpg-active{display:block}
.ddpg-pane h3{font-size:14px;margin:0 0 8px}
.ddpg-pane ol,.ddpg-pane ul{margin:8px 0;padding-left:20px}
.ddpg-pane li{margin:4px 0}
.ddpg-callout{padding:10px 12px;border-radius:8px;margin-bottom:12px;border-left:3px solid #5865f2;background:#2b2d31;color:#dbdee1}
.ddpg-callout.warn{border-left-color:#f0b232}
.ddpg-callout.danger{border-left-color:#ed4245}
.ddpg-label{display:block;font-weight:600;margin:10px 0 4px;color:#dbdee1}
.ddpg-input{width:100%;box-sizing:border-box;background:#111214;border:1px solid #3f4147;border-radius:6px;color:#f2f3f5;padding:8px 10px;font:inherit}
.ddpg-input:focus{outline:2px solid #5865f2;outline-offset:-1px}
.ddpg-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}
.ddpg-btn{background:#5865f2;border:0;border-radius:6px;color:#fff;padding:8px 12px;font:inherit;font-weight:600;cursor:pointer}
.ddpg-btn:hover:not(:disabled){background:#4752c4}
.ddpg-btn.secondary{background:#4e5058}
.ddpg-btn.secondary:hover:not(:disabled){background:#6d6f78}
.ddpg-btn.danger{background:#da373c}
.ddpg-btn.danger:hover:not(:disabled){background:#a12828}
.ddpg-btn:disabled{opacity:.45;cursor:not-allowed}
.ddpg-link{color:#00a8fc}
.ddpg-context,.ddpg-status{font-size:12px;color:#b5bac1;margin:8px 0;padding:8px 10px;background:#111214;border-radius:6px;word-break:break-word}
.ddpg-status:empty,.ddpg-context:empty{display:none}
.ddpg-log{margin-top:8px;max-height:140px;overflow-y:auto;font:11px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;background:#111214;border-radius:6px;padding:8px;color:#b5bac1;white-space:pre-wrap}
.ddpg-log:empty{display:none}
.ddpg-table-wrap{max-height:240px;overflow:auto;border:1px solid #3f4147;border-radius:8px;margin:8px 0}
.ddpg-table{border-collapse:collapse;width:100%;font-size:11px}
.ddpg-table th,.ddpg-table td{border-bottom:1px solid #2b2d31;padding:5px 7px;text-align:left;vertical-align:top}
.ddpg-table th{background:#232428;position:sticky;top:0;color:#dbdee1}
.ddpg-table td.content{word-break:break-word}
.ddpg-kv{display:grid;grid-template-columns:130px 1fr;gap:4px 10px;font-size:12px;margin:8px 0}
.ddpg-kv dt{color:#949ba4}
.ddpg-kv dd{margin:0;word-break:break-word}
`;

function mountInterface(store) {
  if (typeof document === 'undefined' || document.getElementById(PANEL_ID)) return;
  store = store || createSessionStore();
  const win = typeof window !== 'undefined' ? window : globalThis;
  installCaptureHooks(win, store);

  const style = document.createElement('style');
  style.textContent = PANEL_CSS;
  document.head.appendChild(style);

  const toggle = document.createElement('button');
  toggle.id = TOGGLE_ID;
  toggle.type = 'button';
  toggle.textContent = 'DDPG';
  toggle.title = 'Open Discord Double Plus Good';
  document.body.appendChild(toggle);

  const panel = document.createElement('section');
  panel.id = PANEL_ID;
  panel.setAttribute('aria-label', 'Discord Double Plus Good');
  panel.innerHTML = `
    <header class="ddpg-header">
      <div>
        <div class="ddpg-title">Discord Double Plus Good</div>
        <div class="ddpg-sub">Bulk delete · local history · automatic session capture · v${esc(VERSION)}</div>
      </div>
      <button type="button" class="ddpg-close" id="ddpg-close" aria-label="Close">×</button>
    </header>
    <nav class="ddpg-tabs" role="tablist">
      <button type="button" class="ddpg-tab ddpg-active" data-tab="bulk">Bulk delete</button>
      <button type="button" class="ddpg-tab" data-tab="local">Local data</button>
      <button type="button" class="ddpg-tab" data-tab="session">Session</button>
    </nav>
    <div class="ddpg-body">
      <section class="ddpg-pane ddpg-active" data-pane="bulk">
        <div class="ddpg-callout danger"><strong>Permanent deletion.</strong> This deletes every message authored by your currently logged-in account in the current channel, using your current Discord session. It cannot be undone.</div>
        <div class="ddpg-context" id="ddpg-bulk-context"></div>
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn danger" id="ddpg-bulk-start">Delete all my messages in this channel</button>
          <button type="button" class="ddpg-btn secondary" id="ddpg-bulk-stop" disabled>Stop</button>
        </div>
        <div class="ddpg-status" id="ddpg-bulk-status"></div>
        <div class="ddpg-status" id="ddpg-bulk-progress"></div>
        <div class="ddpg-log" id="ddpg-bulk-log"></div>
      </section>

      <section class="ddpg-pane" data-pane="local">
        <div class="ddpg-callout"><strong>Local only.</strong> Import files from Discord's official data package (messages JSON/CSV) to review and export your message history. No network requests are made by this tab.</div>
        <label class="ddpg-label" for="ddpg-local-dir">Import extracted data package folder (recommended)</label>
        <input class="ddpg-input" id="ddpg-local-dir" type="file" webkitdirectory multiple>
        <label class="ddpg-label" for="ddpg-local-files">Or select individual data package files</label>
        <input class="ddpg-input" id="ddpg-local-files" type="file" multiple accept=".json,.csv,.txt">
        <div class="ddpg-row">
          <label class="ddpg-label" style="margin:0;flex:1;min-width:160px">Filter imported messages
            <input class="ddpg-input" id="ddpg-local-search" type="search" placeholder="Search author, channel or content">
          </label>
          <button type="button" class="ddpg-btn secondary" id="ddpg-local-clear">Clear imported data</button>
        </div>
        <div class="ddpg-status" id="ddpg-local-status"></div>
        <div class="ddpg-table-wrap" id="ddpg-local-table-wrap" style="display:none">
          <table class="ddpg-table">
            <thead><tr><th>Timestamp</th><th>Author</th><th>Channel</th><th>Content</th></tr></thead>
            <tbody id="ddpg-local-tbody"></tbody>
          </table>
        </div>
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn secondary" id="ddpg-export-json" disabled>Export JSON</button>
          <button type="button" class="ddpg-btn secondary" id="ddpg-export-html" disabled>Export HTML</button>
          <button type="button" class="ddpg-btn secondary" id="ddpg-export-txt" disabled>Export TXT</button>
        </div>
        <div class="ddpg-callout">Need the package? <a class="ddpg-link" href="${esc(DATA_PACKAGE_URL)}" target="_blank" rel="noopener noreferrer">Request your Discord data package</a>.</div>
      </section>

      <section class="ddpg-pane" data-pane="session">
        <div class="ddpg-callout"><strong>Session capture is local and automatic.</strong> When this interface opens, the script captures the current Discord session token and account/channel context from the page in memory. It works without DevTools being open. Credentials are never logged, persisted or sent anywhere except the Discord API requests you initiate for deletion.</div>
        <dl class="ddpg-kv" id="ddpg-session-kv"></dl>
        <div class="ddpg-status" id="ddpg-session-status"></div>
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn" id="ddpg-session-recapture">Recapture now</button>
          <button type="button" class="ddpg-btn secondary" id="ddpg-session-copy">Copy token</button>
          <button type="button" class="ddpg-btn secondary" id="ddpg-session-clear">Clear captured token</button>
        </div>
      </section>
    </div>
  `;
  document.body.appendChild(panel);

  const q = selector => panel.querySelector(selector);
  const tabButtons = [...panel.querySelectorAll('.ddpg-tab')];
  const panes = [...panel.querySelectorAll('.ddpg-pane')];
  const activateTab = name => {
    tabButtons.forEach(btn => btn.classList.toggle('ddpg-active', btn.dataset.tab === name));
    panes.forEach(pane => pane.classList.toggle('ddpg-active', pane.dataset.pane === name));
  };
  tabButtons.forEach(btn => btn.addEventListener('click', () => activateTab(btn.dataset.tab)));

  const bulkContextEl = q('#ddpg-bulk-context');
  const bulkStatusEl = q('#ddpg-bulk-status');
  const bulkProgressEl = q('#ddpg-bulk-progress');
  const bulkLogEl = q('#ddpg-bulk-log');
  const bulkStartBtn = q('#ddpg-bulk-start');
  const bulkStopBtn = q('#ddpg-bulk-stop');

  const sessionKv = q('#ddpg-session-kv');
  const sessionStatusEl = q('#ddpg-session-status');
  const localDirInput = q('#ddpg-local-dir');
  const localFilesInput = q('#ddpg-local-files');
  const localSearchInput = q('#ddpg-local-search');
  const localStatusEl = q('#ddpg-local-status');
  const localTableWrap = q('#ddpg-local-table-wrap');
  const localTbody = q('#ddpg-local-tbody');
  const localClearBtn = q('#ddpg-local-clear');
  const exportButtons = {
    json: q('#ddpg-export-json'),
    html: q('#ddpg-export-html'),
    txt: q('#ddpg-export-txt'),
  };

  let importedMessages = [];
  let lastWebpackScan = 0;
  let webpackScanAttempts = 0;
  let lastAccountLookupToken = null;
  let accountLookingUp = false;
  let accountLookupError = '';
  let sessionNotice = '';
  let sessionCaptureFailed = false;
  let openInterval = null;
  let deleteRunning = false;
  let stopRequested = false;

  const appendBulkLog = line => {
    const stamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
    bulkLogEl.textContent += `[${stamp}] ${line}\n`;
    bulkLogEl.scrollTop = bulkLogEl.scrollHeight;
    const lines = bulkLogEl.textContent.split('\n');
    if (lines.length > 301) bulkLogEl.textContent = lines.slice(-300).join('\n');
  };

  const ensureAccount = async () => {
    const snap = store.snapshot();
    if (!snap.token || snap.account || accountLookingUp) return;
    if (lastAccountLookupToken === snap.token) return;
    const lookupToken = snap.token;
    lastAccountLookupToken = lookupToken;
    accountLookingUp = true;
    accountLookupError = '';
    renderSession();
    try {
      const api = new DiscordApi({ token: lookupToken });
      const res = await fetchCurrentUser(api);
      if (store.token !== lookupToken) return;
      if (res.ok) {
        store.setAccount(res.user);
        accountLookupError = '';
      } else {
        accountLookupError = res.kind === 'auth'
          ? 'Discord rejected the captured session token while loading account information.'
          : `Account lookup failed (${res.kind || 'error'}): ${res.error}`;
      }
    } catch (err) {
      if (store.token === lookupToken) {
        accountLookupError = `Account lookup error: ${err?.message || 'Unknown error'}`;
      }
    } finally {
      accountLookingUp = false;
      renderSession();
    }
  };

  const renderBulkContext = () => {
    const snap = store.snapshot();
    const channelText = snap.context.channelId
      ? `Current channel: ${snap.context.channelId}${snap.context.guildId ? ` · Server: ${snap.context.guildId}` : ' · DM'}`
      : 'Open a Discord channel or DM first.';
    const accountText = snap.account
      ? `Account: ${snap.account.username} (${snap.account.id})`
      : (accountLookingUp ? 'Account: loading…' : 'Account: waiting for capture');
    bulkContextEl.textContent = `${channelText}\n${accountText}`;
  };

  const updateBulkState = () => {
    renderBulkContext();
    const snap = store.snapshot();
    const ready = Boolean(snap.token && snap.account && snap.context.channelId);
    bulkStartBtn.disabled = deleteRunning || !ready;
    bulkStopBtn.disabled = !deleteRunning;
    if (deleteRunning) {
      bulkStatusEl.textContent = stopRequested ? 'Stopping after the current request…' : 'Deleting your messages in this channel…';
    } else if (!snap.context.channelId) {
      bulkStatusEl.textContent = 'Waiting for a channel: open the channel or DM you want to clean up.';
    } else if (!snap.token) {
      bulkStatusEl.textContent = sessionCaptureFailed ? 'Could not capture the session token automatically. Try Recapture in the Session tab.' : 'Waiting for the automatic session token capture…';
    } else if (!snap.account) {
      bulkStatusEl.textContent = accountLookupError || (accountLookingUp ? 'Loading logged-in account information…' : 'Waiting for account information…');
    } else {
      bulkStatusEl.textContent = `Ready: deletes all messages authored by ${snap.account.username} in this channel.`;
    }
  };

  const renderSession = () => {
    const snap = store.snapshot();
    if (snap.token) sessionCaptureFailed = false;
    const entries = [
      ['Token', snap.token ? `${maskToken(snap.token)} (${snap.tokenSource || 'captured'})` : (sessionCaptureFailed ? 'Capture failed' : 'Waiting for Discord session token…')],
      ['Captured at', snap.capturedAt ? fmtTime(snap.capturedAt) : '—'],
      ['Account', snap.account ? `${snap.account.username} (${snap.account.id})` : (accountLookingUp ? 'Loading…' : 'Not captured yet')],
      ['Current channel', snap.context.channelId || '—'],
      ['Current server', snap.context.guildId || (snap.context.isDM ? 'DM / no server' : '—')],
    ];
    sessionKv.innerHTML = entries.map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`).join('');
    if (sessionNotice) {
      sessionStatusEl.textContent = sessionNotice;
    } else if (!snap.token && sessionCaptureFailed) {
      sessionStatusEl.textContent = 'Could not capture the session token automatically. Use Recapture after Discord has finished loading.';
    } else if (!snap.token) {
      sessionStatusEl.textContent = 'Waiting for Discord to expose the session token (localStorage, webpack store or an authenticated request).';
    } else if (accountLookupError) {
      sessionStatusEl.textContent = accountLookupError;
    } else if (!snap.account) {
      sessionStatusEl.textContent = 'Token captured locally. Account information is loading or can be refreshed with Recapture.';
    } else {
      sessionStatusEl.textContent = 'Session captured locally in memory.';
    }
    updateBulkState();
  };

  store.subscribe(renderSession);

  const openPanel = () => {
    panel.classList.add('ddpg-open');
    installCaptureHooks(win, store);
    store.resumeCapture();
    sessionNotice = '';
    sessionCaptureFailed = false;
    accountLookupError = '';
    lastAccountLookupToken = null;
    webpackScanAttempts = 0;
    captureSession(win, document, store, { scanWebpackCache: true });
    const now = Date.now();
    lastWebpackScan = now;
    webpackScanAttempts++;
    renderSession();
    if (store.token && !store.account) void ensureAccount();
    if (!openInterval) {
      openInterval = setInterval(() => {
        if (!store.captureSuppressed) captureSession(win, document, store, { scanWebpackCache: false });
        const tick = Date.now();
        if (!store.token && !store.captureSuppressed) {
          if (webpackScanAttempts < 20 && tick - lastWebpackScan > 3000) {
            lastWebpackScan = tick;
            webpackScanAttempts++;
            captureSession(win, document, store, { scanWebpackCache: true });
          }
          if (!store.token && webpackScanAttempts >= 20) sessionCaptureFailed = true;
        } else if (store.token && !store.account) {
          void ensureAccount();
        }
        renderSession();
      }, 1000);
    }
  };

  const closePanel = () => {
    panel.classList.remove('ddpg-open');
    if (openInterval) {
      clearInterval(openInterval);
      openInterval = null;
    }
    if (!deleteRunning) {
      store.clearToken();
      sessionNotice = '';
    }
  };

  toggle.addEventListener('click', () => {
    if (panel.classList.contains('ddpg-open')) closePanel();
    else openPanel();
  });
  q('#ddpg-close').addEventListener('click', closePanel);
  toggle.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle.click();
    }
  });

  // ── Bulk delete handlers ──
  bulkStopBtn.addEventListener('click', () => {
    if (!deleteRunning) return;
    stopRequested = true;
    updateBulkState();
  });

  bulkStartBtn.addEventListener('click', async () => {
    if (deleteRunning) return;
    captureSession(win, document, store, { scanWebpackCache: false });
    const snap = store.snapshot();
    if (!snap.token || !snap.account || !snap.context.channelId) {
      updateBulkState();
      return;
    }
    deleteRunning = true;
    stopRequested = false;
    bulkLogEl.textContent = '';
    bulkProgressEl.textContent = '';
    updateBulkState();
    appendBulkLog(`Starting bulk delete for account ${snap.account.username} (${snap.account.id}) in channel ${snap.context.channelId}.`);
    const channelId = snap.context.channelId;
    const userId = snap.account.id;
    try {
      const api = new DiscordApi({ token: snap.token });
      const result = await deleteOwnMessagesInChannel({
        api,
        channelId,
        userId,
        shouldStop: () => stopRequested,
        onProgress: event => {
          const p = event.progress;
          bulkProgressEl.textContent = `Scanned ${p.scanned} · Found ${p.ownFound} · Deleted ${p.deleted} · Failed ${p.failed}`;
          if (event.type === 'failed') {
            appendBulkLog(`Failed ${event.message.id}: ${event.result.kind} — ${event.result.error}`);
          } else if (event.type === 'fetch-failed') {
            appendBulkLog(`Could not fetch messages: ${event.result.kind} — ${event.result.error}`);
          }
        },
      });
      bulkProgressEl.textContent = `Scanned ${result.scanned} · Found ${result.ownFound} · Deleted ${result.deleted} · Failed ${result.failed}`;
      appendBulkLog(`Finished: scanned ${result.scanned} message(s), found ${result.ownFound} authored by you, deleted ${result.deleted}, failed ${result.failed}.`);
      if (result.stopped) {
        appendBulkLog(`Stopped (${result.stopReason?.kind || 'error'}): ${result.stopReason?.error || 'operation stopped'}`);
      }
      if (result.stopReason?.kind === 'auth' || result.stopReason?.kind === 'permission' || result.stopReason?.kind === 'security') {
        accountLookupError = `Deletion stopped after a ${result.stopReason.kind} failure: ${result.stopReason.error}`;
      }
    } catch (err) {
      appendBulkLog(`Delete error: ${err?.message || 'Unknown error'}`);
    } finally {
      deleteRunning = false;
      stopRequested = false;
      if (!panel.classList.contains('ddpg-open')) store.clearToken();
      updateBulkState();
      renderSession();
    }
  });

  // ── Local data tab handlers ──
  const getFilteredLocalMessages = () => {
    const query = localSearchInput.value.trim().toLowerCase();
    return importedMessages.filter(message => {
      if (!query) return true;
      return [message.author, message.authorId, message.channelName, message.channelId, message.content, message.id]
        .some(value => String(value || '').toLowerCase().includes(query));
    });
  };

  const renderLocalRows = () => {
    const filtered = getFilteredLocalMessages();
    const has = importedMessages.length > 0;
    for (const button of Object.values(exportButtons)) button.disabled = !has;
    localTableWrap.style.display = filtered.length ? '' : 'none';
    const shown = filtered.slice(0, 250);
    localTbody.innerHTML = shown.map(message => `<tr>
      <td>${esc(fmtTime(message.timestamp))}</td>
      <td>${esc(message.author)}</td>
      <td>${esc(message.channelName || message.channelId || '')}</td>
      <td class="content">${esc(message.content).replace(/\n/g, '<br>')}</td>
    </tr>`).join('');
  };

  const renderLocalSummary = (extraNote = '') => {
    const total = importedMessages.length;
    const channels = new Set(importedMessages.map(m => m.channelId).filter(Boolean)).size;
    const filteredCount = getFilteredLocalMessages().length;
    const shownNote = total && filteredCount > 250 ? ` Showing first 250 of ${filteredCount} matching rows.` : '';
    localStatusEl.textContent = total
      ? `Imported ${total} message(s) from ${channels} channel(s).${shownNote}${extraNote}`
      : `No messages imported yet.${extraNote}`;
    renderLocalRows();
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
      renderLocalSummary(errorNote);
    } catch (err) {
      localStatusEl.textContent = `Import error: ${err?.message || 'Could not read files'}`;
    } finally {
      input.value = '';
    }
  };

  localDirInput.addEventListener('change', () => handleLocalFiles(localDirInput));
  localFilesInput.addEventListener('change', () => handleLocalFiles(localFilesInput));

  localSearchInput.addEventListener('input', () => {
    renderLocalSummary();
  });

  localClearBtn.addEventListener('click', () => {
    importedMessages = [];
    renderLocalSummary();
  });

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

  // ── Session tab handlers ──
  q('#ddpg-session-recapture').addEventListener('click', () => {
    store.resumeCapture();
    sessionNotice = '';
    sessionCaptureFailed = false;
    accountLookupError = '';
    lastAccountLookupToken = null;
    webpackScanAttempts = 0;
    captureSession(win, document, store, { scanWebpackCache: true });
    lastWebpackScan = Date.now();
    webpackScanAttempts++;
    if (store.token && !store.account) void ensureAccount();
    renderSession();
  });

  q('#ddpg-session-copy').addEventListener('click', async () => {
    const token = store.token;
    if (!token) {
      sessionNotice = 'No session token captured yet.';
      renderSession();
      return;
    }
    try {
      await navigator.clipboard.writeText(token);
      sessionNotice = 'Captured token copied to clipboard.';
    } catch (_) {
      sessionNotice = 'Could not copy token from this browser context.';
    }
    renderSession();
  });

  q('#ddpg-session-clear').addEventListener('click', () => {
    store.clearToken();
    accountLookupError = '';
    sessionNotice = 'Captured session token cleared from memory.';
    renderSession();
  });

  renderSession();
  renderLocalSummary();
}

// ─── BOOTSTRAP ───────────────────────────────────────────────────────────────
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const sessionStore = createSessionStore();
  installCaptureHooks(window, sessionStore);
  const start = () => mountInterface(sessionStore);
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    VERSION,
    API_BASE,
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
    parseCsv,
    normalizeMessageRecord,
    extractMessageArray,
    parseChannelIndex,
    importPackageTexts,
    formatExport,
  };
}
