/**
 * Reading a report's metrics.
 *
 * A window payload is a flat list of records, and the site looks figures up
 * by name. The one place a metric *name* is parsed rather than matched is the
 * `volume.fiat.<CODE>.<figure>` family — a currency is a first-class column
 * in the table, not a suffix in a string — and the grammar for it lives here,
 * with its own tests, because a name pattern is a contract the daemon can
 * change.
 */
import type { Metric, Payload } from '~/nostr/documents'
import { isSeries } from '~/nostr/documents'

export function metricsOf(payload: Payload | undefined): readonly Metric[] {
  if (!payload || isSeries(payload)) return []
  return payload.metrics
}

export function lookup(metrics: readonly Metric[], name: string): Metric | undefined {
  return metrics.find((metric) => metric.name === name)
}

/**
 * A count's share of the sum of other counts, for a figure bestiario signs
 * as a count but not as a rate.
 *
 * `orders.unclassified` is the one: its share of the orders that closed is
 * `unclassified / (completed + canceled)`, the same arithmetic bestiario does
 * for the untaken and not-completed rates beside it. It is marked inferred,
 * as `shareOfCompleted` in the Orders view is: bestiario signs the counts,
 * not this quotient. Absent when any term is absent or not a number, so a
 * missing figure never reads as a smaller share. Null over an empty whole,
 * as a published rate is.
 */
export function shareOf(
  part: Metric | undefined,
  whole: readonly (Metric | undefined)[],
): Metric | undefined {
  const counts = [part, ...whole].map((metric) => metric?.value)
  if (!part || !counts.every((value): value is number => typeof value === 'number'))
    return undefined
  const [numerator = 0, ...terms] = counts
  const total = terms.reduce((sum, value) => sum + value, 0)
  return {
    name: `${part.name}_rate`,
    // The operands are signed, the quotient is not.
    kind: 'inferred',
    unit: 'ratio',
    value: total === 0 ? null : numerator / total,
  }
}

/**
 * The dispute statuses a dispute does not leave, as the daemon names them
 * under `disputes.status.<status>` (bestiario `docs/SPEC.md` §6.7).
 */
export const DISPUTE_OUTCOMES = [
  'seller_refunded',
  'settled',
  'released',
  'cooperatively_canceled',
] as const

/**
 * The `disputes.status.*` figures of the disputes opened in the window that
 * have since reached an outcome — the terms of a sum for [`formatSum`].
 *
 * This is not `disputes.resolved`. That figure counts every dispute whose
 * outcome landed in the window, whenever it was opened, so after a backlog
 * clears it exceeds `disputes.opened` and a tile that puts the two side by
 * side reads as "80 opened, 118 of them resolved". The status breakdown is
 * of the opened cohort itself, and can never exceed it.
 *
 * Only the statuses the document actually names are summed. The outcome
 * vocabulary has grown — `cooperatively_canceled` arrived with mostro-core
 * 0.15.1 — and a publisher that predates a status folded those cases into
 * another one, so its sum is complete without it. A document naming none of
 * them has not published the breakdown at all, and the sum says so instead
 * of adding up nothing to a zero.
 */
export function disputeOutcomes(
  metrics: readonly Metric[],
): readonly (Metric | undefined)[] {
  const published = DISPUTE_OUTCOMES.map((status) =>
    lookup(metrics, `disputes.status.${status}`),
  ).filter((metric): metric is Metric => metric !== undefined)
  return published.length > 0 ? published : [undefined]
}

/** Figures published per currency, grouped by code. */
export type FiatRow = {
  readonly code: string
  readonly figures: ReadonlyMap<string, Metric>
}

/**
 * A currency code as the documents write one: the code the order carried,
 * in uppercase. Usually three letters, but Mostro trades pegged codes that
 * are longer — `USDT`, `USDC`, `LBTC`, `RBTC` — and a three-letter pattern
 * dropped them, so the per-currency table stopped adding up to the
 * completed count. Figure names are lowercase, so `completion_rate` or
 * `created` still cannot pass for a code.
 */
export const CURRENCY_CODE = /^[A-Z]{3,5}$/

const FIAT_NAME = /^volume\.fiat\.([A-Z]{3,5})\.(.+)$/

/**
 * `volume.fiat.<CODE>.<figure>` grouped into one row per currency, ordered by
 * the code so the table is stable. A name that does not fit the pattern is
 * ignored rather than guessed at.
 */
export function fiatRows(metrics: readonly Metric[]): FiatRow[] {
  const rows = new Map<string, Map<string, Metric>>()
  for (const metric of metrics) {
    const match = FIAT_NAME.exec(metric.name)
    if (!match) continue
    // Both groups are `+`-quantified, so a match has them.
    const code = match[1]!
    const figure = match[2]!
    const row = rows.get(code) ?? new Map<string, Metric>()
    row.set(figure, metric)
    rows.set(code, row)
  }
  return [...rows.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([code, figures]) => ({ code, figures }))
}

/**
 * `<prefix><label>.<figure>` grouped into one block per label, in the
 * publisher's order.
 *
 * The key is a display *label* — `Mostro (82fa8cb9)`, spaces, parentheses
 * and emoji included — so a name is split from the *right*, on its last dot,
 * and never from the left: `mostro.network (abc).volume_sats` has to survive
 * it. Two families are written this way, `instances.` and `compare.`, and
 * both read the grammar from here.
 */
export function labelledBlocks(
  metrics: readonly Metric[],
  prefix: string,
): Map<string, Map<string, Metric>> {
  const blocks = new Map<string, Map<string, Metric>>()
  for (const metric of metrics) {
    if (!metric.name.startsWith(prefix)) continue
    const rest = metric.name.slice(prefix.length)
    const dot = rest.lastIndexOf('.')
    if (dot <= 0 || dot === rest.length - 1) continue
    const label = rest.slice(0, dot)
    const block = blocks.get(label) ?? new Map<string, Metric>()
    block.set(rest.slice(dot + 1), metric)
    blocks.set(label, block)
  }
  return blocks
}

/**
 * The currency blocks of a family — `orders.ARS.completed`,
 * `orders.EUR.created` — one per code, with the figures as they were
 * published so an absent one stays absent.
 *
 * Told apart from the family's own figures by the shape of the segment and
 * not by position: `orders.completed` is the whole window's and opens no
 * block, `orders.completion_rate` is not a code either, and a publisher who
 * adds a figure to the block needs no change here.
 */
export function codeBlocks(
  metrics: readonly Metric[],
  prefix: string,
): { code: string; figures: ReadonlyMap<string, Metric> }[] {
  return [...labelledBlocks(metrics, prefix).entries()]
    .filter(([code]) => CURRENCY_CODE.test(code))
    .map(([code, figures]) => ({ code, figures }))
}

/**
 * An indexed family — `disputes.open.1.id`, `disputes.open.1.age` — rebuilt
 * into one record per entry, in the publisher's order.
 */
export function indexedFamily(
  metrics: readonly Metric[],
  prefix: string,
): { index: number; figures: Map<string, Metric> }[] {
  const pattern = new RegExp(`^${prefix.replace(/\./g, '\\.')}\\.(\\d+)\\.(.+)$`)
  const entries = new Map<number, Map<string, Metric>>()
  for (const metric of metrics) {
    const match = pattern.exec(metric.name)
    if (!match) continue
    const index = Number(match[1])
    const figure = match[2]!
    const record = entries.get(index) ?? new Map<string, Metric>()
    record.set(figure, metric)
    entries.set(index, record)
  }
  return [...entries.entries()]
    .sort(([a], [b]) => a - b)
    .map(([index, figures]) => ({ index, figures }))
}
