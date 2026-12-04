import { afterEach, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, waitFor } from '@testing-library/preact'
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
 * Orders · what became of the orders that closed.
 *
 * bestiario splits the canceled orders of a window by the leg that closed
 * them (bestiario#106): `untaken` closed from the book, `not_completed`
 * closed from a trade, `unclassified` had no history before the cancel.
 * Shares are over completed + canceled, like the completion rate. The
 * headline shows the two beside the completed count, each as a count and a
 * share, and a snapshot from before they were published reads as absence.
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

// 422 completed and 2 609 canceled close 3 031 orders: 2 410 of the canceled
// left the book untaken, 150 were taken and fell through, 49 can't be told.
const CLOSED = 422 + 2609

const DOCS: Record<string, WindowPayload> = {
  'orders:30d': {
    range: RANGE,
    metrics: [
      count('orders.created', 3080),
      count('orders.completed', 422),
      count('orders.canceled', 2609),
      ratio('orders.completion_rate', 422 / CLOSED),
      count('orders.untaken', 2410),
      ratio('orders.untaken_rate', 2410 / CLOSED),
      count('orders.not_completed', 150),
      ratio('orders.not_completed_rate', 150 / CLOSED),
      count('orders.unclassified', 49),
      count('orders.ARS.created', 15),
      count('orders.ARS.completed', 9),
      count('orders.ARS.canceled', 4),
    ],
  },
  'market:30d': EMPTY,
  'instances:30d': EMPTY,
  // A snapshot from before bestiario published the breakdown.
  'orders:7d': {
    range: RANGE,
    metrics: [
      count('orders.created', 40),
      count('orders.completed', 10),
      count('orders.canceled', 20),
      ratio('orders.abandonment_rate', 0.5),
    ],
  },
  'market:7d': EMPTY,
  'instances:7d': EMPTY,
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
const { Orders } = await import('~/views/Orders')
const { resetStore } = await import('~/store/useStore')
const { clearCache } = await import('~/store/cache')

beforeAll(async () => {
  events = await buildSnapshot()
})

beforeEach(() => {
  resetStore()
  clearCache()
})

afterEach(cleanup)

/** As the page prints a figure, in whatever locale the run has. */
const printed = (unit: Metric['unit'], value: Metric['value']) =>
  formatMetric({ name: 'x', kind: 'observed', unit, value }).text

/** The tile a label names, read as the reader reads it. */
function tile(root: Element, label: string): HTMLElement | null {
  for (const kpi of root.querySelectorAll('.b-kpi')) {
    if (kpi.querySelector('.b-eyebrow')?.textContent === label) return kpi as HTMLElement
  }
  return null
}

const valueOf = (root: Element, label: string) =>
  tile(root, label)?.querySelector('strong')?.textContent

/** What a tile's breakdown says against one of its labels. */
function breakdown(root: Element, tileLabel: string, rowLabel: string) {
  for (const item of tile(root, tileLabel)?.querySelectorAll('dl > div') ?? []) {
    if (item.querySelector('dt')?.textContent === rowLabel)
      return item.querySelector('dd')?.textContent
  }
  return undefined
}

async function chooseFiat(container: Element, code: string) {
  const selectFor = () =>
    [...container.querySelectorAll('select')].find((element) =>
      [...element.options].some((option) => option.textContent === code),
    )
  await waitFor(() => {
    expect(selectFor()).toBeDefined()
  })
  fireEvent.change(selectFor()!, { target: { value: code } })
}

const COMPLETED = () => en.ordersView.completed

describe('Orders · untaken and not completed', () => {
  test('breaks the completed tile down into untaken and not completed, each as a count and a share', async () => {
    // Arrange / Act
    const { container } = render(<Orders window="30d" />)

    // Assert
    await waitFor(() => {
      expect(valueOf(container, COMPLETED())).toBe(printed('count', 422))
    })
    const untaken = breakdown(container, COMPLETED(), en.ordersView.untaken) ?? ''
    expect(untaken).toContain(printed('count', 2410))
    expect(untaken).toContain(printed('ratio', 2410 / CLOSED))
    const notCompleted =
      breakdown(container, COMPLETED(), en.ordersView.notCompleted) ?? ''
    expect(notCompleted).toContain(printed('count', 150))
    expect(notCompleted).toContain(printed('ratio', 150 / CLOSED))
  })

  test('names the canceled orders too little history could classify', async () => {
    const { container } = render(<Orders window="30d" />)

    await waitFor(() => {
      expect(valueOf(container, en.ordersView.canceled)).toBe(printed('count', 2609))
    })
    const sub =
      tile(container, en.ordersView.canceled)?.querySelector('small')?.textContent ?? ''
    expect(sub).toContain(`${printed('count', 49)} ${en.ordersView.unclassified}`)
  })

  test('says what untaken and not completed mean', async () => {
    const { container } = render(<Orders window="30d" />)

    await waitFor(() => {
      expect(valueOf(container, COMPLETED())).toBe(printed('count', 422))
    })
    expect(container.textContent).toContain(en.ordersView.outcomesNote)
  })

  test('renders a snapshot that predates the breakdown as not published, never as zero', async () => {
    // Arrange / Act
    const { container } = render(<Orders window="7d" />)

    // Assert
    await waitFor(() => {
      expect(valueOf(container, COMPLETED())).toBe(printed('count', 10))
    })
    const untaken = breakdown(container, COMPLETED(), en.ordersView.untaken) ?? ''
    expect(untaken).toContain(en.absence.notPublished)
    expect(untaken).not.toContain(printed('count', 0))
  })

  test('no longer shows the abandonment rate, even where a snapshot still signs it', async () => {
    const { container } = render(<Orders window="7d" />)

    await waitFor(() => {
      expect(valueOf(container, COMPLETED())).toBe(printed('count', 10))
    })
    expect(container.textContent).not.toContain(printed('ratio', 0.5))
  })

  test('leaves the breakdown out of a currency reading, which is not signed per currency', async () => {
    // Arrange
    const { container } = render(<Orders window="30d" />)
    await waitFor(() => {
      expect(valueOf(container, COMPLETED())).toBe(printed('count', 422))
    })

    // Act
    await chooseFiat(container, 'ARS')

    // Assert
    await waitFor(() => {
      expect(valueOf(container, COMPLETED())).toBe('9')
    })
    expect(tile(container, COMPLETED())?.querySelector('dl')).toBeNull()
    expect(container.textContent).not.toContain(printed('count', 2410))
  })
})
