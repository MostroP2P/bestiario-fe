/**
 * Every user-facing string, as a type.
 *
 * SPEC 13 asked for this from the start: one module, so a translation is a
 * file and not a refactor. The type is the contract — a locale that forgets a
 * string does not compile — and English is the source of truth every other
 * file is a translation of.
 *
 * Anything a figure needs interpolated into it is a function, so a language
 * can put the number where its grammar wants it rather than where English
 * does.
 */
import type { Span } from '~/nostr/address'

/**
 * `one` when there is one of a thing, `many` otherwise.
 *
 * Every count a locale interpolates goes through this. "1 currencies not
 * placed on the map" is the sort of thing a screen reader makes unmissable,
 * and the English source carried it before any translation did.
 */
export function plural(count: number, one: string, many: string): string {
  return count === 1 ? one : many
}

/** The five order-size buckets the volume document publishes. */
export const SIZE_BUCKETS = ['lt_10k', '10k_50k', '50k_200k', '200k_1m', 'gt_1m'] as const
export type SizeBucket = (typeof SIZE_BUCKETS)[number]

export type Strings = {
  readonly locale: string
  /** What the language calls itself, for the picker and for `lang`. */
  readonly name: string

  /** The tab, and what a link to this page says when it is shared. */
  readonly document: {
    /**
     * The tab, and the line a search result is titled with.
     *
     * Written for the second: what is being described comes first, where a
     * search engine weighs it most, and the name of the site comes last,
     * where truncation costs nothing. The site's own sentence for itself is
     * not lost — it is `overviewView.heading`, the page's `h1`, and it is
     * the `og:title` in `index.html`, which is the title a person reads
     * when someone shares the link rather than searches for it.
     */
    readonly title: string
    readonly description: string
  }

  /**
   * Duration units, as the abbreviations a reader of this language expects.
   * French says `j` for a day and Italian `g`; `d` would be a foreign word
   * abbreviated.
   */
  readonly units: {
    readonly days: string
    readonly hours: string
    readonly minutes: string
    readonly seconds: string
  }

  readonly brand: {
    readonly tagline: string
  }

  readonly header: {
    readonly windowNav: string
    /** Labels the language picker, for a reader who cannot see its icon. */
    readonly language: string
    readonly windows: Readonly<Record<Span, string>>
    readonly network: string
    readonly stream: string
    readonly connecting: string
  }

  /** The three sections of SPEC 8, as the header names them. */
  readonly nav: {
    readonly label: string
    readonly overview: string
    readonly orders: string
    readonly volume: string
  }

  /**
   * What a reader can narrow a section by. Only two dimensions are published
   * — the currency and the instance — so only two are offered, and a
   * combination nothing was signed for says so rather than showing a zero.
   */
  readonly filters: {
    readonly legend: string
    readonly fiat: string
    readonly instance: string
    readonly allFiat: string
    readonly allInstances: string
    /** The instance publishes no orders document of its own yet. */
    readonly unscoped: (name: string) => string
    /** Its own document was published, and did not verify in this browser. */
    readonly unverifiedScoped: (name: string, reason: string) => string
    /** What of volume does *not* narrow to one instance. */
    readonly noInstanceVolume: string
    /** The comparison document names no block for this instance. */
    readonly noCompareRow: (name: string) => string
    /** The comparison document did not verify in this browser. */
    readonly unverifiedCompare: (reason: string) => string
    /** What a currency cannot cut, because it is signed for all of them. */
    readonly noFiatBreakdown: string
    /** The chosen currency has nothing published in this window. */
    readonly fiatUnavailable: (code: string) => string
    /** One instance in one currency is signed as a count and nothing else. */
    readonly instanceAndFiat: string
    /** The network's orders document — the share's denominator — failed. */
    readonly unverifiedOrders: (reason: string) => string
    /** What of the orders route a currency cannot cut. */
    readonly noFiatOrders: string
    /** One instance in one currency, from the instance's own document. */
    readonly instanceAndFiatOrders: string
  }

  readonly overviewView: {
    /** The page's only `h1`. Carried by every locale, shown to none of them:
        it is what a screen reader announces the document as, and what a
        search engine reads the page's subject off. */
    readonly heading: string
  }

  readonly ordersView: {
    readonly heading: string
    readonly caption: string
    readonly created: string
    readonly completed: string
    readonly canceled: string
    readonly completionRate: string
    /** Orders that closed from the book, with nobody taking them. */
    readonly untaken: string
    /** Orders that were taken and closed without succeeding. */
    readonly notCompleted: string
    /** Follows a count: the canceled orders with no history to classify. */
    readonly unclassified: string
    /** What untaken and not completed mean, and what they are shares of. */
    readonly outcomesNote: string
    readonly openNow: string
    readonly inProgressNow: string
    readonly shareHeading: string
    readonly buyShare: string
    readonly sellShare: string
    /** Why buy and sell are figures here and not another filter. */
    readonly shareNote: string
    readonly perCurrency: string
    readonly perCurrencyNote: string
    readonly instanceHeading: string
    readonly instanceFee: string
    readonly instanceMinOrder: string
    readonly instanceMaxOrder: string
    readonly instanceBond: string
    readonly instanceVersion: string
    readonly instanceFiat: string
    readonly instanceSeen: string
    readonly instanceFirstSeen: string
    readonly instanceSilent: string
    readonly instanceProtocol: string
    readonly instanceNetworks: string
    readonly instanceCreated: string
    /** Its own document is there and names no currency for this window. */
    readonly perCurrencyNoInstance: string
    /** There is no document of its own to read a breakdown from. */
    readonly perCurrencyNoDocument: string
    /** Why the buy/sell split does not narrow to one instance. */
    readonly shareNotPerInstance: string
    /** A currency's share of what the network completed. */
    readonly shareOfCompleted: string
    readonly shareOfCompletedSub: string
    /** How long a trade takes once taken: the median, SPEC 8.2. */
    readonly timeToComplete: string
    /** Before the p90 beside it: the time 9 in 10 trades finish within. */
    readonly timeToCompleteNineInTen: string
    /** After the count of trades the figures rest on. */
    readonly timeToCompleteTimed: string
    /** What the figure covers: live-observed takes, the missing paths, disputes. */
    readonly timingNote: string
    /** Why the durations do not narrow to an instance or a currency. */
    readonly timingNotNarrowed: string
  }

  readonly volumeView: {
    readonly heading: string
    readonly caption: string
    readonly total: string
    readonly completed: string
    readonly ticketAvg: string
    /** The median ticket (`ticket_p50`). Named as the median, never "typical". */
    readonly ticketTypical: string
    /** The p90 ticket: 9 in 10 completed orders are at or under `amount`. */
    readonly ticketNineInTen: (amount: string) => string
    readonly largest: string
    readonly splitHeading: string
    readonly buy: string
    readonly sell: string
    readonly sizesHeading: string
    readonly sizes: Readonly<Record<SizeBucket, string>>
    readonly referenceHeading: string
    readonly referenceNote: string
    /** This instance's volume as a share of the network's. */
    readonly shareOfNetwork: string
    readonly shareOfNetworkSub: string
    readonly devFees: string
    readonly instanceCurrencies: string
    readonly instanceCurrenciesNote: string
    readonly instanceCurrenciesEmpty: string
    readonly created: string
    readonly completionRate: string
    /** One instance's share of what the network completed in a currency. */
    readonly shareOfMarket: string
    readonly shareOfMarketSub: (code: string) => string
  }

  readonly rail: {
    readonly publisher: string
    readonly publisherNote: string
    readonly relays: string
    readonly archive: string
    readonly from: string
    readonly until: string
    readonly documents: string
    readonly archiveNote: string
    readonly snapshot: string
    readonly age: string
    readonly version: string
  }

  readonly map: {
    readonly heading: string
    /** What the map draws: trades in course, and orders completed this recently. */
    readonly caption: (graceMinutes: number) => string
    readonly loadingGeometry: string
    readonly noGeometry: (reason: string) => string
    readonly activeMarkets: string
    /** Shown when the instance roster is unavailable or fails its proof. */
    readonly noRoster: string
    /** Shown when some instances name no country. */
    readonly approximateInstances: (approximate: number, total: number) => string
    readonly describe: {
      readonly empty: string
      readonly flows: (arcs: number, currencies: number, instances: number) => string
      readonly live: (count: number) => string
      readonly settling: (count: number) => string
      readonly unplacedCurrencies: (count: number) => string
      readonly unplacedInstances: (count: number) => string
    }
  }

  readonly kpi: {
    readonly orders: (window: string) => string
    readonly ordersSub: (rate: string, total: string) => string
    readonly volume: (window: string) => string
    readonly volumeSub: (typical: string) => string
    readonly disputes: (window: string) => string
    /**
     * `closed` is how many of the tile's own disputes have an outcome, never
     * `disputes.resolved`: that is dated by the outcome and can exceed the
     * tile, which reads as nonsense under it.
     */
    readonly disputesSub: (closed: string, rate: string) => string
    readonly rightNow: string
    readonly rightNowSub: (pending: string) => string
  }

  readonly matrix: {
    readonly heading: string
    readonly caption: string
    /** Heads the name column, for a reader who cannot see it is names. */
    readonly instance: string
    /** A cell, as the pointer and the keyboard both reach it. */
    readonly cell: (instance: string, code: string, orders: number) => string
    /** A pair with no completed orders in the window. Absence, not a zero. */
    readonly none: string
    /** No instance completed an order in any currency in this window. */
    readonly empty: string
  }

  readonly fiat: {
    readonly heading: string
    readonly caption: string
    readonly currency: string
    readonly volume: string
    /** The same volume in sats, which every row shares as a unit. */
    readonly sats: string
    readonly orders: string
    readonly ticketAvg: string
    readonly empty: string
    /** The accessible name of a column heading that reorders the table. */
    readonly sortBy: (column: string) => string
  }

  /**
   * Swaps between Lightning and bitcoin on another rail: the BTC-pegged
   * rows of the per-currency family, shown apart from the currencies.
   */
  readonly swaps: {
    readonly heading: string
    readonly caption: string
    readonly rail: string
    readonly completed: string
    /** The Lightning side, in sats. */
    readonly sats: string
    /** `ticket_p50`, the median swap. */
    readonly typical: string
    /** `ticket_p90`, said as the size nine in ten stay under. */
    readonly nineInTen: string
    readonly rails: {
      readonly onchain: string
      readonly liquid: string
      readonly rootstock: string
    }
    /** Why the swaps are not in the currency table, with their count. */
    readonly note: (count: string) => string
    /** The same, when a rail did not publish its count. */
    readonly noteUncounted: string
    /** The short label beside a swap code in a list of currencies. */
    readonly tag: string
  }

  readonly pairs: {
    readonly ordersHeading: string
    readonly canceled: string
    readonly untaken: string
    readonly notCompleted: string
    readonly unclassified: string
    readonly ticketAvg: string
    readonly largest: string
    /** `timing.time_to_complete_p50`, the median time. */
    readonly timeToComplete: string
    readonly disputesHeading: string
    readonly disputeRate: string
    /** `disputes.resolved`: outcomes dated in the window, whenever opened. */
    readonly resolved: string
    /** `disputes.resolution_p50`, the median time. */
    readonly resolutionTypical: string
    readonly devFees: string
    readonly coverage: string
    readonly impliedVolume: string
    readonly referenceVolume: string
  }

  readonly notMeasurable: {
    readonly heading: string
    readonly items: readonly { readonly title: string; readonly why: string }[]
  }

  readonly disputes: {
    readonly heading: string
    readonly listLabel: string
    readonly empty: (days: number) => string
    /** What the book is: the instances' own word, and how far back it reaches. */
    readonly live: (days: number) => string
    /** A dispute's `s` tag, in words. An unknown status is shown as it came. */
    readonly status: Readonly<Record<string, string>>
    /** `instance` is already shortened: a catalogue interpolates, it never formats. */
    readonly rowTitle: (id: string, instance: string) => string
  }

  readonly absence: {
    /** A figure the publisher reported as null. */
    readonly noData: string
    /** A figure the publisher could not measure, and said so. */
    readonly notMeasured: string
    /** A figure nothing published at all. */
    readonly notPublished: string
  }

  /** Notes behind an "i", for a term a reader may not know. */
  readonly info: {
    /** Names the "i" button beside a ticket figure. */
    readonly ticketLabel: string
    /** What the median ticket is, what the average is, and why they differ. */
    readonly ticketNote: string
  }

  readonly inferred: {
    readonly mark: string
    readonly label: string
    readonly labelWith: (error: string) => string
  }

  readonly loading: {
    readonly announcement: (what: string) => string
    readonly figures: string
  }

  readonly fatal: {
    readonly heading: string
    readonly timeout: string
    readonly unverified: (reason: string) => string
    readonly note: string
  }

  readonly footnote: (relays: number) => string
}
