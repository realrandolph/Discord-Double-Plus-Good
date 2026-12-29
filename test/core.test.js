'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const core = require('../discord-plus.user.js');

const {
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
  importPackageTexts,
  formatExport,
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

test('session store keeps captured data in memory and notifies listeners', () => {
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

  // Missing capture fails explicitly until traffic exposes a token.
  store.clearToken();
  const emptyStore = createSessionStore();
  const noTokenWin = { location: { pathname: '/channels/@me' }, localStorage: { getItem: () => null } };
  assert.equal(captureSession(noTokenWin, null, emptyStore, { scanWebpackCache: false }).token, null);
});

test('channel permission calculation handles owner, administrator, roles and overwrites', () => {
  const guild = { id: '10', owner_id: 'owner' };
  const roles = [
    { id: '10', permissions: String(PERM.VIEW_CHANNEL | PERM.READ_MESSAGE_HISTORY) },
    { id: '20', permissions: String(PERM.MANAGE_MESSAGES) },
    { id: '30', permissions: String(PERM.ADMINISTRATOR) },
  ];
  const channel = { id: '50', permission_overwrites: [] };
  const member = { user: { id: '5' }, roles: ['20'] };

  assert.equal(computeChannelPermissions({ guild, member: { user: { id: 'owner' }, roles: [] }, roles, channel, userId: 'owner' }), (1n << 53n) - 1n);
  assert.ok((computeChannelPermissions({ guild, member: { user: { id: '3' }, roles: ['30'] }, roles, channel, userId: '3' }) & REQUIRED_MOD_PERMS) === REQUIRED_MOD_PERMS);
  assert.ok((computeChannelPermissions({ guild, member, roles, channel, userId: '5' }) & REQUIRED_MOD_PERMS) === REQUIRED_MOD_PERMS);

  const overwriteChannel = {
    id: '50',
    permission_overwrites: [
      { id: '5', type: 1, allow: '0', deny: String(PERM.MANAGE_MESSAGES) },
    ],
  };
  const perms = computeChannelPermissions({ guild, member, roles, channel: overwriteChannel, userId: '5' });
  assert.equal(perms & PERM.MANAGE_MESSAGES, 0n);

  const roleOverwriteChannel = {
    id: '50',
    permission_overwrites: [
      { id: '10', type: 0, allow: '0', deny: String(PERM.MANAGE_MESSAGES) },
      { id: '20', type: 0, allow: String(PERM.MANAGE_MESSAGES), deny: '0' },
    ],
  };
  assert.ok((computeChannelPermissions({ guild, member, roles, channel: roleOverwriteChannel, userId: '5' }) & PERM.MANAGE_MESSAGES) !== 0n);
});

test('API client reports success and failure explicitly without retrying auth errors', async () => {
  let calls = 0;
  const api = new DiscordApi({
    token: 'bot-token',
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
    token: 'bot-token',
    fetchImpl: async () => fakeResponse(403, { message: 'Missing Permissions' }),
  });
  const permissionResult = await permissionApi.request('/channels/1');
  assert.equal(permissionResult.kind, 'permission');

  const securityApi = new DiscordApi({
    token: 'bot-token',
    fetchImpl: async () => fakeResponse(400, { captcha_key: ['captcha'], message: 'Captcha required' }),
  });
  assert.equal((await securityApi.request('/channels/1')).kind, 'security');

  const serverApi = new DiscordApi({
    token: 'bot-token',
    fetchImpl: async () => fakeResponse(500, { message: 'Internal error' }),
  });
  const serverResult = await serverApi.request('/channels/1');
  assert.equal(serverResult.ok, false);
  assert.equal(serverResult.kind, 'server');

  const networkApi = new DiscordApi({
    token: 'bot-token',
    fetchImpl: async () => { throw new Error('offline'); },
  });
  const networkResult = await networkApi.request('/channels/1');
  assert.equal(networkResult.ok, false);
  assert.equal(networkResult.kind, 'network');
});

test('API client sends bot credentials with omitted cookies and parses JSON', async () => {
  let seen = null;
  const api = new DiscordApi({
    token: 'bot-secret',
    fetchImpl: async (url, init) => {
      seen = { url, init };
      return fakeResponse(200, { id: '1' });
    },
  });
  const result = await api.request('/channels/1/messages/2', { method: 'DELETE' });
  assert.equal(result.ok, true);
  assert.equal(result.data.id, '1');
  assert.equal(seen.url, 'https://discord.com/api/v10/channels/1/messages/2');
  assert.equal(seen.init.method, 'DELETE');
  assert.equal(seen.init.headers.Authorization, 'Bot bot-secret');
  assert.equal(seen.init.credentials, 'omit');
});

test('API client obeys rate limits and stops after retry exhaustion', async () => {
  const sleeps = [];
  let calls = 0;
  const api = new DiscordApi({
    token: 'bot-token',
    sleepImpl: async ms => { sleeps.push(ms); },
    fetchImpl: async () => {
      calls++;
      if (calls === 1) return fakeResponse(429, { retry_after: 0.25, message: 'Rate limited' });
      return fakeResponse(200, { ok: true });
    },
  });
  const result = await api.request('/channels/1/messages');
  assert.equal(result.ok, true);
  assert.equal(calls, 2);
  assert.deepEqual(sleeps, [250]);

  const exhaustedSleeps = [];
  let exhaustedCalls = 0;
  const exhaustedApi = new DiscordApi({
    token: 'bot-token',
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
  assert.deepEqual(exhaustedSleeps, [100, 100]);

  // Fallback to Retry-After header when the body has no retry_after.
  const headerSleeps = [];
  let headerCalls = 0;
  const headerApi = new DiscordApi({
    token: 'bot-token',
    sleepImpl: async ms => { headerSleeps.push(ms); },
    fetchImpl: async () => {
      headerCalls++;
      if (headerCalls === 1) return fakeResponse(429, '', { 'Retry-After': '0.2' });
      return fakeResponse(200, { ok: true });
    },
  });
  assert.equal((await headerApi.request('/channels/1/messages')).ok, true);
  assert.deepEqual(headerSleeps, [200]);

  // Pre-emptive wait when a successful response says the bucket is exhausted.
  const cooldownSleeps = [];
  let cooldownCalls = 0;
  const cooldownApi = new DiscordApi({
    token: 'bot-token',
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
    token: 'bot-token',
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

test('moderation verification requires bot identity, channel scope and permissions', async () => {
  const guild = { id: '10', name: 'Test Guild', owner_id: 'owner' };
  const channel = { id: '20', guild_id: '10', name: 'general', type: 0, permission_overwrites: [] };
  const member = { user: { id: '5' }, roles: ['30'] };
  const roles = [
    { id: '10', permissions: String(PERM.VIEW_CHANNEL | PERM.READ_MESSAGE_HISTORY | PERM.MANAGE_MESSAGES) },
    { id: '30', permissions: '0' },
  ];
  const routes = {
    '/users/@me': { ok: true, data: { id: '5', username: 'helper-bot', bot: true } },
    '/channels/20': { ok: true, data: channel },
    '/guilds/10': { ok: true, data: guild },
    '/guilds/10/members/5': { ok: true, data: member },
    '/guilds/10/roles': { ok: true, data: roles },
  };
  const api = { request: async route => routes[route] || { ok: false, status: 404, kind: 'request', error: 'not found' } };

  const success = await verifyModerationAccess({ api, channelId: '20', expectedGuildId: '10' });
  assert.equal(success.ok, true);
  assert.equal(success.bot.id, '5');
  assert.equal(success.guild.id, '10');

  const notBot = await verifyModerationAccess({
    api: { request: async () => ({ ok: true, data: { id: '5', username: 'human', bot: false } }) },
    channelId: '20',
  });
  assert.equal(notBot.ok, false);
  assert.equal(notBot.kind, 'auth');

  const dmChannel = await verifyModerationAccess({
    api: { request: async route => route === '/users/@me' ? routes[route] : { ok: true, data: { id: '20', type: 1 } } },
    channelId: '20',
  });
  assert.equal(dmChannel.ok, false);
  assert.equal(dmChannel.kind, 'scope');

  const wrongGuild = await verifyModerationAccess({ api, channelId: '20', expectedGuildId: '999' });
  assert.equal(wrongGuild.ok, false);
  assert.equal(wrongGuild.kind, 'scope');

  const missingRoleRoutes = {
    ...routes,
    '/guilds/10/roles': { ok: true, data: [{ id: '10', permissions: String(PERM.VIEW_CHANNEL) }] },
  };
  const missingPerm = await verifyModerationAccess({
    api: { request: async route => missingRoleRoutes[route] || { ok: false, status: 404, kind: 'request', error: 'not found' } },
    channelId: '20',
  });
  assert.equal(missingPerm.ok, false);
  assert.equal(missingPerm.kind, 'permission');
  assert.match(missingPerm.error, /Manage Messages/);

  const authFailure = await verifyModerationAccess({
    api: { request: async () => ({ ok: false, status: 401, kind: 'auth', error: 'Unauthorized' }) },
    channelId: '20',
  });
  assert.equal(authFailure.ok, false);
  assert.equal(authFailure.kind, 'auth');
});

test('message filters apply content, author and date bounds without broadening scope', () => {
  const messages = [
    { id: '1', content: 'Hello World', timestamp: '2024-01-01T12:00:00.000Z', author: { id: '7' } },
    { id: '2', content: 'Other message', timestamp: '2024-01-03T12:00:00.000Z', author: { id: '8' } },
  ];
  assert.equal(parseFilterDate('2024-01-01', false), new Date(2024, 0, 1, 0, 0, 0, 0).getTime());
  assert.equal(parseFilterDate('2024-01-01', true), new Date(2024, 0, 1, 23, 59, 59, 999).getTime());
  assert.ok(Number.isNaN(parseFilterDate('', false)));

  assert.deepEqual(applyMessageFilters(messages, { content: 'hello' }).map(m => m.id), ['1']);
  assert.deepEqual(applyMessageFilters(messages, { authorId: '8' }).map(m => m.id), ['2']);
  assert.deepEqual(applyMessageFilters(messages, { authorId: '   ' }).map(m => m.id), ['1', '2']);
  assert.deepEqual(applyMessageFilters(messages, { from: '2024-01-02' }).map(m => m.id), ['2']);
  assert.deepEqual(applyMessageFilters(messages, { to: '2024-01-02' }).map(m => m.id), ['1']);
});

test('preview loading handles valid responses and API failures', async () => {
  let requested = null;
  const api = {
    request: async route => {
      requested = route;
      return { ok: true, status: 200, data: [{ id: '1', content: 'keep', timestamp: '2024-01-01T00:00:00Z', author: { id: '1' } }] };
    },
  };
  const result = await loadModerationPreview(api, '123', { content: 'keep' });
  assert.equal(result.ok, true);
  assert.equal(result.messages.length, 1);
  assert.equal(requested, '/channels/123/messages?limit=100');

  const failed = await loadModerationPreview({ request: async () => ({ ok: false, status: 401, kind: 'auth', error: 'Unauthorized' }) }, '123');
  assert.equal(failed.ok, false);
  assert.equal(failed.kind, 'auth');

  const malformed = await loadModerationPreview({ request: async () => ({ ok: true, status: 200, data: { nope: true } }) }, '123');
  assert.equal(malformed.ok, false);
});

test('deletion stops on failure and never counts failures or out-of-preview IDs as success', async () => {
  const messages = [
    { id: '1', content: 'one' },
    { id: '2', content: 'two' },
    { id: '3', content: 'three' },
  ];
  const requested = [];
  const api = {
    request: async (route) => {
      requested.push(route);
      if (route.endsWith('/messages/2')) return { ok: false, status: 401, kind: 'auth', error: 'Unauthorized' };
      return { ok: true, status: 204, data: null };
    },
  };
  const result = await deleteSelectedMessages({
    api,
    channelId: '10',
    messages,
    selectedIds: ['1', '2', '3', '999'],
  });
  assert.equal(result.attempted, 2);
  assert.equal(result.deleted, 1);
  assert.equal(result.failed, 1);
  assert.equal(result.stopped, true);
  assert.equal(result.stopReason.kind, 'auth');
  assert.deepEqual(requested, [
    '/channels/10/messages/1',
    '/channels/10/messages/2',
  ]);

  const cancelled = await deleteSelectedMessages({ api, channelId: '10', messages, selectedIds: [] });
  assert.deepEqual(cancelled, {
    attempted: 0,
    deleted: 0,
    failed: 0,
    stopped: false,
    stopReason: null,
    failures: [],
  });

  // Permission and security failures stop immediately.
  for (const kind of ['permission', 'security']) {
    const stopRequested = [];
    const stopResult = await deleteSelectedMessages({
      api: {
        request: async route => {
          stopRequested.push(route);
          return { ok: false, status: 403, kind, error: 'stopped' };
        },
      },
      channelId: '10',
      messages,
      selectedIds: ['1', '2'],
    });
    assert.equal(stopResult.stopped, true);
    assert.equal(stopResult.stopReason.kind, kind);
    assert.equal(stopResult.deleted, 0);
    assert.equal(stopResult.failed, 1);
    assert.deepEqual(stopRequested, ['/channels/10/messages/1']);
  }

  // A non-critical 404 is reported as a failure but does not abort remaining selections.
  const continuedRequested = [];
  const continued = await deleteSelectedMessages({
    api: {
      request: async route => {
        continuedRequested.push(route);
        if (route.endsWith('/messages/1')) return { ok: false, status: 404, kind: 'request', error: 'Unknown Message' };
        return { ok: true, status: 204, data: null };
      },
    },
    channelId: '10',
    messages,
    selectedIds: ['1', '2'],
  });
  assert.equal(continued.stopped, false);
  assert.equal(continued.deleted, 1);
  assert.equal(continued.failed, 1);
  assert.equal(continuedRequested.length, 2);
});

test('CSV parser handles BOM, quotes, escaped quotes, commas and newlines', () => {
  const csv = '\uFEFFID,Contents,Timestamp\r\n1,"Hello, ""world""","2024-01-01"\r\n2,"line one\nline two","2024-01-02"\r\n';
  const rows = parseCsv(csv);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].Contents, 'Hello, "world"');
  assert.equal(rows[1].Contents, 'line one\nline two');
});

test('data package import maps channel metadata, CSV/JSON messages, dedupes and reports errors', () => {
  const result = importPackageTexts([
    {
      name: 'messages/index.json',
      text: JSON.stringify([
        { id: '123456789', type: 3, name: 'General' },
        { id: '987654321', type: 1, recipients: [{ username: 'friend' }] },
      ]),
    },
    {
      name: 'messages/c123456789/messages.json',
      text: JSON.stringify({
        messages: [
          { id: 'm1', timestamp: '2024-01-01T10:00:00Z', content: 'hello', author: { id: 'u1', username: 'alice' } },
          { id: 'm2', timestamp: '2024-01-01T11:00:00Z', content: 'hi', author: { id: 'u2', username: 'bob' } },
        ],
      }),
    },
    {
      name: 'messages/c987654321/messages.csv',
      text: 'ID,Timestamp,Contents,Author,AuthorID\nc1,2024-01-02T10:00:00Z,"csv, message",friend,u3\nc1,2024-01-02T10:00:00Z,duplicate,friend,u3\n',
    },
    { name: 'messages/bad.json', text: '{not json' },
  ]);

  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0], /bad\.json/);
  assert.equal(result.messages.length, 3);
  const general = result.messages.find(m => m.id === 'm1');
  assert.equal(general.channelId, '123456789');
  assert.equal(general.channelName, 'General');
  assert.equal(general.author, 'alice');
  const friendMessage = result.messages.find(m => m.id === 'c1');
  assert.equal(friendMessage.channelId, '987654321');
  assert.equal(friendMessage.channelName, 'friend');
  assert.equal(friendMessage.content, 'csv, message');
  assert.equal(friendMessage.author, 'friend');
  assert.deepEqual(result.channels.sort(), ['123456789', '987654321']);
});

test('history exports serialize JSON, TXT and escaped HTML locally', () => {
  const messages = [{
    id: '1',
    timestamp: '2024-01-01T12:00:00Z',
    author: '<Alice>',
    authorId: '42',
    channelId: '10',
    channelName: 'General',
    content: '<script>alert(1)</script>\nsecond line',
  }];
  const generatedAt = '2024-01-02T00:00:00.000Z';

  const json = JSON.parse(formatExport(messages, 'json', { generatedAt }));
  assert.equal(json.count, 1);
  assert.equal(json.messages[0].content, messages[0].content);

  const txt = formatExport(messages, 'txt', { generatedAt });
  assert.match(txt, /<Alice> \(General\): <script>alert\(1\)<\/script>/);

  const html = formatExport(messages, 'html', { generatedAt });
  assert.match(html, /&lt;Alice&gt;/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.throws(() => formatExport(messages, 'xml'), /Unsupported export format/);
});

test('userscript metadata removes upstream update URLs and keeps attribution/license', () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'discord-plus.user.js'), 'utf8');
  assert.doesNotMatch(source, /@updateURL/);
  assert.doesNotMatch(source, /@downloadURL/);
  assert.match(source, /@license\s+MIT/);
  assert.match(source, /2pixel/);
  assert.match(source, /@grant\s+none/);
});
