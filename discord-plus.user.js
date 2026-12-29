// ==UserScript==
// @name               Discord Double Plus Good — Safe Moderation & Local History
// @namespace          https://github.com/realrandolph/Discord-Double-Plus-Good
// @version            2.0.0
// @description        Authorized server moderation via a Discord bot, local import/export of official data packages, manual personal cleanup guidance, and reliable automatic in-memory session capture. No personal-account bulk-deletion automation.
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
const VERSION = '2.0.0';
const API_BASE = 'https://discord.com/api/v10';
const PANEL_ID = 'ddpg_panel';
const TOGGLE_ID = 'ddpg_toggle';
const DATA_PACKAGE_URL = 'https://support.discord.com/hc/en-us/articles/360004027692-Requesting-a-Copy-of-your-Data';
const ALL_PERMISSIONS = (1n << 53n) - 1n;
const PERM = Object.freeze({
  ADMINISTRATOR: 1n << 3n,
  VIEW_CHANNEL: 1n << 10n,
  MANAGE_MESSAGES: 1n << 13n,
  READ_MESSAGE_HISTORY: 1n << 16n,
});
const REQUIRED_MOD_PERMS = PERM.VIEW_CHANNEL | PERM.READ_MESSAGE_HISTORY | PERM.MANAGE_MESSAGES;
const PERM_NAMES = [
  [PERM.VIEW_CHANNEL, 'View Channel'],
  [PERM.READ_MESSAGE_HISTORY, 'Read Message History'],
  [PERM.MANAGE_MESSAGES, 'Manage Messages'],
];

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

function permissionBits(value) {
  if (typeof value === 'bigint') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return BigInt(Math.trunc(value));
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) return BigInt(value.trim());
  return 0n;
}

