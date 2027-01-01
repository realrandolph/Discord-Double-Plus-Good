'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../discord-plus.user.js');

const {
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
  increasePacingDelay,
  parseBulldozeDuration,
  EDIT_BEFORE_DELETE_TEXT,
  updatePacingSliders,
  applyJitter,
} = core;

function fakeResponse(status, body, headers = {}) {
  const text = body == null ? '' : (typeof body === 'string' ? body : JSON.stringify(body));
  return {
    status,
    ok: status >= 200 && status < 300,
    headers: {
      get(name) {
        const key = Object.keys(headers).find(k => k.toLowerCase() === name.toLowerCase());
        return key ? headers[key] : null;
      },
    },
    async text() { return text; },
  };
}

test('token parsing handles quotes, Bearer prefix and rejects bot tokens', () => {
  assert.equal(parseTokenValue('  "abc.def"  '), 'abc.def');
  assert.equal(parseTokenValue('Bearer abc.def'), 'abc.def');
  assert.equal(parseTokenValue('Bot abc.def'), null);
  assert.equal(parseTokenValue(''), null);
  assert.equal(parseTokenValue(null), null);
});

test('token extraction supports storage, headers and gateway payloads', () => {
  assert.equal(extractTokenFromStorage({ getItem: key => key === 'token' ? '"stored-token"' : null }), 'stored-token');
  assert.equal(extractTokenFromStorage({ getItem() { throw new Error('blocked'); } }), null);

  assert.equal(extractAuthorizationToken({ Authorization: 'header-token' }), 'header-token');
  assert.equal(extractAuthorizationToken({ get: name => name.toLowerCase() === 'authorization' ? 'Bearer get-token' : null }), 'get-token');
  assert.equal(extractAuthorizationToken([['Authorization', 'array-token']]), 'array-token');
  assert.equal(extractAuthorizationToken({ Authorization: 'Bot bot-token' }), null);

  assert.equal(extractTokenFromGatewayPayload(JSON.stringify({ op: 2, d: { token: 'gateway-token' } })), 'gateway-token');
  assert.equal(extractTokenFromGatewayPayload({ op: 1 }), null);
  assert.equal(extractTokenFromGatewayPayload('not json'), null);
});

test('location context detects guild channels, DMs and other routes', () => {
  assert.deepEqual(
    extractLocationContext({ pathname: '/channels/111/222' }),
    { guildId: '111', channelId: '222', isDM: false },
  );
  assert.deepEqual(
    extractLocationContext({ pathname: '/channels/@me/333' }),
    { guildId: null, channelId: '333', isDM: true },
  );
  assert.deepEqual(
    extractLocationContext({ pathname: '/channels/@me' }),
    { guildId: null, channelId: null, isDM: false },
  );
});

test('session store keeps captured data in memory and can suppress recapture', () => {
  const store = createSessionStore();
  let updates = 0;
  const unsubscribe = store.subscribe(() => { updates++; });

  assert.equal(store.setToken('"token-1"', 'localStorage'), true);
  assert.equal(store.snapshot().token, 'token-1');
  assert.equal(store.snapshot().tokenSource, 'localStorage');
  assert.equal(store.setToken('Bot nope', 'fetch'), false);
  store.setAccount({ id: '42', username: 'tester' });
  store.setContext({ guildId: '1', channelId: '2', isDM: false });
  assert.equal(store.snapshot().account.username, 'tester');
  assert.equal(store.snapshot().context.channelId, '2');
  assert.ok(updates >= 3);

  store.clearToken();
  assert.equal(store.snapshot().token, null);
  assert.equal(store.snapshot().account, null);
  assert.equal(store.captureSuppressed, true);
  assert.equal(store.setToken('token-2', 'fetch'), false);
  store.resumeCapture();
  assert.equal(store.setToken('token-2', 'fetch'), true);
  assert.equal(store.snapshot().token, 'token-2');
  unsubscribe();
});

test('webpack scan finds token and current account from page modules', () => {
  const req = id => {
    if (id === 'token-mod') return { default: { getToken: () => '"wp-token"' } };
    if (id === 'user-mod') return { getCurrentUser: () => ({ id: '99', username: 'page-user' }) };
    return {};
  };
  req.m = {
    'token-mod': function tokenModuleFactory() { return { getToken() {} }; },
    'user-mod': function userModuleFactory() { return { getCurrentUser() {} }; },
  };
  const chunks = {
    length: 0,
    push(chunk) {
      chunk[2](req);
      this.length++;
      return this.length;
    },
    pop() { this.length--; },
  };
  const found = scanWebpack({ webpackChunkdiscord_app: chunks }, { needToken: true, needAccount: true });
  assert.equal(found.token, 'wp-token');
  assert.deepEqual(found.account, { id: '99', username: 'page-user' });
});

test('opening the interface captures token and context automatically without DevTools', () => {
  const store = createSessionStore();
  const win = {
    location: { pathname: '/channels/100/200' },
    localStorage: { getItem: key => key === 'token' ? '"storage-token"' : null },
  };
  const snapshot = captureSession(win, null, store, { scanWebpackCache: false });
  assert.equal(snapshot.token, 'storage-token');
  assert.equal(snapshot.tokenSource, 'localStorage');
  assert.equal(snapshot.context.guildId, '100');
  assert.equal(snapshot.context.channelId, '200');
});

