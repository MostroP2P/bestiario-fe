import { describe, expect, test } from 'vitest'
import { readFileSync } from 'node:fs'
import {
  codeBlocks,
  disputeOutcomes,
  fiatRows,
  indexedFamily,
  lookup,
  metricsOf,
  shareOf,
} from '~/model/metrics'
import type { Envelope, Metric } from '~/nostr/documents'

function payloadOf(file: string) {
  const event = JSON.parse(readFileSync(`tests/fixtures/snapshot/${file}`, 'utf8')) as {
    content: string
  }
  return (JSON.parse(event.content) as Envelope).payload
}

const volume = metricsOf(payloadOf('volume-all.json'))
const disputes = metricsOf(payloadOf('disputes-all.json'))
const series = metricsOf(payloadOf('series-volume-daily-2026-08.json'))

describe('metricsOf', () => {
  test('reads a window payload', () => {
    // Structure, not the market of the day: these fixtures are regenerated
    // from the live relays and the figures move with the archive.
    expect(volume.length).toBeGreaterThan(5)
    expect(volume.every((metric) => typeof metric.name === 'string')).toBe(true)
  })

  test('reads nothing from a series, which has columns and not metrics', () => {
    expect(series).toEqual([])
  })

  test('reads nothing from a payload that is not there', () => {
    expect(metricsOf(undefined)).toEqual([])
  })
})

describe('lookup', () => {
  test('finds a figure by name', () => {
    const sats = lookup(volume, 'volume.sats')

    expect(sats?.unit).toBe('sats')
    expect(typeof sats?.value).toBe('number')
  })

  test('is undefined for a name nothing published', () => {
    expect(lookup(volume, 'volume.nonexistent')).toBeUndefined()
  })
})

describe('fiatRows', () => {
  test('groups the currencies the network actually traded', () => {
    // Arrange — read the expected set out of the document itself, so this
    // asserts the grouping and never a snapshot of the market.
    const expected = [
      ...new Set(
        volume
          .map((metric) => /^volume\.fiat\.([^.]+)\./.exec(metric.name)?.[1])
          .filter((code): code is string => code !== undefined),
      ),
    ].sort()

    // Act
    const rows = fiatRows(volume)

    // Assert
    expect(rows.map((row) => row.code)).toEqual(expected)
    expect(expected.length).toBeGreaterThan(0)
  })

  test('keeps each currency figures under their own names', () => {
    const row = fiatRows(volume)[0]!

    expect([...row.figures.keys()].sort()).toEqual([
      'orders',
      'ticket_avg',
      'ticket_p50',
      'ticket_p90',
      'total',
    ])
    expect(typeof row.figures.get('orders')?.value).toBe('number')
  })

  test('ignores a name that does not fit the pattern rather than guessing', () => {
    const odd: Metric[] = [
      { name: 'volume.fiat.lowercase.total', kind: 'observed', unit: 'count', value: 1 },
      { name: 'volume.fiat.ARS', kind: 'observed', unit: 'count', value: 1 },
      { name: 'volume.sats', kind: 'observed', unit: 'sats', value: 1 },
    ]

    expect(fiatRows(odd)).toEqual([])
  })

  test('keeps a currency whose code is longer than three letters', () => {
    // Mostro trades USDT, USDC, LBTC and RBTC; a three-letter-only pattern
    // dropped them and the table no longer added up to the completed count.
    const metrics: Metric[] = [
      { name: 'volume.fiat.USD.orders', kind: 'observed', unit: 'count', value: 69 },
      { name: 'volume.fiat.USDT.orders', kind: 'observed', unit: 'count', value: 58 },
      { name: 'volume.fiat.USDC.orders', kind: 'observed', unit: 'count', value: 5 },
      { name: 'volume.fiat.RBTC.sats', kind: 'observed', unit: 'sats', value: 1_000 },
    ]

    const rows = fiatRows(metrics)

    expect(rows.map((row) => row.code)).toEqual(['RBTC', 'USD', 'USDC', 'USDT'])
    expect(rows.find((row) => row.code === 'USDT')?.figures.get('orders')?.value).toBe(58)
  })

  test('does not mistake the reference currency for a traded one', () => {
    // `volume.in.USD.*` is inferred and is a different family; every row
    // here comes from `volume.fiat.*`, which is observed.
    for (const row of fiatRows(volume)) {
      expect(row.figures.get('total')?.kind, row.code).toBe('observed')
    }
  })
})

