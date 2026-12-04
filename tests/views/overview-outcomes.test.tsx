import { afterEach, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/preact'
import {
  finalizeEvent,
  generateSecretKey,
  getPublicKey,
  type Event,
} from 'nostr-tools/pure'
import type { Filter } from 'nostr-tools'
import { canonicalPayload } from '~/nostr/canonical'
import { sha256Hex } from '~/nostr/hash'
import type { Metric, WindowPayload } from '~/nostr/documents'

/**
 * Overview · untaken and not completed orders in the orders summary.
 *
 * The pairs panel shows each as its count and its share of the orders that
 * closed (bestiario#106), and a snapshot from before bestiario published
 * them reads as absence, never as zero.
 */

const KEY = generateSecretKey()

vi.mock('~/config', async (importOriginal) => {
  const actual: object = await importOriginal()
  return { ...actual, PUBLISHER_PUBKEY: getPublicKey(KEY_FOR_MOCK) }
})

var KEY_FOR_MOCK = KEY // eslint-disable-line no-var

const RANGE = { from: '2026-08-01T00:00:00+00:00', until: '2026-08-28T00:00:00+00:00' }

const metric = (name: string, unit: Metric['unit'], value: Metric['value']): Metric => ({
  name,
  kind: 'observed',
  unit,
  value,
})
const count = (name: string, value: number) => metric(name, 'count', value)
const ratio = (name: string, value: number) => metric(name, 'ratio', value)

const EMPTY: WindowPayload = { range: RANGE, metrics: [] }

/** The four family documents and the instance set, for one window. */
const windowOf = (
  w: string,
  orders: readonly Metric[],
): Record<string, WindowPayload> => ({
  [`orders:${w}`]: {
    range: RANGE,
    metrics: [
      count('orders.created', 1500),
      count('orders.completed', 1204),
      count('orders.canceled', 101),
      ...orders,
    ],
  },
  [`volume:${w}`]: EMPTY,
  [`disputes:${w}`]: EMPTY,
  [`dev-fees:${w}`]: EMPTY,
  [`instances:${w}`]: EMPTY,
})

const CLOSED = 1204 + 101

const DOCS: Record<string, WindowPayload> = {
  ...windowOf('30d', [
    count('orders.untaken', 80),
    ratio('orders.untaken_rate', 80 / CLOSED),
    count('orders.not_completed', 15),
    ratio('orders.not_completed_rate', 15 / CLOSED),
    count('orders.unclassified', 6),
  ]),
  // A snapshot from before bestiario published the breakdown.
  ...windowOf('24h', [ratio('orders.abandonment_rate', 0.25)]),
}

let events: Event[] = []

async function buildSnapshot(): Promise<Event[]> {
  const now = Math.floor(Date.now() / 1000)
  const documents: { d: string; hash: string; revision: number; updated_at: string }[] =
    []
  const signed: Event[] = []

  for (const [d, payload] of Object.entries(DOCS)) {
    const hash = await sha256Hex(canonicalPayload(payload))
    documents.push({ d, hash, revision: 1, updated_at: RANGE.until })
    signed.push(
      finalizeEvent(
        {
          kind: 30666,
          created_at: now,
          tags: [['d', d]],
          content: JSON.stringify({
            schema_version: 1,
            snapshot_id: 'TEST',
            generated_at: RANGE.until,
            revision: 1,
            payload,
          }),
        },
        KEY,
      ),
    )
  }

  signed.push(
    finalizeEvent(
      {
        kind: 30666,
        created_at: now,
        tags: [['d', 'index']],
        content: JSON.stringify({
          schema_version: 1,
          snapshot_id: 'TEST',
          generated_at: RANGE.until,
          publisher: { name: 'bestiario', version: 'test' },
          coverage: { first_event_at: RANGE.from, last_event_at: RANGE.until },
          resolutions: {},
          documents,
        }),
      },
      KEY,
    ),
  )
  return signed
}

const dOf = (event: Event) => event.tags.find((tag) => tag[0] === 'd')?.[1] ?? ''

vi.mock('~/nostr/pool', () => ({
  openRelays: () => ({
    query: (filter: Filter) => {
      // Mostro's own dispute events are asked for by kind; none are served.
      if (!(filter.kinds ?? []).includes(30666)) return Promise.resolve([])
      const wanted = filter['#d']
      return Promise.resolve(events.filter((e) => !wanted || wanted.includes(dOf(e))))
    },
    subscribe: () => () => {},
    states: () => [{ url: 'wss://test', status: 'live', newestAt: 1 }],
    close: () => {},
  }),
}))

const { en } = await import('~/i18n/en')
const { formatMetric } = await import('~/model/format')
const { Overview } = await import('~/views/Overview')
const { resetStore } = await import('~/store/useStore')
const { clearCache } = await import('~/store/cache')
const { clearAtlasCache } = await import('~/map/useAtlas')

beforeAll(async () => {
  events = await buildSnapshot()
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia
})

beforeEach(() => {
  resetStore()
  clearCache()
  clearAtlasCache()
  // The map is not under test here; its geometry never arrives.
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve({ ok: false, json: () => Promise.resolve(null) })),
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

/** As the page prints a figure, in whatever locale the run has. */
const printed = (unit: Metric['unit'], value: Metric['value']) =>
  formatMetric({ name: 'x', kind: 'observed', unit, value }).text

/** The block a heading names, and the row a label names inside it. */
function row(root: Element, heading: string, label: string): HTMLElement | null {
  for (const head of root.querySelectorAll('.b-section-head')) {
    if (head.textContent !== heading) continue
    for (const pair of head.parentElement?.querySelectorAll('.b-pair') ?? []) {
      if (pair.firstElementChild?.textContent === label) return pair as HTMLElement
    }
  }
  return null
}

const valueOf = (root: Element, label: string) =>
  row(root, en.pairs.ordersHeading, label)?.lastElementChild?.textContent

describe('Overview · untaken and not completed', () => {
  test('shows untaken and not completed orders as a count and a share', async () => {
    // Arrange / Act
    const { container } = render(<Overview window="30d" />)

    // Assert
    await waitFor(() => {
      expect(valueOf(container, en.pairs.untaken)).toContain(printed('count', 80))
    })
    expect(valueOf(container, en.pairs.untaken)).toContain(printed('ratio', 80 / CLOSED))
    expect(valueOf(container, en.pairs.notCompleted)).toContain(printed('count', 15))
    expect(valueOf(container, en.pairs.notCompleted)).toContain(
      printed('ratio', 15 / CLOSED),
    )
  })

  test('shows the canceled orders too little history could classify, so the rows add up', async () => {
    // Arrange / Act
    const { container } = render(<Overview window="30d" />)

    // Assert — 101 canceled = 80 untaken + 15 not completed + 6 unclassified
    await waitFor(() => {
      expect(valueOf(container, en.pairs.unclassified)).toContain(printed('count', 6))
    })
    expect(valueOf(container, en.pairs.unclassified)).toContain(
      printed('ratio', 6 / CLOSED),
    )
    // Its share is worked out here, not signed, and says so; the signed
    // rates beside it carry no such mark.
    const mark = (label: string) =>
      row(container, en.pairs.ordersHeading, label)?.querySelector('.b-inferred-mark')
    expect(mark(en.pairs.unclassified)).not.toBeNull()
    expect(mark(en.pairs.untaken)).toBeNull()
  })

  test('explains median against average beside both ticket figures', async () => {
    // Arrange / Act
    const { container } = render(<Overview window="30d" />)

    // Assert — one "i" under the volume tile's median, one beside the
    // average ticket, both saying the same thing.
    await waitFor(() => {
      expect(
        container.querySelectorAll(`[aria-label="${en.info.ticketLabel}"]`),
      ).toHaveLength(2)
    })
    expect(container.textContent).toContain(en.info.ticketNote)
  })

  test('says what untaken and not completed mean, on the overview too', async () => {
    const { container } = render(<Overview window="30d" />)

    await waitFor(() => {
      expect(valueOf(container, en.pairs.untaken)).toContain(printed('count', 80))
    })
    expect(container.textContent).toContain(en.ordersView.outcomesNote)
  })

  test('renders a snapshot that predates the breakdown as not published, and drops the abandonment rate', async () => {
    // Arrange / Act
    const { container } = render(<Overview window="24h" />)

    // Assert
    await waitFor(() => {
      expect(valueOf(container, en.pairs.untaken)).toContain(en.absence.notPublished)
    })
    expect(valueOf(container, en.pairs.untaken)).not.toContain(printed('count', 0))
    expect(valueOf(container, en.pairs.unclassified)).toContain(en.absence.notPublished)
    expect(container.textContent).not.toContain(printed('ratio', 0.25))
  })
})