function missingPermissionNames(missingBits) {
  return PERM_NAMES.filter(([bit]) => (missingBits & bit) !== 0n).map(([, name]) => name);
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
    snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    get captureSuppressed() { return suppressed; },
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
    tokenType = 'Bot',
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
      Authorization: `${this.tokenType} ${this.token}`,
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

// ─── PERMISSIONS AND MODERATION ──────────────────────────────────────────────
function computeChannelPermissions({ guild, member, roles, channel, userId }) {
  const guildId = String(guild?.id ?? '');
  const memberUserId = String(member?.user?.id ?? userId ?? '');
  const roleList = Array.isArray(roles) ? roles : [];
  const roleIds = new Set((member?.roles || []).map(String));
  const everyone = roleList.find(role => String(role.id) === guildId);

  let base = permissionBits(everyone?.permissions);
  for (const role of roleList) {
    if (roleIds.has(String(role.id))) base |= permissionBits(role.permissions);
  }
  if (guildId && String(guild?.owner_id ?? '') === memberUserId) return ALL_PERMISSIONS;
  if ((base & PERM.ADMINISTRATOR) !== 0n) return ALL_PERMISSIONS;

  let permissions = base;
  const overwrites = Array.isArray(channel?.permission_overwrites) ? channel.permission_overwrites : [];
  const isRoleOverwrite = overwrite => Number(overwrite?.type) === 0 || overwrite?.type === 'role';
  const isMemberOverwrite = overwrite => Number(overwrite?.type) === 1 || overwrite?.type === 'member';

  const apply = (permissionValue, allowBits, denyBits) => (permissionValue & ~denyBits) | allowBits;

  const everyoneOverwrite = overwrites.find(o => isRoleOverwrite(o) && String(o.id) === guildId);
  if (everyoneOverwrite) {
    permissions = apply(permissions, permissionBits(everyoneOverwrite.allow), permissionBits(everyoneOverwrite.deny));
  }

  let roleAllow = 0n;
  let roleDeny = 0n;
  for (const overwrite of overwrites) {
    if (isRoleOverwrite(overwrite) && String(overwrite.id) !== guildId && roleIds.has(String(overwrite.id))) {
      roleAllow |= permissionBits(overwrite.allow);
      roleDeny |= permissionBits(overwrite.deny);
    }
  }
  permissions = apply(permissions, roleAllow, roleDeny);

  const memberOverwrite = overwrites.find(o => isMemberOverwrite(o) && String(o.id) === memberUserId);
  if (memberOverwrite) {
    permissions = apply(permissions, permissionBits(memberOverwrite.allow), permissionBits(memberOverwrite.deny));
  }
  return permissions;
}

async function verifyModerationAccess({ api, channelId, expectedGuildId = null }) {
  if (!channelId) {
    return { ok: false, kind: 'scope', error: 'No server channel detected. Open a server text channel first.' };
  }
  const me = await api.request('/users/@me');
  if (!me.ok) return { ok: false, kind: me.kind, status: me.status, error: `Bot identity check failed: ${me.error}` };
  if (me.data?.bot !== true) {
    return { ok: false, kind: 'auth', error: 'This token is not a Discord bot token. Personal session tokens are not accepted here.' };
  }
  const bot = me.data;

  const channelRes = await api.request(`/channels/${encodeURIComponent(channelId)}`);
  if (!channelRes.ok) {
    return { ok: false, kind: channelRes.kind, status: channelRes.status, error: `Channel check failed: ${channelRes.error}` };
  }
  const channel = channelRes.data;
  if (!channel || !channel.guild_id) {
    return { ok: false, kind: 'scope', error: 'The current channel is not a server channel. Server moderation only works in servers.' };
  }
  if (expectedGuildId && String(channel.guild_id) !== String(expectedGuildId)) {
    return { ok: false, kind: 'scope', error: 'Channel does not belong to the detected server. Scope check failed.' };
  }
  if (![0, 5].includes(Number(channel.type))) {
    return { ok: false, kind: 'scope', error: 'Only standard and announcement server text channels are supported.' };
  }

  const guildRes = await api.request(`/guilds/${encodeURIComponent(channel.guild_id)}`);
  if (!guildRes.ok) {
    return { ok: false, kind: guildRes.kind, status: guildRes.status, error: `Server check failed: ${guildRes.error}` };
  }
  const guild = guildRes.data;

  const memberRes = await api.request(`/guilds/${encodeURIComponent(channel.guild_id)}/members/${encodeURIComponent(bot.id)}`);
  if (!memberRes.ok) {
    return { ok: false, kind: memberRes.kind, status: memberRes.status, error: `Bot membership check failed: ${memberRes.error}` };
  }
  const member = memberRes.data;

  const rolesRes = await api.request(`/guilds/${encodeURIComponent(channel.guild_id)}/roles`);
  if (!rolesRes.ok) {
    return { ok: false, kind: rolesRes.kind, status: rolesRes.status, error: `Role check failed: ${rolesRes.error}` };
  }
  if (!Array.isArray(rolesRes.data)) {
    return { ok: false, kind: 'request', error: 'Unexpected response while loading server roles.' };
  }

  const permissions = computeChannelPermissions({ guild, member, roles: rolesRes.data, channel, userId: bot.id });
  const missing = REQUIRED_MOD_PERMS & ~permissions;
  if (missing !== 0n) {
    return {
      ok: false,
      kind: 'permission',
      error: `Bot is missing required permissions: ${missingPermissionNames(missing).join(', ')}`,
      bot,
      guild,
      channel,
      member,
      permissions,
      missing,
    };
  }
  return { ok: true, bot, guild, channel, member, permissions, required: REQUIRED_MOD_PERMS };
}

function parseFilterDate(value, endOfDay = false) {
  if (!value || typeof value !== 'string') return NaN;
  const trimmed = value.trim();
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    const [, y, m, d] = match;
    return new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      endOfDay ? 23 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 999 : 0,
    ).getTime();
  }
  return Date.parse(trimmed);
}