describe('codeBlocks', () => {
  const count = (name: string, value: number): Metric => ({
    name,
    kind: 'observed',
    unit: 'count',
    value,
  })

  test('opens a block for a code longer than three letters', () => {
    const metrics = [
      count('orders.completed', 1444),
      count('orders.COP.completed', 386),
      count('orders.USDT.completed', 58),
    ]

    const blocks = codeBlocks(metrics, 'orders.')

    expect(blocks.map((block) => block.code)).toEqual(['COP', 'USDT'])
    expect(blocks[1]!.figures.get('completed')?.value).toBe(58)
  })

  test('still opens no block for a figure of the family itself', () => {
    const metrics = [
      count('orders.completion_rate', 1),
      count('orders.ars.created', 1),
      count('orders.TOOLONG.created', 1),
    ]

    expect(codeBlocks(metrics, 'orders.')).toEqual([])
  })
})

describe('indexedFamily', () => {
  test('rebuilds the open dispute book into one record per entry', () => {
    const open = indexedFamily(disputes, 'disputes.open')

    expect(open.length).toBeGreaterThan(10)
    expect(open[0]?.index).toBe(1)
    expect(open[0]?.figures.get('id')?.unit).toBe('text')
    expect(open[0]?.figures.get('age')?.unit).toBe('seconds')
  })

  test('orders by the publisher index and not by string', () => {
    const open = indexedFamily(disputes, 'disputes.open')
    const indices = open.map((entry) => entry.index)

    expect(indices).toEqual([...indices].sort((a, b) => a - b))
  })

  test('is empty for a family nothing published', () => {
    expect(indexedFamily(disputes, 'disputes.closed')).toEqual([])
  })
})

describe('disputeOutcomes · the opened cohort, by how it ended', () => {
  const count = (name: string, value: number): Metric => ({
    name,
    kind: 'observed',
    unit: 'count',
    value,
  })
  const status = (status: string, value: number) =>
    count(`disputes.status.${status}`, value)

  test('selects the terminal statuses and nothing else', () => {
    // Arrange — `initiated` and `in_progress` are still open; `resolved` is
    // dated by the outcome and counts disputes opened before the window.
    const metrics = [
      count('disputes.opened', 80),
      status('initiated', 3),
      status('in_progress', 12),
      status('seller_refunded', 50),
      status('settled', 10),
      status('released', 4),
      status('cooperatively_canceled', 1),
      count('disputes.resolved', 118),
    ]

    // Act
    const terms = disputeOutcomes(metrics)

    // Assert
    expect(terms.map((metric) => metric?.name)).toEqual([
      'disputes.status.seller_refunded',
      'disputes.status.settled',
      'disputes.status.released',
      'disputes.status.cooperatively_canceled',
    ])
  })

  test('sums only what the publisher names, so an older vocabulary is still complete', () => {
    // Arrange — a document from before `cooperatively_canceled` existed, like
    // the snapshot fixture: those cases were published as `seller_refunded`.
    const terms = disputeOutcomes(disputes)

    // Assert — three terms, none of them a stand-in for the missing one.
    expect(terms).toHaveLength(3)
    expect(terms.every((metric) => metric !== undefined)).toBe(true)
    expect(lookup(disputes, 'disputes.status.cooperatively_canceled')).toBeUndefined()
  })

  test('is one absent term, not an empty sum, when no outcome is published', () => {
    expect(disputeOutcomes([count('disputes.opened', 80)])).toEqual([undefined])
  })
})

describe('shareOf', () => {
  const count = (name: string, value: number | null): Metric => ({
    name,
    kind: 'observed',
    unit: 'count',
    value,
  })

  test('divides a count by the sum of the counts it is a share of', () => {
    // Arrange
    const part = count('orders.unclassified', 365)
    const whole = [count('orders.completed', 1705), count('orders.canceled', 6262)]

    // Act
    const share = shareOf(part, whole)

    // Assert
    expect(share?.unit).toBe('ratio')
    // Nobody signed this quotient, only its operands.
    expect(share?.kind).toBe('inferred')
    expect(share?.value).toBeCloseTo(365 / 7967, 12)
  })

  test('is null when the whole is zero, as a published rate is', () => {
    const share = shareOf(count('a', 0), [count('b', 0), count('c', 0)])

    expect(share).toBeDefined()
    expect(share?.value).toBeNull()
  })

  test('is absent when any term was not published, never a share of less', () => {
    const part = count('orders.unclassified', 6)

    expect(shareOf(undefined, [count('b', 1)])).toBeUndefined()
    expect(shareOf(part, [count('b', 1), undefined])).toBeUndefined()
    expect(shareOf(part, [count('b', null)])).toBeUndefined()
  })
})
