import { plural, type Strings } from './strings'

/**
 * English, and the source of truth every other locale is a translation of.
 *
 * The register to keep: plain, specific, and never overclaiming. This site's
 * whole argument is that it says only what it can prove, and a string that
 * promises more than the data holds undoes that quietly.
 */
export const en: Strings = {
  locale: 'en',
  name: 'English',

  document: {
    title: 'Mostro network statistics — P2P bitcoin on Nostr | bestiario',
    description:
      'Statistics for the Mostro network of peer-to-peer bitcoin trading, read from signed Nostr events and verified in your browser.',
  },

  units: { days: 'd', hours: 'h', minutes: 'm', seconds: 's' },

  brand: { tagline: 'NETWORK OBSERVATORY' },

  header: {
    windowNav: 'Window',
    language: 'Language',
    windows: { '24h': '24 H', '7d': '7 D', '30d': '30 D', '90d': '90 D', all: 'ALL' },
    network: 'MAINNET',
    stream: 'STREAM',
    connecting: 'CONNECTING',
  },

  nav: {
    label: 'Sections',
    overview: 'OVERVIEW',
    orders: 'ORDERS',
    volume: 'VOLUME',
  },

  filters: {
    legend: 'Filters',
    fiat: 'Currency',
    instance: 'Instance',
    allFiat: 'All currencies',
    allInstances: 'The whole network',
    unscoped: (name) =>
      `${name} does not publish an orders document of its own yet, so only what it publishes about itself is shown here; a figure the publisher does not break down per instance reads as absent rather than as the network's.`,
    unverifiedScoped: (name, reason) =>
      `${name} publishes an orders document of its own, and it did not verify in this browser: ${reason}. Nothing from it is shown — only what the instances document says about the instance.`,
    noInstanceVolume:
      'Only the total volume in sats is published per instance, in the comparison document. The per-currency amounts, ticket sizes, buy/sell split and reference conversion are signed for the whole network, so they read as absent while one instance is chosen.',
    noCompareRow: (name) =>
      `The comparison document for this window names no block for ${name}, so there is no volume of its own to show — which is absence, not a zero.`,
    unverifiedCompare: (reason) =>
      `The comparison document for this window did not verify in this browser: ${reason}. Nothing per instance is read from it.`,
    noFiatBreakdown:
      "The headline is the currency's own: what it moved, the orders that moved it and its tickets, as the publisher signs them in that currency. The size buckets, the buy/sell split and the reference conversion are signed for every currency at once, so they read as absent while one is chosen.",
    fiatUnavailable: (code) =>
      `The archive publishes nothing in ${code} for this window, so the figures above are absent rather than the network's. Another window, or the whole network, may have it.`,
    instanceAndFiat:
      'For one instance in one currency the publisher signs counts and rates, and no amount at all — the amounts are signed for the network, and per instance only as a total across every currency.',
    unverifiedOrders: (reason) =>
      `The whole network's orders document for this window did not verify in this browser: ${reason}. Nothing is read from it, so the share of that market is not worked out — which is a failed proof, not a figure nobody published.`,
    noFiatOrders:
      'Per currency the archive counts the orders that completed, and only those: created, canceled, in progress and the buy/sell split are signed for every currency at once, so they read as absent while one is chosen.',
    instanceAndFiatOrders:
      'What follows is what this instance counted in this currency, in its own orders document. Its other figures are signed across every currency it trades, not per one.',
  },

  overviewView: {
    heading: 'The Mostro network, in the open',
  },

  ordersView: {
    heading: 'Orders',
    caption: 'What the network created in the chosen window, and what became of it.',
    created: 'Created',
    completed: 'Completed',
    canceled: 'Canceled',
    completionRate: 'Completion rate',
    untaken: 'Untaken',
    notCompleted: 'Not completed',
    unclassified: 'with too little history to classify',
    outcomesNote:
      'Untaken: published, then canceled or expired with nobody taking it. A taker who walks away puts the order back on the book, and that does not count as a take. Not completed: taken, then canceled before it succeeded, whatever the reason. Both are shares of every order that closed in the window, the same base as the completion rate, so with it and the unclassified they make up the whole.',
    openNow: 'Open right now',
    inProgressNow: 'In progress right now',
    shareHeading: 'Buying and selling',
    buyShare: 'Buy share of orders',
    sellShare: 'Sell share of orders',
    shareNote:
      'The publisher signs this split as a share of the whole, not as a breakdown a filter could cut. It is read here rather than offered as one.',
    perCurrency: 'Orders by currency',
    perCurrencyNote:
      'Counted in this window’s orders document, which is where the network breaks its orders down by currency.',
    instanceHeading: 'What this instance publishes about itself',
    instanceFee: 'Fee',
    instanceMinOrder: 'Minimum order',
    instanceMaxOrder: 'Maximum order',
    instanceBond: 'Bond',
    instanceVersion: 'Version',
    instanceFiat: 'Currencies declared',
    instanceSeen: 'Last seen',
    instanceFirstSeen: 'First seen',
    instanceSilent: 'Silent for',
    instanceProtocol: 'Protocol version',
    instanceNetworks: 'Lightning networks',
    instanceCreated: 'Orders created in the window',
    perCurrencyNoInstance:
      "This instance's own orders document names no currency for this window.",
    perCurrencyNoDocument:
      'This instance publishes no orders document of its own, so there is no breakdown by currency to read for it.',
    shareNotPerInstance:
      'This split is signed for the whole network — not per instance and not per currency — so it does not narrow to either.',
    shareOfCompleted: 'Share of completed orders',
    shareOfCompletedSub: 'Of what the network completed in this window',
    timeToComplete: 'Median time to complete',
    timeToCompleteNineInTen: '9 in 10 within',
    timeToCompleteTimed: 'trades timed',
    timingNote:
      'The median time from a trade being taken to its completion: half finish faster, half slower. Only trades whose take bestiario saw live are timed — which is why fewer are timed than completed. Sell orders taken with an invoice are not timed yet, and a trade that went to dispute counts its whole dispute time, so when few trades are timed a single one can set the figure.',
    timingNotNarrowed:
      'Trade times are signed for the whole network — not per instance and not per currency — so they do not narrow to either.',
  },

  volumeView: {
    heading: 'Volume',
    caption:
      'What completed orders moved: in sats, and in the currencies they were priced in.',
    total: 'Total',
    completed: 'Completed orders',
    ticketAvg: 'Average ticket',
    ticketTypical: 'Median ticket',
    ticketNineInTen: (amount) => `9 in 10 at or under ${amount}`,
    largest: 'Largest order',
    splitHeading: 'Buying and selling',
    buy: 'Bought',
    sell: 'Sold',
    sizesHeading: 'Order sizes',
    sizes: {
      lt_10k: 'under 10k',
      '10k_50k': '10k – 50k',
      '50k_200k': '50k – 200k',
      '200k_1m': '200k – 1M',
      gt_1m: 'over 1M',
    },
    referenceHeading: 'In a reference currency',
    referenceNote:
      'Inferred from the rate snapshots the publisher held at the time. Where none was close enough to price an order, this is absence and not a figure.',
    shareOfNetwork: 'Share of network volume',
    shareOfNetworkSub: 'Of what the whole network moved in this window',
    devFees: 'Dev fees sent',
    instanceCurrencies: 'Currencies this instance traded',
    instanceCurrenciesNote:
      "Counted in the instance's own orders document: how many orders it completed in each currency. The amounts are published for the network and not per instance.",
    instanceCurrenciesEmpty:
      'This instance publishes no breakdown by currency for this window.',
    created: 'Orders created',
    completionRate: 'Completion rate',
    shareOfMarket: 'Share of that market',
    shareOfMarketSub: (code) => `Of what the network completed in ${code} in this window`,
  },

  rail: {
    publisher: 'PUBLISHER',
    publisherNote:
      'Every figure on this page comes from an event signed by this key and verified in your browser. A signature proves bestiario published them, not that they are right.',
    relays: 'RELAYS',
    archive: 'ARCHIVE',
    from: 'from',
    until: 'until',
    documents: 'documents',
    archiveNote:
      'The archive can only speak for this period. Outside it there are no zeros, there is absence.',
    snapshot: 'SNAPSHOT',
    age: 'age',
    version: 'bestiario',
  },

  map: {
    heading: 'MARKETS OF THE NETWORK',
    caption: (minutes) =>
      `Each line is an order in progress, or completed less than ${minutes} ${plural(minutes, 'minute', 'minutes')} ago, between the currency in its country and the mostro running it. Read live from each instance's own events.`,
    loadingGeometry: 'LOADING GEOMETRY…',
    noGeometry: (reason) => `NO GEOMETRY · ${reason}`,
    activeMarkets: 'ACTIVE MARKETS',
    noRoster:
      'The instance roster could not be verified, so the map cannot say who is trading now.',
    approximateInstances: (approximate, total) =>
      `${approximate} of ${total} ${plural(total, 'instance names', 'instances name')} no country, so their point is a scattering and not a location. The lines are real: each one is an order at that instance.`,
    describe: {
      empty: 'No order flow to show.',
      flows: (arcs, currencies, instances) =>
        `${arcs} order ${plural(arcs, 'flow', 'flows')} between ${currencies} ${plural(currencies, 'currency', 'currencies')} and ${instances} Mostro ${plural(instances, 'instance', 'instances')}`,
      live: (count) => `${count} in progress`,
      settling: (count) => `${count} recently completed`,
      // Phrased so it reads at one as well as at many: a count of 1 with a
      // plural verb ("1 currencies could not be placed") is the sort of thing
      // a screen reader makes unmissable.
      unplacedCurrencies: (count) =>
        `${count} ${plural(count, 'currency', 'currencies')} not placed on the map`,
      unplacedInstances: (count) =>
        `${count} ${plural(count, 'instance', 'instances')} not placed on the map`,
    },
  },

  kpi: {
    orders: (window) => `COMPLETED ORDERS · ${window}`,
    ordersSub: (rate, total) => `${rate} of ${total} closed`,
    volume: (window) => `VOLUME · ${window}`,
    volumeSub: (typical) => `median ticket ${typical}`,
    disputes: (window) => `DISPUTES · ${window}`,
    disputesSub: (closed, rate) => `${closed} of them closed · ${rate} of orders`,
    rightNow: 'RIGHT NOW',
    rightNowSub: (pending) => `in progress · ${pending} waiting to be taken`,
  },

  matrix: {
    heading: 'CURRENCY × INSTANCE · COMPLETED ORDERS',
    caption: 'Orders completed by each instance in each currency, in the chosen window',
    instance: 'instance',
    cell: (instance, code, orders) => `${instance} · ${code}: ${orders}`,
    none: 'no completed orders',
    empty: 'No instance published a completed order in any currency for this window.',
  },

  fiat: {
    heading: 'VOLUME BY CURRENCY',
    caption: 'Volume by currency in the chosen window',
    currency: 'currency',
    volume: 'volume',
    sats: 'sats',
    orders: 'orders',
    ticketAvg: 'average ticket',
    sortBy: (column) => `Sort by ${column}`,
    empty: 'Nothing to report in this window.',
  },

  swaps: {
    heading: 'SWAPS',
    caption:
      'Swaps between Lightning and bitcoin on another network in the chosen window',
    rail: 'swapped for',
    completed: 'swaps',
    sats: 'sats',
    typical: 'median swap',
    nineInTen: '9 in 10 under',
    rails: {
      onchain: 'On-chain bitcoin',
      liquid: 'Liquid bitcoin',
      rootstock: 'Rootstock bitcoin',
    },
    note: (count) =>
      `${count} of the completed orders were swaps of Lightning sats for bitcoin on another network. They are counted here and not in the currency table; the two together make up the completed orders.`,
    noteUncounted:
      'Swaps of Lightning sats for bitcoin on another network are counted here and not in the currency table; the two together make up the completed orders.',
    tag: 'swap',
  },

  pairs: {
    ordersHeading: 'ORDERS',
    canceled: 'canceled',
    untaken: 'untaken',
    notCompleted: 'not completed',
    unclassified: 'unclassified',
    ticketAvg: 'average ticket',
    largest: 'largest order',
    timeToComplete: 'median time to complete',
    disputesHeading: 'DISPUTES · DEV FEES',
    disputeRate: 'dispute rate',
    resolved: 'resolved in the window',
    resolutionTypical: 'median resolution time',
    devFees: 'dev fees',
    coverage: 'coverage',
    impliedVolume: 'implied volume',
    referenceVolume: 'volume in USD',
  },

  notMeasurable: {
    heading: 'BEYOND WHAT CAN BE MEASURED',
    items: [
      {
        title: 'Unique users',
        why: 'keys are ephemeral per order; counting pubkeys counts orders, not people.',
      },
      {
        title: 'What a dispute was about',
        why: 'the dispute event does not name the order that caused it.',
      },
      {
        title: 'Why an order was canceled',
        why: 'the events record the change of state, never the cause.',
      },
    ],
  },

  disputes: {
    heading: 'DISPUTES OPEN NOW',
    listLabel: 'Open disputes',
    empty: (days) =>
      `No dispute is open right now, by the instances' own events of the last ${days} days.`,
    live: (days) =>
      `Disputes each instance last called initiated or in progress, from its own signed events of the last ${days} days. Ages are measured against your clock.`,
    status: { initiated: 'initiated', 'in-progress': 'in progress' },
    rowTitle: (id, instance) => `Dispute ${id} · instance ${instance}`,
  },

  absence: {
    noData: 'no data',
    notMeasured: 'not measured',
    notPublished: 'not published',
  },

  info: {
    ticketLabel: 'Median and average ticket, explained',
    ticketNote:
      'Median: the size of the trade in the middle. Half of the completed orders were smaller and half larger. Average: the sats volume divided by the number of completed orders. A few large orders pull the average up, so it sits above the median.',
  },

  inferred: {
    mark: 'inf',
    label: 'Inferred figure',
    labelWith: (error) => `Inferred figure. ${error}`,
  },

  loading: {
    announcement: (what) => `Loading ${what}…`,
    figures: "the network's figures",
  },

  fatal: {
    heading: 'No verified figures.',
    timeout: "No relay answered with the publisher's index.",
    unverified: (reason) => `The index did not verify: ${reason}.`,
    note: 'This page shows no figure it cannot prove.',
  },

  footnote: (relays) =>
    `Read from ${relays} ${plural(relays, 'relay', 'relays')} and verified in this browser against the publisher's key. An absent value is drawn as absent and never as a zero; an inferred figure is marked as one.`,
}