function applyMessageFilters(messages, filters = {}) {
  const content = String(filters.content || '').trim().toLowerCase();
  const authorId = String(filters.authorId || '').trim();
  const fromMs = parseFilterDate(filters.from, false);
  const toMs = parseFilterDate(filters.to, true);
  return (Array.isArray(messages) ? messages : []).filter(message => {
    if (!message) return false;
    if (content && !String(message.content || '').toLowerCase().includes(content)) return false;
    if (authorId && String(message.author?.id ?? '') !== authorId) return false;
    const timestamp = Date.parse(message.timestamp);
    if (Number.isFinite(fromMs) && (!Number.isFinite(timestamp) || timestamp < fromMs)) return false;
    if (Number.isFinite(toMs) && (!Number.isFinite(timestamp) || timestamp > toMs)) return false;
    return true;
  });
}

async function loadModerationPreview(api, channelId, filters = {}) {
  const res = await api.request(`/channels/${encodeURIComponent(channelId)}/messages?limit=100`);
  if (!res.ok) return res;
  if (!Array.isArray(res.data)) {
    return { ok: false, status: res.status, kind: 'request', error: 'Unexpected message response from Discord' };
  }
  const messages = applyMessageFilters(res.data, filters);
  return { ok: true, status: res.status, messages, fetchedCount: res.data.length };
}

const DELETE_STOP_KINDS = new Set(['auth', 'permission', 'security', 'rate_limit', 'network', 'server']);

