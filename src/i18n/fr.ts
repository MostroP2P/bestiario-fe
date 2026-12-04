import { plural, type Strings } from './strings'

/** Français. Traduction de `en.ts`, qui fait foi. */
export const fr: Strings = {
  locale: 'fr',
  name: 'Français',

  document: {
    title: 'Statistiques du réseau Mostro — bitcoin P2P sur Nostr | bestiario',
    description:
      'Statistiques du réseau Mostro d’échange de bitcoin pair à pair, lues d’événements Nostr signés et vérifiées dans votre navigateur.',
  },

  units: { days: 'j', hours: 'h', minutes: 'min', seconds: 's' },

  brand: { tagline: 'OBSERVATOIRE DU RÉSEAU' },

  header: {
    windowNav: 'Fenêtre',
    language: 'Langue',
    windows: { '24h': '24 H', '7d': '7 J', '30d': '30 J', '90d': '90 J', all: 'TOUT' },
    network: 'MAINNET',
    stream: 'STREAM',
    connecting: 'CONNEXION…',
  },

  nav: {
    label: 'Sections',
    overview: 'APERÇU',
    orders: 'ORDRES',
    volume: 'VOLUME',
  },

  filters: {
    legend: 'Filtres',
    fiat: 'Devise',
    instance: 'Instance',
    allFiat: 'Toutes les devises',
    allInstances: 'Tout le réseau',
    unscoped: (name) =>
      `${name} ne publie pas encore de document d'ordres qui lui soit propre : seul ce qu'elle publie sur elle-même est montré ici ; un chiffre que le publicateur ne ventile pas par instance se lit comme une absence et non comme celui du réseau.`,
    unverifiedScoped: (name, reason) =>
      `${name} publie un document d'ordres qui lui est propre, et il n'a pas passé la vérification dans ce navigateur : ${reason}. Rien n'en est montré — seulement ce que le document des instances dit de l'instance.`,
    noInstanceVolume:
      "Par instance, seul le volume total en sats est publié, dans le document de comparaison. Les montants par devise, les tailles de ticket, la répartition achat/vente et la conversion de référence sont signés pour tout le réseau : ils se lisent donc comme une absence tant qu'une instance est choisie.",
    noCompareRow: (name) =>
      `Le document de comparaison de cette fenêtre ne nomme aucun bloc pour ${name} : il n'y a donc pas de volume qui lui soit propre à montrer — ce qui est une absence et non un zéro.`,
    unverifiedCompare: (reason) =>
      `Le document de comparaison de cette fenêtre n'a pas passé la vérification dans ce navigateur : ${reason}. Rien n'en est lu par instance.`,
    noFiatBreakdown:
      "Les chiffres en tête sont ceux de la devise : ce qu'elle a déplacé, les ordres qui l'ont fait et ses tickets, tels que le publicateur les signe dans cette devise. Les tranches de taille, la répartition achat/vente et la conversion de référence sont signées pour toutes les devises à la fois : elles se lisent comme une absence tant qu'une seule est choisie.",
    fiatUnavailable: (code) =>
      `L'archive ne publie rien en ${code} pour cette fenêtre : les chiffres ci-dessus sont donc une absence et non ceux du réseau. Une autre fenêtre, ou tout le réseau, peut en avoir.`,
    instanceAndFiat:
      'Pour une instance dans une devise, le publicateur signe des comptes et des taux, et aucun montant : les montants sont signés pour le réseau, et par instance seulement comme un total toutes devises confondues.',
    unverifiedOrders: (reason) =>
      `Le document d'ordres de tout le réseau pour cette fenêtre n'a pas passé la vérification dans ce navigateur : ${reason}. Rien n'en est lu, la part de ce marché n'est donc pas calculée — ce qui est une preuve en échec, et non un chiffre que personne n'a publié.`,
    noFiatOrders:
      "Par devise, l'archive compte les ordres qui se sont complétés, et eux seuls : créés, annulés, en cours et la répartition achat/vente sont signés pour toutes les devises à la fois, ils se lisent donc comme une absence tant qu'une seule est choisie.",
    instanceAndFiatOrders:
      "Ce qui suit est ce que cette instance a compté dans cette devise, dans son propre document d'ordres. Ses autres chiffres sont signés sur toutes les devises qu'elle négocie, pas sur une seule.",
  },

  overviewView: {
    heading: 'Le réseau Mostro, à découvert',
  },

  ordersView: {
    heading: 'Ordres',
    caption:
      "Ce que le réseau a créé dans la fenêtre choisie, et ce qu'il en est advenu.",
    created: 'Créés',
    completed: 'Aboutis',
    canceled: 'Annulés',
    completionRate: "Taux d'aboutissement",
    untaken: 'Non pris',
    notCompleted: 'Non aboutis',
    unclassified: 'sans assez d’historique pour être classés',
    outcomesNote:
      'Non pris : publiés, puis annulés ou expirés sans que personne ne les prenne. Un preneur qui se retire remet l’ordre dans le carnet, et cela ne compte pas comme une prise. Non aboutis : pris, puis annulés avant d’aboutir, quelle qu’en soit la raison. Les deux sont des parts de tous les ordres clos dans la fenêtre, la même base que le taux d’aboutissement : avec lui et les non classés, ils forment le total.',
    openNow: 'Ouverts en ce moment',
    inProgressNow: 'En cours en ce moment',
    shareHeading: 'Achat et vente',
    buyShare: "Part d'achat",
    sellShare: 'Part de vente',
    shareNote:
      "L'éditeur signe cette répartition comme une part du total, et non comme une ventilation qu'un filtre pourrait découper. Elle se lit donc ici plutôt que de s'offrir en filtre.",
    perCurrency: 'Ordres par devise',
    perCurrencyNote:
      "Comptées dans le document d'ordres de cette fenêtre, où le réseau ventile ses ordres par devise.",
    instanceHeading: 'Ce que cette instance publie sur elle-même',
    instanceFee: 'Commission',
    instanceMinOrder: 'Ordre minimum',
    instanceMaxOrder: 'Ordre maximum',
    instanceBond: 'Caution',
    instanceVersion: 'Version',
    instanceFiat: 'Devises déclarées',
    instanceSeen: 'Vue pour la dernière fois',
    instanceFirstSeen: 'Vue pour la première fois',
    instanceSilent: 'Silencieuse depuis',
    instanceProtocol: 'Version du protocole',
    instanceNetworks: 'Réseaux Lightning',
    instanceCreated: 'Ordres créés dans la fenêtre',
    perCurrencyNoInstance:
      "Le document d'ordres de cette instance ne nomme aucune devise pour cette fenêtre.",
    perCurrencyNoDocument:
      "Cette instance ne publie pas de document d'ordres qui lui soit propre : il n'y a donc pas de ventilation par devise à lire pour elle.",
    shareNotPerInstance:
      'Cette répartition est signée pour tout le réseau — ni par instance ni par devise — elle ne se restreint donc à aucune des deux.',
    shareOfCompleted: 'Part des ordres complétés',
    shareOfCompletedSub: 'De ce que le réseau a complété dans cette fenêtre',
    timeToComplete: 'Délai de réalisation médian',
    timeToCompleteNineInTen: '9 sur 10 en au plus',
    timeToCompleteTimed: 'échanges mesurés',
    timingNote:
      'Le délai médian entre la prise d’un échange et sa réalisation : la moitié se termine plus vite, l’autre moitié plus lentement. Seuls les échanges dont bestiario a vu la prise en direct sont mesurés — c’est pourquoi on en mesure moins qu’il n’y en a de réalisés. Les ordres de vente pris avec une facture ne sont pas encore mesurés, et un échange passé par un litige compte toute la durée du litige ; quand peu d’échanges sont mesurés, un seul peut donc fixer le chiffre.',
    timingNotNarrowed:
      'Les délais d’échange sont signés pour tout le réseau — ni par instance ni par devise — ils ne se restreignent donc à aucune des deux.',
  },

  volumeView: {
    heading: 'Volume',
    caption:
      'Ce que les ordres aboutis ont déplacé : en sats, et dans les devises où ils étaient libellés.',
    total: 'Total',
    completed: 'Ordres aboutis',
    ticketAvg: 'Ticket moyen',
    ticketTypical: 'Ticket médian',
    ticketNineInTen: (amount) => `9 sur 10 jusqu’à ${amount}`,
    largest: 'Ordre le plus grand',
    splitHeading: 'Achat et vente',
    buy: 'Acheté',
    sell: 'Vendu',
    sizesHeading: 'Taille des ordres',
    sizes: {
      lt_10k: 'moins de 10k',
      '10k_50k': '10k – 50k',
      '50k_200k': '50k – 200k',
      '200k_1m': '200k – 1M',
      gt_1m: 'plus de 1M',
    },
    referenceHeading: 'Dans une devise de référence',
    referenceNote:
      "Déduit des cours que l'éditeur détenait alors. Là où aucun n'était assez proche pour valoriser un ordre, c'est une absence et non un chiffre.",
    shareOfNetwork: 'Part du volume du réseau',
    shareOfNetworkSub: 'De ce que tout le réseau a déplacé dans cette fenêtre',
    devFees: 'Commissions envoyées au développement',
    instanceCurrencies: 'Devises négociées par cette instance',
    instanceCurrenciesNote:
      "Comptées dans le document d'ordres de l'instance elle-même : combien d'ordres elle a complétés dans chaque devise. Les montants sont publiés pour le réseau et non par instance.",
    instanceCurrenciesEmpty:
      'Cette instance ne publie aucune ventilation par devise pour cette fenêtre.',
    created: 'Ordres créés',
    completionRate: 'Taux de complétion',
    shareOfMarket: 'Part de ce marché',
    shareOfMarketSub: (code) =>
      `De ce que le réseau a complété en ${code} dans cette fenêtre`,
  },

  rail: {
    publisher: 'ÉMETTEUR',
    publisherNote:
      'Chaque chiffre de cette page provient d’un événement signé par cette clé et vérifié dans votre navigateur. Une signature prouve que bestiario les a publiés, pas qu’ils sont justes.',
    relays: 'RELAIS',
    archive: 'ARCHIVE',
    from: 'du',
    until: 'au',
    documents: 'documents',
    archiveNote:
      'L’archive ne peut parler que de cette période. En dehors, il n’y a pas de zéros, il y a l’absence.',
    snapshot: 'INSTANTANÉ',
    age: 'âge',
    version: 'bestiario',
  },

  map: {
    heading: 'MARCHÉS DU RÉSEAU',
    caption: (minutes) =>
      `Chaque ligne est un ordre en cours, ou terminé il y a moins de ${minutes} ${plural(minutes, 'minute', 'minutes')}, entre la monnaie dans son pays et le mostro qui l’opère. Lu en direct depuis les événements de chaque instance.`,
    loadingGeometry: 'CHARGEMENT DE LA GÉOMÉTRIE…',
    noGeometry: (reason) => `PAS DE GÉOMÉTRIE · ${reason}`,
    activeMarkets: 'MARCHÉS ACTIFS',
    noRoster:
      'La liste des instances n’a pas pu être vérifiée : la carte ne peut pas dire qui négocie en ce moment.',
    approximateInstances: (approximate, total) =>
      `${approximate} ${plural(total, 'instance sur', 'instances sur')} ${total} ${plural(total, 'ne nomme', 'ne nomment')} aucun pays : leur point est une dispersion et non un emplacement. Les lignes sont réelles : chacune est un ordre de cette instance.`,
    describe: {
      empty: 'Aucun flux d’ordres à montrer.',
      flows: (arcs, currencies, instances) =>
        `${arcs} ${plural(arcs, 'flux', 'flux')} d’ordres entre ${currencies} ${plural(currencies, 'monnaie', 'monnaies')} et ${instances} ${plural(instances, 'instance', 'instances')} Mostro`,
      live: (count) => `${count} en cours`,
      settling: (count) =>
        `${count} ${plural(count, 'récemment terminé', 'récemment terminés')}`,
      unplacedCurrencies: (count) =>
        `${count} ${plural(count, 'monnaie non placée', 'monnaies non placées')} sur la carte`,
      unplacedInstances: (count) =>
        `${count} ${plural(count, 'instance non placée', 'instances non placées')} sur la carte`,
    },
  },

  kpi: {
    orders: (window) => `ORDRES TERMINÉS · ${window}`,
    ordersSub: (rate, total) => `${rate} sur un total de ${total} clôturés`,
    volume: (window) => `VOLUME · ${window}`,
    volumeSub: (typical) => `ticket médian ${typical}`,
    disputes: (window) => `LITIGES · ${window}`,
    disputesSub: (closed, rate) => `${closed} d’entre eux clos · ${rate} des ordres`,
    rightNow: 'EN CE MOMENT',
    rightNowSub: (pending) => `en cours · ${pending} en attente d’être pris`,
  },

  matrix: {
    heading: 'MONNAIE × INSTANCE · ORDRES CLÔTURÉS',
    caption:
      'Ordres clôturés par chaque instance dans chaque monnaie, dans la fenêtre choisie',
    instance: 'instance',
    cell: (instance, code, orders) => `${instance} · ${code} : ${orders}`,
    none: 'aucun ordre clôturé',
    empty:
      'Aucune instance n’a publié d’ordre clôturé dans une monnaie pour cette fenêtre.',
  },

  fiat: {
    heading: 'VOLUME PAR MONNAIE',
    caption: 'Volume par monnaie dans la fenêtre choisie',
    currency: 'monnaie',
    volume: 'volume',
    sats: 'sats',
    orders: 'ordres',
    ticketAvg: 'ticket moyen',
    sortBy: (column) => `Trier par ${column}`,
    empty: 'Rien à signaler dans cette fenêtre.',
  },

  swaps: {
    heading: 'SWAPS',
    caption:
      'Swaps entre Lightning et du bitcoin sur un autre réseau dans la fenêtre choisie',
    rail: 'échangé contre',
    completed: 'swaps',
    sats: 'sats',
    typical: 'swap médian',
    nineInTen: '9 sur 10 sous',
    rails: {
      onchain: 'Bitcoin on-chain',
      liquid: 'Bitcoin sur Liquid',
      rootstock: 'Bitcoin sur Rootstock',
    },
    note: (count) =>
      `${count} des ordres terminés étaient des swaps de sats Lightning contre du bitcoin sur un autre réseau. Ils sont comptés ici et non dans le tableau des devises ; les deux ensemble font les ordres terminés.`,
    noteUncounted:
      'Les swaps de sats Lightning contre du bitcoin sur un autre réseau sont comptés ici et non dans le tableau des devises ; les deux ensemble font les ordres terminés.',
    tag: 'swap',
  },

  pairs: {
    ordersHeading: 'ORDRES',
    canceled: 'annulés',
    untaken: 'non pris',
    notCompleted: 'non aboutis',
    unclassified: 'non classés',
    ticketAvg: 'ticket moyen',
    largest: 'ordre le plus important',
    timeToComplete: 'délai de réalisation médian',
    disputesHeading: 'LITIGES · DEV FEES',
    disputeRate: 'taux de litige',
    resolved: 'résolus dans la période',
    resolutionTypical: 'délai de résolution médian',
    devFees: 'dev fees',
    coverage: 'couverture',
    impliedVolume: 'volume implicite',
    referenceVolume: 'volume en USD',
  },

  notMeasurable: {
    heading: 'AU-DELÀ DE CE QUI PEUT ÊTRE MESURÉ',
    items: [
      {
        title: 'Utilisateurs uniques',
        why: 'les clés sont éphémères par ordre ; compter les pubkeys compte des ordres, pas des personnes.',
      },
      {
        title: 'Le sujet d’un litige',
        why: 'l’événement de litige ne nomme pas l’ordre qui l’a provoqué.',
      },
      {
        title: 'Pourquoi un ordre a été annulé',
        why: 'les événements enregistrent le changement d’état, jamais la cause.',
      },
    ],
  },

  disputes: {
    heading: 'LITIGES OUVERTS MAINTENANT',
    listLabel: 'Litiges ouverts',
    empty: (days) =>
      `Aucun litige n'est ouvert en ce moment, d'après les événements propres aux instances des ${days} derniers jours.`,
    live: (days) =>
      `Litiges que chaque instance a déclarés ouverts ou en cours, d'après ses propres événements signés des ${days} derniers jours. Les âges sont mesurés sur votre horloge.`,
    status: { initiated: 'ouvert', 'in-progress': 'en cours' },
    rowTitle: (id, instance) => `Litige ${id} · instance ${instance}`,
  },

  absence: {
    noData: 'pas de donnée',
    notMeasured: 'non mesuré',
    notPublished: 'non publié',
  },

  info: {
    ticketLabel: 'Ticket médian et moyen, expliqués',
    ticketNote:
      'Médiane : la taille de l’échange du milieu. La moitié des ordres aboutis était plus petite, l’autre moitié plus grande. Moyenne : le volume en sats divisé par le nombre d’ordres aboutis. Quelques gros ordres tirent la moyenne vers le haut, d’où son écart avec la médiane.',
  },

  inferred: {
    mark: 'inf',
    label: 'Chiffre inféré',
    labelWith: (error) => `Chiffre inféré. ${error}`,
  },

  loading: {
    announcement: (what) => `Chargement ${what}…`,
    figures: 'des chiffres du réseau',
  },

  fatal: {
    heading: 'Aucun chiffre vérifié.',
    timeout: 'Aucun relais n’a répondu avec l’index de l’émetteur.',
    unverified: (reason) => `L’index n’a pas passé la vérification : ${reason}.`,
    note: 'Cette page n’affiche aucun chiffre qu’elle ne peut prouver.',
  },

  footnote: (relays) =>
    `Lu depuis ${relays} ${plural(relays, 'relais', 'relais')} et vérifié dans ce navigateur à l’aide de la clé de l’émetteur. Une valeur absente est dessinée comme absente et jamais comme un zéro ; un chiffre inféré est signalé comme tel.`,
}