test('capture hooks learn tokens from fetch, XHR and WebSocket traffic', async () => {
  const store = createSessionStore();
  let fetchCalled = false;
  let sent = null;
  class FakeXHR {
    setRequestHeader(name, value) { this.lastHeader = [name, value]; }
  }
  class FakeWebSocket {
    send(data) { sent = data; }
  }
  const win = {
    fetch: async () => { fetchCalled = true; return fakeResponse(200, {}); },
    XMLHttpRequest: FakeXHR,
    WebSocket: FakeWebSocket,
  };
  installCaptureHooks(win, store);

  await win.fetch('https://discord.com/api/v10/users/@me', { headers: { authorization: 'fetch-token' } });
  assert.equal(fetchCalled, true);
  assert.equal(store.snapshot().token, 'fetch-token');
  assert.equal(store.snapshot().tokenSource, 'fetch');

  store.clearToken();
  store.resumeCapture();
  const xhr = new FakeXHR();
  xhr.setRequestHeader('Authorization', 'xhr-token');
  assert.equal(store.snapshot().token, 'xhr-token');
  assert.equal(store.snapshot().tokenSource, 'xhr');

  store.clearToken();
  store.resumeCapture();
  const ws = new FakeWebSocket();
  ws.send(JSON.stringify({ op: 2, d: { token: 'ws-token' } }));
  assert.equal(store.snapshot().token, 'ws-token');
  assert.equal(store.snapshot().tokenSource, 'websocket');
  assert.ok(sent);

  store.clearToken();
  const emptyStore = createSessionStore();
  const noTokenWin = { location: { pathname: '/channels/@me' }, localStorage: { getItem: () => null } };
  assert.equal(captureSession(noTokenWin, null, emptyStore, { scanWebpackCache: false }).token, null);
});

test('API client reports explicit failures, uses raw user-token auth and omits cookies', async () => {
  let calls = 0;
  const api = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    fetchImpl: async () => {
      calls++;
      return fakeResponse(401, { message: '401: Unauthorized' });
    },
  });
  const authResult = await api.request('/users/@me');
  assert.equal(authResult.ok, false);
  assert.equal(authResult.kind, 'auth');
  assert.equal(calls, 1);

  const permissionApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    fetchImpl: async () => fakeResponse(403, { message: 'Missing Permissions' }),
  });
  assert.equal((await permissionApi.request('/channels/1')).kind, 'permission');

  const securityApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    fetchImpl: async () => fakeResponse(400, { captcha_key: ['captcha'], message: 'Captcha required' }),
  });
  assert.equal((await securityApi.request('/channels/1')).kind, 'security');

  const serverApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    fetchImpl: async () => fakeResponse(500, { message: 'Internal error' }),
  });
  assert.equal((await serverApi.request('/channels/1')).kind, 'server');

  const networkApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    fetchImpl: async () => { throw new Error('offline'); },
  });
  assert.equal((await networkApi.request('/channels/1')).kind, 'network');

  let seen = null;
  const okApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-secret',
    fetchImpl: async (url, init) => {
      seen = { url, init };
      return fakeResponse(200, { id: '1' });
    },
  });
  const okResult = await okApi.request('/channels/1/messages/2', { method: 'DELETE' });
  assert.equal(okResult.ok, true);
  assert.equal(seen.url, 'https://discord.com/api/v10/channels/1/messages/2');
  assert.equal(seen.init.headers.Authorization, 'user-secret');
  assert.equal(seen.init.credentials, 'omit');
});

test('API client obeys rate limits, header fallbacks and pre-emptive cooldowns', async () => {
  const sleeps = [];
  let calls = 0;
  const api = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    sleepImpl: async ms => { sleeps.push(ms); },
    fetchImpl: async () => {
      calls++;
      if (calls === 1) return fakeResponse(429, { retry_after: 0.25, message: 'Rate limited' });
      return fakeResponse(200, { ok: true });
    },
  });
  assert.equal((await api.request('/channels/1/messages')).ok, true);
  assert.equal(calls, 2);
  assert.deepEqual(sleeps, [500]);

  const exhaustedSleeps = [];
  let exhaustedCalls = 0;
  const exhaustedApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    max429Retries: 2,
    sleepImpl: async ms => { exhaustedSleeps.push(ms); },
    fetchImpl: async () => {
      exhaustedCalls++;
      return fakeResponse(429, { retry_after: 0.1 });
    },
  });
  const exhausted = await exhaustedApi.request('/channels/1/messages');
  assert.equal(exhausted.ok, false);
  assert.equal(exhausted.kind, 'rate_limit');
  assert.equal(exhaustedCalls, 3);
  assert.deepEqual(exhaustedSleeps, [350, 350]);

  const headerSleeps = [];
  let headerCalls = 0;
  const headerApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    sleepImpl: async ms => { headerSleeps.push(ms); },
    fetchImpl: async () => {
      headerCalls++;
      if (headerCalls === 1) return fakeResponse(429, '', { 'Retry-After': '0.2' });
      return fakeResponse(200, { ok: true });
    },
  });
  assert.equal((await headerApi.request('/channels/1/messages')).ok, true);
  assert.deepEqual(headerSleeps, [450]);

  const cooldownSleeps = [];
  let cooldownCalls = 0;
  const cooldownApi = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    sleepImpl: async ms => { cooldownSleeps.push(ms); },
    fetchImpl: async () => {
      cooldownCalls++;
      if (cooldownCalls === 1) {
        return fakeResponse(200, { ok: true }, { 'X-RateLimit-Remaining': '0', 'X-RateLimit-Reset-After': '0.5' });
      }
      return fakeResponse(200, { ok: true });
    },
  });
  assert.equal((await cooldownApi.request('/channels/1/messages')).ok, true);
  assert.equal((await cooldownApi.request('/channels/1/messages')).ok, true);
  assert.equal(cooldownSleeps.length, 1);
  assert.ok(cooldownSleeps[0] > 400 && cooldownSleeps[0] <= 500);
});