async function deleteSelectedMessages({ api, channelId, messages, selectedIds, onProgress }) {
  const selected = new Set((selectedIds || []).map(String));
  const targets = (Array.isArray(messages) ? messages : []).filter(m => m && selected.has(String(m.id)));
  const result = {
    attempted: 0,
    deleted: 0,
    failed: 0,
    stopped: false,
    stopReason: null,
    failures: [],
  };

  for (const message of targets) {
    result.attempted++;
    const res = await api.request(
      `/channels/${encodeURIComponent(channelId)}/messages/${encodeURIComponent(message.id)}`,
      { method: 'DELETE' },
    );
    if (res.ok) {
      result.deleted++;
      if (onProgress) onProgress({ type: 'deleted', message, result: res });
      continue;
    }
    result.failed++;
    result.failures.push({ id: message.id, kind: res.kind, status: res.status, error: res.error });
    if (onProgress) onProgress({ type: 'failed', message, result: res });
    if (DELETE_STOP_KINDS.has(res.kind)) {
      result.stopped = true;
      result.stopReason = { kind: res.kind, status: res.status, error: res.error };
      break;
    }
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

  let authorId = authorObj?.id != null ? String(authorObj.id) : stringifyField(authorIdValue);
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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
      <td>${escapeHtml(m.timestamp)}</td>
      <td>${escapeHtml(m.author)}${m.authorId ? ` <span class="muted">(${escapeHtml(m.authorId)})</span>` : ''}</td>
      <td>${escapeHtml(m.channelName || m.channelId || '')}</td>
      <td class="content">${escapeHtml(m.content).replace(/\n/g, '<br>')}</td>
      <td><code>${escapeHtml(m.id)}</code></td>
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
<p class="muted">Exported ${escapeHtml(generatedAt)} · ${list.length} message${list.length === 1 ? '' : 's'}</p>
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

function renderPreviewList(container, messages, { selectable = false } = {}) {
  if (!container) return;
  if (!messages.length) {
    container.innerHTML = '<div class="ddpg-empty">No messages to show.</div>';
    return;
  }
  container.innerHTML = messages.map((message, index) => {
    const author = message.author?.username || message.author?.global_name || message.author?.globalName || message.author?.id || message.author || 'Unknown';
    const content = String(message.content || '(no text content)');
    const truncated = content.length > 500 ? `${content.slice(0, 500)}…` : content;
    const checkbox = selectable
      ? `<input type="checkbox" class="ddpg-msg-check" data-message-id="${esc(message.id)}" aria-label="Select message ${esc(message.id)}">`
      : '';
    return `<div class="ddpg-msg" data-index="${index}">
      ${checkbox}
      <div class="ddpg-msg-main">
        <div class="ddpg-msg-meta"><span class="ddpg-msg-author">${esc(author)}</span><span>${esc(fmtTime(message.timestamp))}</span></div>
        <div class="ddpg-msg-content">${esc(truncated).replace(/\n/g, '<br>')}</div>
        <div class="ddpg-msg-id">ID: ${esc(message.id)}</div>
      </div>
    </div>`;
  }).join('');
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
.ddpg-callout.error{border-left-color:#ed4245}
.ddpg-callout.ok{border-left-color:#23a55a}
.ddpg-label{display:block;font-weight:600;margin:10px 0 4px;color:#dbdee1}
.ddpg-input{width:100%;box-sizing:border-box;background:#111214;border:1px solid #3f4147;border-radius:6px;color:#f2f3f5;padding:8px 10px;font:inherit}
.ddpg-input:focus{outline:2px solid #5865f2;outline-offset:-1px}
.ddpg-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}
.ddpg-row.end{justify-content:flex-end}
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
.ddpg-advanced{margin:10px 0;padding:8px 10px;border:1px solid #3f4147;border-radius:8px;background:#232428}
.ddpg-advanced summary{cursor:pointer;font-weight:600}
.ddpg-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
@media(max-width:460px){.ddpg-grid{grid-template-columns:1fr}}
.ddpg-message-list{margin:8px 0;max-height:240px;overflow-y:auto;border:1px solid #3f4147;border-radius:8px;background:#111214}
.ddpg-msg{display:flex;gap:8px;padding:8px 10px;border-bottom:1px solid #2b2d31}
.ddpg-msg:last-child{border-bottom:0}
.ddpg-msg-main{min-width:0;flex:1}
.ddpg-msg-meta{display:flex;gap:8px;font-size:11px;color:#949ba4;flex-wrap:wrap}
.ddpg-msg-author{color:#dbdee1;font-weight:600}
.ddpg-msg-content{margin-top:3px;word-break:break-word}
.ddpg-msg-id{font-size:10px;color:#6d6f78;margin-top:3px}
.ddpg-empty{padding:12px;color:#949ba4}
.ddpg-check{display:flex;gap:8px;align-items:flex-start;margin:8px 0;color:#dbdee1;font-size:12px}
.ddpg-check input{margin-top:2px}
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
        <div class="ddpg-sub">Safe server moderation · local history · session capture · v${esc(VERSION)}</div>
      </div>
      <button type="button" class="ddpg-close" id="ddpg-close" aria-label="Close">×</button>
    </header>
    <nav class="ddpg-tabs" role="tablist">
      <button type="button" class="ddpg-tab ddpg-active" data-tab="personal">Personal</button>
      <button type="button" class="ddpg-tab" data-tab="moderation">Server moderation</button>
      <button type="button" class="ddpg-tab" data-tab="local">Local data</button>
      <button type="button" class="ddpg-tab" data-tab="session">Session</button>
    </nav>
    <div class="ddpg-body">
      <section class="ddpg-pane ddpg-active" data-pane="personal">
        <div class="ddpg-callout warn"><strong>Personal-account bulk automation is disabled.</strong> This tool does not bulk-delete your personal messages and does not use your personal session token for automated requests.</div>
        <h3>Clean up personal messages manually</h3>
        <ol>
          <li>Open the conversation in Discord and use Discord's native message menu to delete messages yourself, one at a time.</li>
          <li>You can review your own history locally first: request Discord's official data package, then import its files in the <strong>Local data</strong> tab.</li>
          <li>Nothing from the data package is uploaded anywhere; import and export happen entirely in this browser.</li>
        </ol>
        <div class="ddpg-callout">For server moderation, use the <strong>Server moderation</strong> tab with an explicitly authorized Discord application bot token. Bot credentials are entered at runtime and never embedded in this script.</div>
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn secondary" data-goto="local">Open Local data</button>
          <button type="button" class="ddpg-btn secondary" data-goto="moderation">Open Server moderation</button>
        </div>
        <a class="ddpg-link" href="${esc(DATA_PACKAGE_URL)}" target="_blank" rel="noopener noreferrer">Request your Discord data package</a>
      </section>

      <section class="ddpg-pane" data-pane="moderation">
        <div class="ddpg-callout warn"><strong>Authorized server moderation only.</strong> Use a dedicated Discord application bot with View Channel, Read Message History and Manage Messages. Only messages shown in the preview can be deleted, and only after explicit confirmation. The bot token stays in memory and is never saved or embedded in this script.</div>
        <label class="ddpg-label" for="ddpg-bot-token">Bot token (session only)</label>
        <input class="ddpg-input" id="ddpg-bot-token" type="password" autocomplete="off" spellcheck="false" placeholder="Discord bot token">
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn" id="ddpg-verify">Verify bot &amp; permissions</button>
          <button type="button" class="ddpg-btn secondary" id="ddpg-clear-bot">Clear bot token</button>
        </div>
        <div class="ddpg-context" id="ddpg-mod-context"></div>
        <div class="ddpg-status" id="ddpg-verify-status"></div>
        <details class="ddpg-advanced">
          <summary>Advanced filters</summary>
          <div class="ddpg-grid">
            <label class="ddpg-label">Content contains
              <input class="ddpg-input" id="ddpg-filter-content" type="text" placeholder="Optional text filter">
            </label>
            <label class="ddpg-label">Author ID (optional)
              <input class="ddpg-input" id="ddpg-filter-author" type="text" placeholder="Discord user ID">
            </label>
            <label class="ddpg-label">From date
              <input class="ddpg-input" id="ddpg-filter-from" type="date">
            </label>
            <label class="ddpg-label">To date
              <input class="ddpg-input" id="ddpg-filter-to" type="date">
            </label>
          </div>
        </details>
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn" id="ddpg-load-preview" disabled>Load review preview</button>
        </div>
        <div class="ddpg-status" id="ddpg-preview-summary"></div>
        <label class="ddpg-check" id="ddpg-select-all-wrap" style="display:none">
          <input type="checkbox" id="ddpg-select-all"> Select all displayed messages
        </label>
        <div class="ddpg-message-list" id="ddpg-preview-list"></div>
        <label class="ddpg-check">
          <input type="checkbox" id="ddpg-confirm-delete" disabled>
          <span>I reviewed the selected messages and confirm permanent deletion.</span>
        </label>
        <div class="ddpg-row">
          <button type="button" class="ddpg-btn danger" id="ddpg-delete" disabled>Delete selected messages</button>
        </div>
        <div class="ddpg-log" id="ddpg-mod-log"></div>
      </section>

      <section class="ddpg-pane" data-pane="local">
        <div class="ddpg-callout"><strong>Local only.</strong> Import files from Discord's official data package (messages JSON/CSV) to review and export your message history. No credentials are requested and no network requests are made by this tab.</div>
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
        <div class="ddpg-callout">Need the package? <a class="ddpg-link" href="${esc(DATA_PACKAGE_URL)}" target="_blank" rel="noopener noreferrer">Request your Discord data package</a>. After importing, use <strong>Personal</strong> guidance to review and delete manually in Discord.</div>
      </section>

      <section class="ddpg-pane" data-pane="session">
        <div class="ddpg-callout"><strong>Session capture is local and automatic.</strong> When this interface opens, the script reads the current Discord session token and account/channel context from the page in memory. It works without DevTools being open. Captured credentials are never used for automated personal-account requests, logged, persisted or sent anywhere.</div>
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
  panel.querySelectorAll('[data-goto]').forEach(btn => btn.addEventListener('click', () => activateTab(btn.dataset.goto)));

  const botTokenInput = q('#ddpg-bot-token');
  const verifyBtn = q('#ddpg-verify');
  const clearBotBtn = q('#ddpg-clear-bot');
  const modContextEl = q('#ddpg-mod-context');
  const verifyStatusEl = q('#ddpg-verify-status');
  const previewSummaryEl = q('#ddpg-preview-summary');
  const previewListEl = q('#ddpg-preview-list');
  const selectAllWrap = q('#ddpg-select-all-wrap');
  const selectAllCheck = q('#ddpg-select-all');
  const confirmDeleteCheck = q('#ddpg-confirm-delete');
  const deleteBtn = q('#ddpg-delete');
  const loadPreviewBtn = q('#ddpg-load-preview');
  const modLogEl = q('#ddpg-mod-log');
  const filterContent = q('#ddpg-filter-content');
  const filterAuthor = q('#ddpg-filter-author');
  const filterFrom = q('#ddpg-filter-from');
  const filterTo = q('#ddpg-filter-to');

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

  let verified = null;
  let previewMessages = [];
  let selectedIds = new Set();
  let importedMessages = [];
  let lastWebpackScan = 0;
  let webpackScanAttempts = 0;
  let lastAccountScan = 0;
  let accountScanAttempts = 0;
  let sessionNotice = '';
  let sessionCaptureFailed = false;
  let openInterval = null;
  let busy = false;

  const appendModLog = line => {
    modLogEl.textContent += `${line}\n`;
    modLogEl.scrollTop = modLogEl.scrollHeight;
  };

  const renderContext = () => {
    const ctx = store.context;
    const locationText = ctx.channelId
      ? `Detected channel: ${ctx.channelId}${ctx.guildId ? ` · Server: ${ctx.guildId}` : ' · DM (no server)'}`
      : 'No Discord channel detected in the current URL.';
    modContextEl.textContent = locationText;
    if (!ctx.channelId || !ctx.guildId) {
      modContextEl.textContent += ctx.isDM ? ' Server moderation is unavailable in DMs.' : '';
    }
  };

  const resetPreview = () => {
    previewMessages = [];
    selectedIds = new Set();
    previewListEl.innerHTML = '';
    previewSummaryEl.textContent = '';
    selectAllWrap.style.display = 'none';
    selectAllCheck.checked = false;
    confirmDeleteCheck.checked = false;
    confirmDeleteCheck.disabled = true;
    deleteBtn.disabled = true;
  };

  const updateDeleteButton = () => {
    deleteBtn.disabled = busy || !confirmDeleteCheck.checked || selectedIds.size === 0;
  };

  const resetVerified = (message = '') => {
    verified = null;
    loadPreviewBtn.disabled = true;
    resetPreview();
    if (message) verifyStatusEl.textContent = message;
  };

  const renderSession = () => {
    const snap = store.snapshot();
    if (snap.token) sessionCaptureFailed = false;
    const entries = [
      ['Token', snap.token ? `${maskToken(snap.token)} (${snap.tokenSource || 'captured'})` : (sessionCaptureFailed ? 'Capture failed' : 'Waiting for Discord session token…')],
      ['Captured at', snap.capturedAt ? fmtTime(snap.capturedAt) : '—'],
      ['Account', snap.account ? `${snap.account.username} (${snap.account.id})` : 'Not available locally'],
      ['Current channel', snap.context.channelId || '—'],
      ['Current server', snap.context.guildId || (snap.context.isDM ? 'DM / no server' : '—')],
    ];
    sessionKv.innerHTML = entries.map(([key, value]) => `<dt>${esc(key)}</dt><dd>${esc(value)}</dd>`).join('');
    if (sessionNotice) {
      sessionStatusEl.textContent = sessionNotice;
    } else if (!snap.token && sessionCaptureFailed) {
      sessionStatusEl.textContent = 'Could not capture the session token automatically. Use Recapture after Discord has finished loading. Captured credentials are not used for automated actions.';
    } else if (!snap.token) {
      sessionStatusEl.textContent = 'Waiting for Discord to expose the session token (localStorage, webpack store or an authenticated request).';
    } else if (!snap.account) {
      sessionStatusEl.textContent = 'Token captured locally. Account display is best-effort page data; no personal API request is made to fetch it.';
    } else {
      sessionStatusEl.textContent = 'Session captured locally in memory.';
    }
    renderContext();
    if (verified && verified.channelId !== snap.context.channelId && !busy) {
      resetVerified('Current channel changed. Verify the bot again for the new channel.');
    }
  };

  store.subscribe(renderSession);

  const openPanel = () => {
    panel.classList.add('ddpg-open');
    installCaptureHooks(win, store);
    store.resumeCapture();
    sessionNotice = '';
    sessionCaptureFailed = false;
    webpackScanAttempts = 0;
    accountScanAttempts = 0;
    captureSession(win, document, store, { scanWebpackCache: true });
    const now = Date.now();
    lastWebpackScan = now;
    lastAccountScan = now;
    webpackScanAttempts++;
    accountScanAttempts++;
    renderSession();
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
        } else if (store.token && !store.account && accountScanAttempts < 6 && tick - lastAccountScan > 3000) {
          lastAccountScan = tick;
          accountScanAttempts++;
          captureSession(win, document, store, { scanWebpackCache: true });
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
    if (!busy) {
      store.clearToken();
      botTokenInput.value = '';
      resetVerified();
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

  // ── Moderation tab handlers ──
  botTokenInput.addEventListener('input', () => {
    if (verified) resetVerified('Bot token changed. Verify again.');
  });

  verifyBtn.addEventListener('click', async () => {
    if (busy) return;
    const token = botTokenInput.value.trim();
    if (!token) {
      verifyStatusEl.textContent = 'Enter a Discord bot token first.';
      return;
    }
    captureSession(win, document, store, { scanWebpackCache: false });
    const ctx = store.context;
    if (!ctx.channelId || !ctx.guildId || ctx.isDM) {
      verifyStatusEl.textContent = 'Open a server text channel first. Server moderation does not accept DMs.';
      return;
    }
    busy = true;
    verifyBtn.disabled = true;
    resetVerified();
    verifyStatusEl.textContent = 'Checking bot identity, server membership and channel permissions…';
    try {
      const api = new DiscordApi({ token, tokenType: 'Bot' });
      const result = await verifyModerationAccess({ api, channelId: ctx.channelId, expectedGuildId: ctx.guildId });
      if (!result.ok) {
        resetVerified(`Verification failed (${result.kind || 'error'}): ${result.error}`);
        return;
      }
      verified = {
        token,
        channelId: ctx.channelId,
        channel: result.channel,
        guild: result.guild,
        bot: result.bot,
        permissions: result.permissions,
      };
      verifyStatusEl.textContent = `Verified bot ${result.bot.username} (${result.bot.id}) in ${result.guild.name || result.guild.id}, channel #${result.channel.name || result.channel.id}. Required permissions present.`;
      loadPreviewBtn.disabled = false;
    } catch (err) {
      resetVerified(`Verification error: ${err?.message || 'Unknown error'}`);
    } finally {
      busy = false;
      verifyBtn.disabled = false;
    }
  });

  clearBotBtn.addEventListener('click', () => {
    botTokenInput.value = '';
    resetVerified('Bot token cleared from memory.');
  });

  loadPreviewBtn.addEventListener('click', async () => {
    if (busy || !verified) return;
    busy = true;
    loadPreviewBtn.disabled = true;
    resetPreview();
    previewSummaryEl.textContent = 'Loading the latest 100 messages for review…';
    try {
      const api = new DiscordApi({ token: verified.token, tokenType: 'Bot' });
      const filters = {
        content: filterContent.value,
        authorId: filterAuthor.value,
        from: filterFrom.value,
        to: filterTo.value,
      };
      const result = await loadModerationPreview(api, verified.channelId, filters);
      if (!result.ok) {
        const summary = `Preview failed (${result.kind || 'error'}): ${result.error}`;
        if (result.kind === 'auth' || result.kind === 'permission' || result.kind === 'security') {
          resetVerified(`Preview stopped after a ${result.kind} failure: ${result.error}. Verify the bot again.`);
        }
        previewSummaryEl.textContent = summary;
        return;
      }
      previewMessages = result.messages;
      selectedIds = new Set();
      renderPreviewList(previewListEl, previewMessages, { selectable: true });
      previewSummaryEl.textContent = `Loaded ${result.fetchedCount} recent message(s); ${previewMessages.length} match the filters. Select only the messages you want to delete.`;
      selectAllWrap.style.display = previewMessages.length ? '' : 'none';
      confirmDeleteCheck.disabled = previewMessages.length === 0;
      updateDeleteButton();
    } catch (err) {
      previewSummaryEl.textContent = `Preview error: ${err?.message || 'Unknown error'}`;
    } finally {
      busy = false;
      loadPreviewBtn.disabled = !verified;
    }
  });

  previewListEl.addEventListener('change', event => {
    const checkbox = event.target.closest('.ddpg-msg-check');
    if (!checkbox) return;
    if (checkbox.checked) selectedIds.add(checkbox.dataset.messageId);
    else selectedIds.delete(checkbox.dataset.messageId);
    updateDeleteButton();
  });

  selectAllCheck.addEventListener('change', () => {
    const checkboxes = [...previewListEl.querySelectorAll('.ddpg-msg-check')];
    for (const checkbox of checkboxes) {
      checkbox.checked = selectAllCheck.checked;
      if (selectAllCheck.checked) selectedIds.add(checkbox.dataset.messageId);
      else selectedIds.delete(checkbox.dataset.messageId);
    }
    updateDeleteButton();
  });

  confirmDeleteCheck.addEventListener('change', updateDeleteButton);

  deleteBtn.addEventListener('click', async () => {
    if (busy || !verified || !confirmDeleteCheck.checked || selectedIds.size === 0) return;
    const count = selectedIds.size;
    if (typeof win.confirm === 'function') {
      const ok = win.confirm(`Permanently delete ${count} selected message${count === 1 ? '' : 's'} from channel ${verified.channelId}?`);
      if (!ok) return;
    }
    busy = true;
    deleteBtn.disabled = true;
    loadPreviewBtn.disabled = true;
    verifyBtn.disabled = true;
    modLogEl.textContent = '';
    appendModLog(`Deleting ${count} selected message(s) from channel ${verified.channelId}…`);
    try {
      const api = new DiscordApi({ token: verified.token, tokenType: 'Bot' });
      const result = await deleteSelectedMessages({
        api,
        channelId: verified.channelId,
        messages: previewMessages,
        selectedIds: [...selectedIds],
        onProgress: event => {
          if (event.type === 'deleted') appendModLog(`Deleted ${event.message.id}`);
          else appendModLog(`Failed ${event.message.id}: ${event.result.kind} — ${event.result.error}`);
        },
      });
      appendModLog(`Finished: ${result.deleted} deleted, ${result.failed} failed, ${result.attempted} attempted.`);
      if (result.stopped) {
        appendModLog(`Stopped (${result.stopReason?.kind || 'error'}): ${result.stopReason?.error || 'request failed'}`);
      }
      const summary = `Deletion finished: ${result.deleted} deleted, ${result.failed} failed.`;
      if (result.stopReason?.kind === 'auth' || result.stopReason?.kind === 'permission' || result.stopReason?.kind === 'security') {
        resetVerified(`Operation stopped after a ${result.stopReason.kind} failure: ${result.stopReason.error}. Verify the bot again.`);
      } else {
        confirmDeleteCheck.checked = false;
        confirmDeleteCheck.disabled = true;
        selectAllCheck.checked = false;
        selectedIds.clear();
        previewMessages = [];
        previewListEl.innerHTML = '';
        selectAllWrap.style.display = 'none';
        updateDeleteButton();
      }
      previewSummaryEl.textContent = summary;
    } catch (err) {
      appendModLog(`Delete error: ${err?.message || 'Unknown error'}`);
    } finally {
      busy = false;
      verifyBtn.disabled = false;
      loadPreviewBtn.disabled = !verified;
      updateDeleteButton();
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

  const handleLocalFiles = async (input) => {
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
    webpackScanAttempts = 0;
    accountScanAttempts = 0;
    captureSession(win, document, store, { scanWebpackCache: true });
    const now = Date.now();
    lastWebpackScan = now;
    lastAccountScan = now;
    webpackScanAttempts++;
    accountScanAttempts++;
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
    PERM,
    REQUIRED_MOD_PERMS,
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
    computeChannelPermissions,
    verifyModerationAccess,
    parseFilterDate,
    applyMessageFilters,
    loadModerationPreview,
    deleteSelectedMessages,
    parseCsv,
    normalizeMessageRecord,
    extractMessageArray,
    parseChannelIndex,
    importPackageTexts,
    formatExport,
  };
}
