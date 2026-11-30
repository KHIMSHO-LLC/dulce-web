import { afterEach, describe, expect, it, vi } from 'vitest';
import { unlinkSelf } from '../src/lib/relay';
import type { UnlinkResult } from '../src/lib/relay';
import { forgetLink } from '../src/lib/sync';

const BASE = 'https://relay.test';
const TOKEN = 'ab'.repeat(32);

function stubFetch(impl: (url: string, init: RequestInit) => Promise<Response>) {
  const f = vi.fn(impl);
  vi.stubGlobal('fetch', f);
  return f;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('unlinkSelf', () => {
  it('posts the token to /garmin/unlink-self; 200 → ok', async () => {
    const f = stubFetch(async () => new Response('{"ok":true}', { status: 200 }));
    expect(await unlinkSelf(BASE, TOKEN)).toBe('ok');
    expect(f).toHaveBeenCalledTimes(1);
    const [url, init] = f.mock.calls[0]!;
    expect(url).toBe(`${BASE}/garmin/unlink-self`);
    expect(init.method).toBe('POST');
    expect(JSON.parse(String(init.body))).toEqual({ token: TOKEN });
  });

  it('401 (token already removed) → unlinked', async () => {
    stubFetch(async () => new Response('{"ok":false,"error":"unlinked"}', { status: 401 }));
    expect(await unlinkSelf(BASE, TOKEN)).toBe('unlinked');
  });

  it('an older relay without the route (404), 429 and 5xx → error', async () => {
    for (const status of [404, 429, 500, 503]) {
      stubFetch(async () => new Response('', { status }));
      expect(await unlinkSelf(BASE, TOKEN)).toBe('error');
    }
  });

  it('network failure → error, never throws', async () => {
    stubFetch(async () => {
      throw new TypeError('Failed to fetch');
    });
    expect(await unlinkSelf(BASE, TOKEN)).toBe('error');
  });
});

describe('forgetLink', () => {
  const run = async (token: string | undefined, unlink: (t: string) => Promise<UnlinkResult>) => {
    const order: string[] = [];
    const clear = vi.fn(async () => {
      order.push('clear');
    });
    const u = vi.fn(async (t: string) => {
      order.push('unlink');
      return unlink(t);
    });
    const result = await forgetLink(token, u, clear);
    return { result, order, unlink: u, clear };
  };

  it('tells the relay first, then forgets the token here', async () => {
    const r = await run(TOKEN, async () => 'ok');
    expect(r.result).toBe('ok');
    expect(r.unlink).toHaveBeenCalledWith(TOKEN);
    expect(r.order).toEqual(['unlink', 'clear']);
  });

  it.each(['error', 'unlinked'] as const)('relay answers %s: still forgets locally', async (answer) => {
    const r = await run(TOKEN, async () => answer);
    expect(r.result).toBe(answer);
    expect(r.clear).toHaveBeenCalledTimes(1);
  });

  it('an unexpected throw still forgets locally', async () => {
    const r = await run(TOKEN, async () => {
      throw new Error('boom');
    });
    expect(r.result).toBe('error');
    expect(r.clear).toHaveBeenCalledTimes(1);
  });

  it('no token: nothing to tell the relay, just clears', async () => {
    const r = await run(undefined, async () => 'ok');
    expect(r.result).toBeNull();
    expect(r.unlink).not.toHaveBeenCalled();
    expect(r.order).toEqual(['clear']);
  });
});