test('API client treats response body read failures as failures', async () => {
  const api = new DiscordApi({
    retryJitterMs: 0,
    token: 'user-token',
    fetchImpl: async () => ({
      status: 204,
      headers: { get: () => null },
      async text() { throw new Error('body read failed'); },
    }),
  });
  const result = await api.request('/channels/1/messages/2', { method: 'DELETE' });
  assert.equal(result.ok, false);
  assert.equal(result.kind, 'request');
});

test('adaptive pacing updates GUI sliders and labels when constraining values', () => {
  const originalDocument = global.document;
  const elements = {
    'dp2-delay': { min: '300', max: '5000', value: '' },
    'dp2-delay-lbl': { textContent: '' },
    'dp2-edit-delay': { min: '300', max: '5000', value: '' },
    'dp2-edit-delay-lbl': { textContent: '' },
    'dp2-fetch-delay': { min: '100', max: '5000', value: '' },
    'dp2-fetch-delay-lbl': { textContent: '' },
  };
  global.document = { getElementById: id => elements[id] || null };
  try {
    updatePacingSliders({ deleteMs: 1250, editMs: 2750, fetchMs: 6000 });
    assert.equal(elements['dp2-delay'].value, '1250');
    assert.equal(elements['dp2-delay-lbl'].textContent, '1250ms');
    assert.equal(elements['dp2-edit-delay'].value, '2750');
    assert.equal(elements['dp2-edit-delay-lbl'].textContent, '2750ms');
    assert.equal(elements['dp2-fetch-delay'].value, '5000');
    assert.equal(elements['dp2-fetch-delay-lbl'].textContent, '5000ms');
  } finally {
    global.document = originalDocument;
  }
});

test('bulldoze duration parser accepts h/m/s strings and defaults bare numbers to minutes', () => {
  assert.equal(parseBulldozeDuration('30'), 30 * 60000);
  assert.equal(parseBulldozeDuration('30m'), 30 * 60000);
  assert.equal(parseBulldozeDuration('45s'), 45000);
  assert.equal(parseBulldozeDuration('2h'), 2 * 3600000);
  assert.equal(parseBulldozeDuration('1h30m'), 90 * 60000);
  assert.equal(parseBulldozeDuration('1h 30m 15s'), 3600000 + 30 * 60000 + 15000);
  assert.equal(parseBulldozeDuration('0'), null);
  assert.equal(parseBulldozeDuration('abc'), null);
  assert.equal(parseBulldozeDuration('1h30'), null);
  assert.equal(parseBulldozeDuration(''), null);
});

test('applyJitter adds bounded randomized delay and API retries include jitter', async () => {
  assert.equal(applyJitter(100, 50, () => 0), 100);
  assert.equal(applyJitter(100, 50, () => 0.5), 125);
  assert.equal(applyJitter(100, 50, () => 0.999), 149);
  assert.equal(applyJitter(100, 0, () => 0.9), 100);
  assert.equal(increasePacingDelay(1000, 250, 5000), 1250);
  assert.equal(increasePacingDelay(4950, 250, 5000), 5000);
  assert.equal(increasePacingDelay(0, 250, 5000), 250);

  const originalRandom = Math.random;
  Math.random = () => 0.5;
  try {
    const sleeps = [];
    let calls = 0;
    let rateLimitHit = null;
    const api = new DiscordApi({
      token: 'user-token',
      retryBufferMs: 250,
      retryJitterMs: 100,
      sleepImpl: async ms => { sleeps.push(ms); },
      onRateLimit: waitSeconds => { rateLimitHit = waitSeconds; },
      fetchImpl: async () => {
        calls++;
        if (calls === 1) return fakeResponse(429, { retry_after: 0.25 });
        return fakeResponse(200, { ok: true });
      },
    });
    assert.equal((await api.request('/channels/1/messages')).ok, true);
    assert.deepEqual(sleeps, [550]);
    assert.equal(rateLimitHit, 0.25);
  } finally {
    Math.random = originalRandom;
  }
});

test('pacing delay callbacks are re-evaluated for each mutation', async () => {
  const sleeps = [];
  let currentDelay = 100;
  const api = {
    request: async (route, options = {}) => {
      if (options.method === 'DELETE') return { ok: true, status: 204, data: null };
      return {
        ok: true,
        status: 200,
        data: [
          { id: '3', channel_id: '10', author: { id: 'me' }, content: '.', timestamp: '2024-01-01T12:00:00Z' },
          { id: '2', channel_id: '10', author: { id: 'me' }, content: '.', timestamp: '2024-01-01T11:00:00Z' },
          { id: '1', channel_id: '10', author: { id: 'me' }, content: '.', timestamp: '2024-01-01T10:00:00Z' },
        ],
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
    delayMs: () => { const value = currentDelay; currentDelay += 100; return value; },
    jitterMs: 0,
    sleepImpl: async ms => { sleeps.push(ms); },
  });
  assert.equal(result.deleted, 3);
  assert.deepEqual(sleeps, [100, 200]);
});

test('fetchCurrentUser validates and normalizes the current account', async () => {
  const ok = await fetchCurrentUser({
    request: async route => {
      assert.equal(route, '/users/@me');
      return { ok: true, status: 200, data: { id: '42', username: 'alice', global_name: 'Alice' } };
    },
  });
  assert.deepEqual(ok.user, { id: '42', username: 'alice' });

  const authFail = await fetchCurrentUser({
    request: async () => ({ ok: false, status: 401, kind: 'auth', error: 'Unauthorized' }),
  });
  assert.equal(authFail.ok, false);
  assert.equal(authFail.kind, 'auth');

  const malformed = await fetchCurrentUser({ request: async () => ({ ok: true, status: 200, data: {} }) });
  assert.equal(malformed.ok, false);
});

test('bulk deletion paginates the whole channel and deletes only the logged-in account messages', async () => {
  const requested = [];
  const deletes = [];
  const page1 = Array.from({ length: 100 }, (_, index) => ({
    id: String(200 - index),
    author: { id: index % 10 === 0 ? 'me' : 'other' },
    content: `page 1 message ${index}`,
  }));
  const page2 = [
    { id: '100', author: { id: 'me' }, content: 'mine 100' },
    { id: '99', author: { id: 'other' }, content: 'other 99' },
  ];
  let pageCalls = 0;
  const api = {
    request: async (route, options = {}) => {
      requested.push([route, options.method || 'GET']);
      if (options.method === 'DELETE') {
        deletes.push(route);
        return { ok: true, status: 204, data: null };
      }
      pageCalls++;
      if (route.includes('&before=101')) return { ok: true, status: 200, data: page2 };
      return { ok: true, status: 200, data: page1 };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
  });
  assert.equal(result.pages, 2);
  assert.equal(result.scanned, 102);
  assert.equal(result.ownFound, 11);
  assert.equal(result.attempted, 11);
  assert.equal(result.deleted, 11);
  assert.equal(result.failed, 0);
  assert.equal(result.stopped, false);
  assert.equal(deletes.length, 11);
  assert.deepEqual(deletes, [
    '/channels/10/messages/200',
    '/channels/10/messages/190',
    '/channels/10/messages/180',
    '/channels/10/messages/170',
    '/channels/10/messages/160',
    '/channels/10/messages/150',
    '/channels/10/messages/140',
    '/channels/10/messages/130',
    '/channels/10/messages/120',
    '/channels/10/messages/110',
    '/channels/10/messages/100',
  ]);
  assert.equal(pageCalls, 2);
  assert.ok(requested.some(([route]) => route === '/channels/10/messages?limit=100'));
  assert.ok(requested.some(([route]) => route === '/channels/10/messages?limit=100&before=101'));
});

test('bulk deletion handles stop requests and partial failures without deleting other authors', async () => {
  const deletes = [];
  let stop = false;
  const api = {
    request: async (route, options = {}) => {
      if (options.method === 'DELETE') {
        deletes.push(route);
        if (route.endsWith('/messages/3')) return { ok: false, status: 404, kind: 'request', error: 'Unknown Message' };
        return { ok: true, status: 204, data: null };
      }
      return {
        ok: true,
        status: 200,
        data: [
          { id: '5', author: { id: 'me' } },
          { id: '4', author: { id: 'other' } },
          { id: '3', author: { id: 'me' } },
          { id: '2', author: { id: 'me' } },
        ],
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
    onProgress: event => {
      if (event.type === 'deleted' && event.message.id === '5') stop = true;
    },
    shouldStop: () => stop,
  });
  assert.equal(result.stopped, true);
  assert.equal(result.stopReason.kind, 'cancelled');
  assert.equal(result.deleted, 1);
  assert.deepEqual(deletes, ['/channels/10/messages/5']);

  const continuedDeletes = [];
  const continued = await deleteOwnMessagesInChannel({
    api: {
      request: async (route, options = {}) => {
        if (options.method === 'DELETE') {
          continuedDeletes.push(route);
          if (route.endsWith('/messages/3')) return { ok: false, status: 404, kind: 'request', error: 'Unknown Message' };
          return { ok: true, status: 204, data: null };
        }
        return {
          ok: true,
          status: 200,
          data: [
            { id: '3', author: { id: 'me' } },
            { id: '2', author: { id: 'me' } },
          ],
        };
      },
    },
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
  });
  assert.equal(continued.stopped, false);
  assert.equal(continued.deleted, 1);
  assert.equal(continued.failed, 1);
  assert.deepEqual(continuedDeletes, ['/channels/10/messages/3', '/channels/10/messages/2']);
});

test('bulk deletion stops immediately on auth, permission and security failures', async () => {
  for (const kind of ['auth', 'permission', 'security']) {
    const requested = [];
    const result = await deleteOwnMessagesInChannel({
      api: {
        request: async (route, options = {}) => {
          requested.push([route, options.method || 'GET']);
          if (!options.method) {
            return { ok: true, status: 200, data: [{ id: '1', author: { id: 'me' } }, { id: '2', author: { id: 'me' } }] };
          }
          if (route.endsWith('/messages/1')) return { ok: true, status: 204, data: null };
          return { ok: false, status: 403, kind, error: 'stopped' };
        },
      },
      channelId: '10',
      userId: 'me',
      strategy: 'history',
    editBeforeDelete: false,
    });
    assert.equal(result.stopped, true);
    assert.equal(result.stopReason.kind, kind);
    assert.equal(result.deleted, 1);
    assert.equal(result.failed, 1);
    assert.equal(requested.filter(([, method]) => method === 'DELETE').length, 2);
  }
});

test('message filters honor content, dates, links, files and pinned state', () => {
  const base = { id: '1', author: { id: 'me' }, content: 'hello', timestamp: '2024-01-01T12:00:00Z', pinned: false };
  assert.equal(matchesMessageFilters({ ...base, content: 'Hello WORLD' }, { content: 'world' }), true);
  assert.equal(matchesMessageFilters(base, { content: 'nope' }), false);
  assert.equal(matchesMessageFilters({ ...base, timestamp: '2023-12-31T12:00:00Z' }, { minDate: new Date(2024, 0, 1) }), false);
  assert.equal(matchesMessageFilters(base, { maxDate: new Date(2024, 0, 2) }), true);
  assert.equal(matchesMessageFilters({ ...base, content: 'see https://example.com' }, { hasLink: true }), true);
  assert.equal(matchesMessageFilters(base, { hasLink: true }), false);
  const withFile = { ...base, attachments: [{ url: 'https://cdn.example/file.png' }] };
  assert.equal(matchesMessageFilters(withFile, { hasFile: true }), true);
  assert.equal(matchesMessageFilters(base, { hasFile: true }), false);
  assert.equal(matchesMessageFilters({ ...base, pinned: true }, { pinned: true }), true);
  assert.equal(matchesMessageFilters(base, { pinned: true }), false);
});

test('scanning emits page progress even when pages contain no matching messages', async () => {
  const events = [];
  const page = Array.from({ length: 100 }, (_, index) => ({
    id: String(200 - index),
    author: { id: 'other' },
    timestamp: '2024-01-01T12:00:00Z',
    content: 'other message',
  }));
  let calls = 0;
  const result = await deleteOwnMessagesInChannel({
    api: {
      request: async () => {
        calls++;
        return { ok: true, status: 200, data: calls === 1 ? page : [] };
      },
    },
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
    onProgress: event => events.push({ type: event.type, pages: event.progress.pages, scanned: event.progress.scanned }),
  });
  assert.equal(result.scanned, 100);
  assert.equal(result.deleted, 0);
  assert.deepEqual(events, [{ type: 'page', pages: 1, scanned: 100 }]);
});

test('bulk deletion applies delete and fetch pacing delays', async () => {
  const sleeps = [];
  const page = Array.from({ length: 100 }, (_, index) => ({
    id: String(1000 - index),
    author: { id: index === 0 ? 'me' : 'other' },
    timestamp: '2024-01-01T12:00:00Z',
    content: 'message',
  }));
  let pageCalls = 0;
  const result = await deleteOwnMessagesInChannel({
    api: {
      request: async (route, options = {}) => {
        if (options.method === 'DELETE') return { ok: true, status: 204, data: null };
        pageCalls++;
        return { ok: true, status: 200, data: pageCalls === 1 ? page : [] };
      },
    },
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
    delayMs: 500,
    jitterMs: 0,
    fetchDelayMs: 300,
    sleepImpl: async ms => { sleeps.push(ms); },
  });
  assert.equal(result.deleted, 1);
  assert.deepEqual(sleeps, [300]);
});

test('bulk deletion stops if fetching messages fails', async () => {
  const result = await deleteOwnMessagesInChannel({
    api: { request: async () => ({ ok: false, status: 401, kind: 'auth', error: 'Unauthorized' }) },
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    editBeforeDelete: false,
  });
  assert.equal(result.stopped, true);
  assert.equal(result.stopReason.kind, 'auth');
  assert.equal(result.deleted, 0);
});

test('search strategy uses Discord search endpoint, flattens results and deletes only matching channel/author messages', async () => {
  const requested = [];
  const deletes = [];
  const api = {
    request: async (route, options = {}) => {
      requested.push([route, options.method || 'GET']);
      if (options.method === 'DELETE') {
        deletes.push(route);
        return { ok: true, status: 204, data: null };
      }
      return {
        ok: true,
        status: 200,
        data: {
          total_results: 3,
          messages: [
            [{ id: '50', channel_id: '10', author: { id: 'me' }, content: 'mine', timestamp: '2024-01-01T12:00:00Z' }],
            [{ id: '49', channel_id: '10', author: { id: 'other' }, content: 'other', timestamp: '2024-01-01T12:00:00Z' }],
            [{ id: '48', channel_id: '99', author: { id: 'me' }, content: 'wrong channel', timestamp: '2024-01-01T12:00:00Z' }],
          ],
        },
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    guildId: '20',
    userId: 'me',
    filters: { content: 'mine' },
    strategy: 'auto',
    editBeforeDelete: false,
  });
  assert.equal(result.strategy, 'guild-search');
  assert.equal(result.pages, 1);
  assert.equal(result.scanned, 3);
  assert.equal(result.ownFound, 1);
  assert.equal(result.deleted, 1);
  assert.equal(result.stopped, false);
  assert.deepEqual(deletes, ['/channels/10/messages/50']);
  const searchUrl = requested[0][0];
  assert.match(searchUrl, /^\/guilds\/20\/messages\/search\?/);
  const params = new URLSearchParams(searchUrl.split('?')[1]);
  assert.equal(params.get('author_id'), 'me');
  assert.equal(params.get('channel_id'), '10');
  assert.equal(params.get('content'), 'mine');
  assert.equal(params.get('limit'), '25');
});

test('search strategy pages with max_id and retries 202 with delay', async () => {
  const searches = [];
  const sleeps = [];
  let searchCalls = 0;
  const firstPage = Array.from({ length: 25 }, (_, index) => ({
    id: String(1000 - index),
    channel_id: '10',
    author: { id: index === 0 ? 'me' : 'other' },
    content: 'x',
    timestamp: '2024-01-01T12:00:00Z',
  }));
  const api = {
    request: async (route, options = {}) => {
      if (options.method === 'DELETE') return { ok: true, status: 204, data: null };
      searchCalls++;
      searches.push(route);
      if (searchCalls === 1) return { ok: true, status: 202, data: {} };
      const params = new URLSearchParams(route.split('?')[1]);
      if (params.get('max_id')) {
        return { ok: true, status: 200, data: { messages: [[{ id: '900', channel_id: '10', author: { id: 'me' }, content: 'x', timestamp: '2024-01-01T12:00:00Z' }]] } };
      }
      return { ok: true, status: 200, data: { messages: firstPage.map(m => [m]) } };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    guildId: '20',
    userId: 'me',
    strategy: 'auto',
    editBeforeDelete: false,
    fetchDelayMs: 100,
    sleepImpl: async ms => { sleeps.push(ms); },
  });
  assert.equal(result.strategy, 'guild-search');
  assert.equal(result.pages, 2);
  assert.equal(result.deleted, 2);
  assert.equal(searchCalls, 3);
  assert.deepEqual(sleeps, [2000, 100]);
  const page2 = new URLSearchParams(searches[2].split('?')[1]);
  assert.equal(page2.get('max_id'), '975');
});

test('search strategy falls back to history when search endpoint is unavailable', async () => {
  const requested = [];
  const events = [];
  const api = {
    request: async (route, options = {}) => {
      requested.push([route, options.method || 'GET']);
      if (route.includes('/messages/search')) {
        return { ok: false, status: 404, kind: 'request', error: 'Unknown endpoint' };
      }
      if (options.method === 'DELETE') return { ok: true, status: 204, data: null };
      return {
        ok: true,
        status: 200,
        data: [{ id: '1', channel_id: '10', author: { id: 'me' }, content: 'mine', timestamp: '2024-01-01T12:00:00Z' }],
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'auto',
    editBeforeDelete: false,
    onProgress: event => events.push(event.type),
  });
  assert.equal(result.strategy, 'history');
  assert.equal(result.deleted, 1);
  assert.ok(events.includes('fallback'));
  assert.ok(requested.some(([route]) => route.includes('/channels/10/messages/search')));
  assert.ok(requested.some(([route]) => route.includes('/channels/10/messages?limit=100')));
});

test('search strategy does not hide authentication failures behind fallback', async () => {
  const requested = [];
  const result = await deleteOwnMessagesInChannel({
    api: {
      request: async (route, options = {}) => {
        requested.push([route, options.method || 'GET']);
        return { ok: false, status: 401, kind: 'auth', error: 'Unauthorized' };
      },
    },
    channelId: '10',
    guildId: '20',
    userId: 'me',
    strategy: 'auto',
    editBeforeDelete: false,
  });
  assert.equal(result.strategy, 'guild-search');
  assert.equal(result.stopped, true);
  assert.equal(result.stopReason.kind, 'auth');
  assert.equal(requested.length, 1);
});

test('bulk deletion overwrites each message before deleting and paces both mutations', async () => {
  const calls = [];
  const sleeps = [];
  const api = {
    request: async (route, options = {}) => {
      const method = options.method || 'GET';
      calls.push({ route, method, body: options.body });
      if (method === 'PATCH') return { ok: true, status: 200, data: { id: '1', content: EDIT_BEFORE_DELETE_TEXT } };
      if (method === 'DELETE') return { ok: true, status: 204, data: null };
      return {
        ok: true,
        status: 200,
        data: [
          { id: '2', channel_id: '10', author: { id: 'me' }, content: 'original two', timestamp: '2024-01-01T12:00:00Z' },
          { id: '1', channel_id: '10', author: { id: 'me' }, content: 'original one', timestamp: '2024-01-01T11:00:00Z' },
        ],
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    delayMs: 1000,
    editDelayMs: 2500,
    jitterMs: 0,
    sleepImpl: async ms => { sleeps.push(ms); },
  });
  assert.equal(result.deleted, 2);
  assert.equal(result.failed, 0);
  assert.deepEqual(calls.map(c => c.method), ['GET', 'PATCH', 'DELETE', 'PATCH', 'DELETE']);
  assert.equal(calls[1].route, '/channels/10/messages/2');
  assert.deepEqual(calls[1].body, {
    content: 'We have always been at war with Eastasia.\nSaved from Big Brother by Discord Double Plus Good, Greasy Fork and Violentmonkey.',
  });
  assert.equal(calls[2].route, '/channels/10/messages/2');
  assert.equal(calls[3].route, '/channels/10/messages/1');
  assert.equal(calls[4].route, '/channels/10/messages/1');
  assert.deepEqual(sleeps, [2500, 1000, 2500]);
});

test('bulk deletion stops before DELETE when edit fails critically', async () => {
  const calls = [];
  const api = {
    request: async (route, options = {}) => {
      const method = options.method || 'GET';
      calls.push({ route, method });
      if (method === 'PATCH') return { ok: false, status: 403, kind: 'permission', error: 'Missing Permissions' };
      if (method === 'DELETE') return { ok: true, status: 204, data: null };
      return {
        ok: true,
        status: 200,
        data: [{ id: '1', channel_id: '10', author: { id: 'me' }, content: 'original', timestamp: '2024-01-01T12:00:00Z' }],
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'history',
  });
  assert.equal(result.deleted, 0);
  assert.equal(result.failed, 1);
  assert.equal(result.stopped, true);
  assert.equal(result.stopReason.kind, 'permission');
  assert.deepEqual(calls.map(c => c.method), ['GET', 'PATCH']);
});

test('non-critical edit failure logs a warning and still deletes, while already-overwritten content skips PATCH', async () => {
  const events = [];
  const calls = [];
  const api = {
    request: async (route, options = {}) => {
      const method = options.method || 'GET';
      calls.push({ route, method });
      if (method === 'PATCH') return { ok: false, status: 400, kind: 'request', error: 'Cannot edit' };
      if (method === 'DELETE') return { ok: true, status: 204, data: null };
      return {
        ok: true,
        status: 200,
        data: [
          { id: '1', channel_id: '10', author: { id: 'me' }, content: 'original', timestamp: '2024-01-01T12:00:00Z' },
          { id: '2', channel_id: '10', author: { id: 'me' }, content: EDIT_BEFORE_DELETE_TEXT, timestamp: '2024-01-01T11:00:00Z' },
        ],
      };
    },
  };
  const result = await deleteOwnMessagesInChannel({
    api,
    channelId: '10',
    userId: 'me',
    strategy: 'history',
    onProgress: event => events.push(event.type),
  });
  assert.equal(result.deleted, 2);
  assert.equal(result.failed, 0);
  assert.ok(events.includes('edit-failed'));
  assert.deepEqual(calls.map(c => c.method), ['GET', 'PATCH', 'DELETE', 'DELETE']);
});

test('ghost ping detection records any real mention target without plain-text false positives', () => {
  assert.equal(detectGhostPing({ content: 'hey @bob', mentionTexts: ['@bob'] }), true);
  assert.equal(detectGhostPing({ content: '', mentionTexts: ['@role'] }), true);
  assert.equal(detectGhostPing({ content: '', mentionIds: ['42'] }), true);
  assert.equal(detectGhostPing({ content: 'text', mentionTexts: ['@here'] }), true);
  assert.equal(detectGhostPing({ content: '@everyone watch this' }), true);
  assert.equal(detectGhostPing({ content: 'hello @everyone' }), true);
  assert.equal(detectGhostPing({ content: 'email me at foo@bar.com' }), false);
  assert.equal(detectGhostPing({ content: 'hey @bob' }), false);
  assert.equal(detectGhostPing({ content: 'hey @alice2' }), false);
  assert.equal(detectGhostPing({ content: '' }), false);
});

test('mention extraction is scoped to message content and ignores author/user attributes', () => {
  const mentionEl = {
    textContent: '@bob',
    getAttribute: name => name === 'data-mention-id' ? '99' : null,
  };
  const contentEl = { querySelectorAll: () => [mentionEl] };
  const msgEl = {
    querySelector: selector => selector.includes('message-content') ? contentEl : null,
    querySelectorAll: () => [{ textContent: 'author', getAttribute: () => 'author-id' }],
  };
  assert.deepEqual(extractMentionInfo(msgEl), { mentionTexts: ['@bob'], mentionIds: ['99'] });
  assert.deepEqual(extractMentionInfo(null), { mentionTexts: [], mentionIds: [] });
});

test('message element IDs and removed-node collection work for logger/ghost tracking', () => {
  assert.deepEqual(parseMessageElementId('chat-messages-111-222'), { channelId: '111', messageId: '222' });
  assert.deepEqual(parseMessageElementId('chat-messages-222'), { channelId: null, messageId: '222' });
  const single = { nodeType: 1, id: 'chat-messages-10-20' };
  assert.deepEqual(collectRemovedMessageElements(single), [single]);
  const child = { nodeType: 1, id: 'chat-messages-10-21' };
  const container = { nodeType: 1, id: 'container', querySelectorAll: () => [child] };
  assert.deepEqual(collectRemovedMessageElements(container), [child]);
});

test('userscript metadata preserves full feature UI, rate controls, auto capture and Engram author', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'discord-plus.user.js'), 'utf8');
  assert.doesNotMatch(source, /@updateURL/);
  assert.doesNotMatch(source, /@downloadURL/);
  assert.match(source, /\/\/ @name\s+Discord Double Plus Good/);
  assert.doesNotMatch(source, /Discord Plus\+ V1 — Bulk Delete/);
  assert.match(source, /\/\/ @description\s+Bulk delete your messages/);
  assert.match(source, /All-in-One Discord web toolkit\. No data collection or telemetry\. Escape Big Brother!/);
  assert.match(source, /\/\/ @description:ar\s+.*Escape Big Brother!/);
  assert.match(source, /@license\s+MIT/);
  assert.match(source, /@author\s+Engram/);
  assert.match(source, /@grant\s+none/);
  assert.doesNotMatch(source, /Verify bot/i);
  for (const tab of ['delete', 'logger', 'ghost', 'export', 'token', 'about']) {
    assert.match(source, new RegExp(`data-tab="${tab}"`));
  }
  assert.match(source, /id="dp2-delay"/);
  assert.match(source, /id="dp2-fetch-delay"/);
  assert.match(source, /id="dp2-edit-delay"/);
  assert.match(source, /updatePacingSliders\(pacing\)/);
  assert.match(source, /id="dp2-toast"|showToast/);
  assert.match(source, /MutationObserver/);
  assert.match(source, /TOGGLE_POS_KEY/);
  assert.match(source, /<div class="dp2-hdr-title">DISCORD\+\+GOOD<\/div>/);
  assert.match(source, /<div class="dp2-hdr-sub">ESCAPE BIG BROTHER<\/div>/);
  assert.doesNotMatch(source, /dp2-hdr-title">Discord Plus\+/);
  assert.match(source, /<div class="dp2-foot-txt">DISCORD\+\+GOOD v\$\{VERSION\} by Engram/);
  assert.doesNotMatch(source, /©/);
  assert.match(source, /class="dp2-close-btn" id="dp2-close"[^>]*>×<\/button>/);
  assert.doesNotMatch(source, /id="dp2-min"/);
  assert.doesNotMatch(source, /dp2-drag-dot/);
  assert.match(source, /tabsEl\.addEventListener\('wheel'/);
  assert.match(source, /id="chk-edit"/);
  assert.match(source, /id="dp2-bulldoze-age"/);
  assert.match(source, /id="dp2-bulldoze-enabled"/);
  assert.match(source, /ddpg_bulldozer_channels_v1/);
  assert.match(source, /BULLDOZE_EDIT_DELAY_MS = 3000/);
  assert.match(source, /BULLDOZE_INTERVAL_JITTER_MS = 5000/);
  assert.match(source, /const editBeforeDelete = true; \/\/ Bulldozer always overwrites/);
  assert.doesNotMatch(source, /data-tab="local"/);
  assert.doesNotMatch(source, /dp2-local-/);
  assert.match(source, /id="dp2-exp-token-status"/);
  assert.match(source, /updateExportTokenHint/);
  assert.match(source, /dataset\.tooltip/);
  assert.match(source, /dp2-floating-tooltip/);
  assert.match(source, /dp2-input-wrap/);
  assert.match(source, /<label>Auth Token<\/label>/);
  assert.match(source, /togIcon\.textContent = 'D\+\+G'/);
  assert.match(source, /<div class="dp2-about-sub">v\$\{VERSION\} · by Engram<\/div>/);
  assert.match(source, /⚠ Use at your own risk\.<br>\s*MIT License · Works with Tampermonkey & Violentmonkey/);
  assert.doesNotMatch(source, /discord\.com\/invite\/gGXJVSyF8W/);
  assert.doesNotMatch(source, /dp2-community-btn/);
  assert.doesNotMatch(source, /Token never leaves your browser/);
  assert.match(source, /autoFillField\('dp2-exp-ch', autoCh, 'exportChannel'\)/);
  assert.doesNotMatch(source, /Token must be set in the Delete tab first/);
  assert.doesNotMatch(source, /Session token captured automatically — ready to export/);
  assert.match(source, /\.dp2-tabs::-webkit-scrollbar \{ height:4px; \}/);
});
