import { plural, type Strings } from './strings'

/** Português. Tradução de `en.ts`, que é a fonte. */
export const pt: Strings = {
  locale: 'pt',
  name: 'Português',

  document: {
    title: 'Estatísticas da rede Mostro — bitcoin P2P sobre Nostr | bestiario',
    description:
      'Estatísticas da rede Mostro de troca de bitcoin entre pares, lidas de eventos Nostr assinados e verificadas no seu navegador.',
  },

  units: { days: 'd', hours: 'h', minutes: 'm', seconds: 's' },

  brand: { tagline: 'OBSERVATÓRIO DA REDE' },

  header: {
    windowNav: 'Janela',
    language: 'Idioma',
    windows: { '24h': '24 H', '7d': '7 D', '30d': '30 D', '90d': '90 D', all: 'TUDO' },
    network: 'MAINNET',
    stream: 'STREAM',
    connecting: 'CONECTANDO',
  },

  nav: {
    label: 'Seções',
    overview: 'RESUMO',
    orders: 'ORDENS',
    volume: 'VOLUME',
  },

  filters: {
    legend: 'Filtros',
    fiat: 'Moeda',
    instance: 'Instância',
    allFiat: 'Todas as moedas',
    allInstances: 'Toda a rede',
    unscoped: (name) =>
      `${name} ainda não publica um documento de ordens próprio, portanto aqui só se mostra o que publica sobre si mesma; uma cifra que o publicador não desdobra por instância lê-se como ausência e não como a da rede.`,
    unverifiedScoped: (name, reason) =>
      `${name} publica um documento de ordens próprio, e não passou a verificação neste navegador: ${reason}. Nada dele é mostrado — apenas o que o documento de instâncias diz sobre a instância.`,
    noInstanceVolume:
      'Por instância só se publica o volume total em sats, no documento de comparação. Os montantes por moeda, os tamanhos de ticket, a repartição compra/venda e a conversão de referência são assinados para toda a rede, portanto leem-se como ausência enquanto houver uma instância escolhida.',
    noCompareRow: (name) =>
      `O documento de comparação desta janela não nomeia nenhum bloco para ${name}, portanto não há volume próprio para mostrar — e isso é ausência, não um zero.`,
    unverifiedCompare: (reason) =>
      `O documento de comparação desta janela não passou a verificação neste navegador: ${reason}. Nada por instância é lido dele.`,
    noFiatBreakdown:
      'As cifras do topo são as da moeda: o que moveu, as ordens que a moveram e os seus tickets, tal como o publicador os assina nessa moeda. As faixas de tamanho, a repartição compra/venda e a conversão de referência são assinadas para todas as moedas de uma vez, portanto leem-se como ausência enquanto houver uma escolhida.',
    fiatUnavailable: (code) =>
      `O arquivo não publica nada em ${code} para esta janela, portanto as cifras acima são ausência e não as da rede. Outra janela, ou toda a rede, pode tê-lo.`,
    instanceAndFiat:
      'Para uma instância numa moeda o publicador assina contagens e taxas, e nenhum montante: os montantes são assinados para a rede, e por instância apenas como um total de todas as moedas.',
    unverifiedOrders: (reason) =>
      `O documento de ordens de toda a rede para esta janela não passou a verificação neste navegador: ${reason}. Nada é lido dele, portanto a quota desse mercado não é calculada — e isso é uma prova falhada, não uma cifra que ninguém publicou.`,
    noFiatOrders:
      'Por moeda o arquivo conta as ordens que se completaram, e só essas: criadas, canceladas, em curso e a repartição compra/venda são assinadas para todas as moedas de uma vez, portanto leem-se como ausência enquanto houver uma escolhida.',
    instanceAndFiatOrders:
      'O que segue é o que esta instância contou nesta moeda, no seu próprio documento de ordens. As suas outras cifras são assinadas sobre todas as moedas que opera, não sobre uma.',
  },

  overviewView: {
    heading: 'A rede Mostro, à vista',
  },

  ordersView: {
    heading: 'Ordens',
    caption: 'O que a rede criou na janela escolhida, e no que deu.',
    created: 'Criadas',
    completed: 'Concluídas',
    canceled: 'Canceladas',
    completionRate: 'Taxa de conclusão',
    untaken: 'Não tomadas',
    notCompleted: 'Não concluídas',
    unclassified: 'com histórico insuficiente para classificar',
    outcomesNote:
      'Não tomadas: publicadas e depois canceladas ou expiradas sem que ninguém as tomasse. Um tomador que desiste devolve a ordem ao livro, e isso não conta como tomada. Não concluídas: tomadas e depois canceladas antes de se concretizarem, seja qual for o motivo. Ambas são proporções de todas as ordens que fecharam na janela, a mesma base da taxa de conclusão, de modo que com ela e as não classificadas somam o total.',
    openNow: 'Abertas agora',
    inProgressNow: 'Em curso agora',
    shareHeading: 'Compra e venda',
    buyShare: 'Proporção de compra',
    sellShare: 'Proporção de venda',
    shareNote:
      'O publicador assina esta divisão como proporção do total, não como um detalhamento que um filtro possa cortar. Por isso é lida aqui e não oferecida como filtro.',
    perCurrency: 'Ordens por moeda',
    perCurrencyNote:
      'Contadas no documento de ordens desta janela, que é onde a rede desdobra as suas ordens por moeda.',
    instanceHeading: 'O que esta instância publica sobre si mesma',
    instanceFee: 'Taxa',
    instanceMinOrder: 'Ordem mínima',
    instanceMaxOrder: 'Ordem máxima',
    instanceBond: 'Caução',
    instanceVersion: 'Versão',
    instanceFiat: 'Moedas declaradas',
    instanceSeen: 'Vista pela última vez',
    instanceFirstSeen: 'Vista pela primeira vez',
    instanceSilent: 'Em silêncio há',
    instanceProtocol: 'Versão do protocolo',
    instanceNetworks: 'Redes Lightning',
    instanceCreated: 'Ordens criadas na janela',
    perCurrencyNoInstance:
      'O documento de ordens desta instância não nomeia nenhuma moeda para esta janela.',
    perCurrencyNoDocument:
      'Esta instância não publica um documento de ordens próprio, portanto não há desdobramento por moeda para ler para ela.',
    shareNotPerInstance:
      'Esta repartição é assinada para toda a rede — nem por instância nem por moeda — portanto não se restringe a nenhuma das duas.',
    shareOfCompleted: 'Proporção das completadas',
    shareOfCompletedSub: 'Do que a rede completou nesta janela',
    timeToComplete: 'Mediana do tempo até concluir',
    timeToCompleteNineInTen: '9 em cada 10 levam até',
    timeToCompleteTimed: 'trocas medidas',
    timingNote:
      'A mediana do tempo entre uma troca ser aceita e a sua conclusão: metade termina antes e metade depois. Só são medidas as trocas cuja aceitação o bestiario viu ao vivo — por isso há menos medidas do que concluídas. Ordens de venda aceitas com uma fatura ainda não são medidas, e uma troca que passou por uma disputa conta todo o tempo da disputa, então quando há poucas medidas uma só pode definir o número.',
    timingNotNarrowed:
      'Os tempos de troca são assinados para toda a rede — nem por instância nem por moeda — portanto não se restringem a nenhuma das duas.',
  },

  volumeView: {
    heading: 'Volume',
    caption:
      'O que as ordens concluídas moveram: em sats e nas moedas em que foram cotadas.',
    total: 'Total',
    completed: 'Ordens concluídas',
    ticketAvg: 'Ticket médio',
    ticketTypical: 'Mediana do ticket',
    ticketNineInTen: (amount) => `9 em cada 10 até ${amount}`,
    largest: 'Maior ordem',
    splitHeading: 'Compra e venda',
    buy: 'Comprado',
    sell: 'Vendido',
    sizesHeading: 'Tamanho das ordens',
    sizes: {
      lt_10k: 'menos de 10k',
      '10k_50k': '10k – 50k',
      '50k_200k': '50k – 200k',
      '200k_1m': '200k – 1M',
      gt_1m: 'mais de 1M',
    },
    referenceHeading: 'Numa moeda de referência',
    referenceNote:
      'Inferido das cotações que o publicador tinha no momento. Onde nenhuma estava perto o bastante para precificar uma ordem, isto é ausência e não uma cifra.',
    shareOfNetwork: 'Proporção do volume da rede',
    shareOfNetworkSub: 'Do que toda a rede moveu nesta janela',
    devFees: 'Comissões enviadas ao desenvolvimento',
    instanceCurrencies: 'Moedas que esta instância operou',
    instanceCurrenciesNote:
      'Contadas no documento de ordens da própria instância: quantas ordens completou em cada moeda. Os montantes são publicados para a rede e não por instância.',
    instanceCurrenciesEmpty:
      'Esta instância não publica desdobramento por moeda para esta janela.',
    created: 'Ordens criadas',
    completionRate: 'Taxa de completado',
    shareOfMarket: 'Proporção desse mercado',
    shareOfMarketSub: (code) => `Do que a rede completou em ${code} nesta janela`,
  },

  rail: {
    publisher: 'PUBLICADOR',
    publisherNote:
      'Cada número desta página vem de um evento assinado por esta chave e verificado no seu navegador. A assinatura prova que o bestiario publicou esses números, não que eles estejam certos.',
    relays: 'RELAYS',
    archive: 'ARQUIVO',
    from: 'de',
    until: 'até',
    documents: 'documentos',
    archiveNote:
      'O arquivo só responde por este período. Fora dele não há zeros, há ausência.',
    snapshot: 'INSTANTÂNEO',
    age: 'idade',
    version: 'bestiario',
  },

  map: {
    heading: 'MERCADOS DA REDE',
    caption: (minutes) =>
      `Cada linha é uma ordem em andamento, ou concluída há menos de ${minutes} ${plural(minutes, 'minuto', 'minutos')}, entre a moeda no seu país e o mostro que a opera. Lido ao vivo dos eventos de cada instância.`,
    loadingGeometry: 'CARREGANDO GEOMETRIA…',
    noGeometry: (reason) => `SEM GEOMETRIA · ${reason}`,
    activeMarkets: 'MERCADOS ATIVOS',
    noRoster:
      'Não foi possível verificar a lista de instâncias, então o mapa não pode dizer quem está operando agora.',
    approximateInstances: (approximate, total) =>
      `${approximate} de ${total} ${plural(total, 'instância não nomeia', 'instâncias não nomeiam')} um país, então o ponto delas é uma dispersão e não uma localização. As linhas são reais: cada uma é uma ordem dessa instância.`,
    describe: {
      empty: 'Sem fluxo de ordens para mostrar.',
      flows: (arcs, currencies, instances) =>
        `${arcs} ${plural(arcs, 'fluxo', 'fluxos')} de ordens entre ${currencies} ${plural(currencies, 'moeda', 'moedas')} e ${instances} ${plural(instances, 'instância', 'instâncias')} de Mostro`,
      live: (count) => `${count} em andamento`,
      settling: (count) =>
        `${count} ${plural(count, 'recém-concluído', 'recém-concluídos')}`,
      unplacedCurrencies: (count) =>
        `${count} ${plural(count, 'moeda ficou', 'moedas ficaram')} fora do mapa`,
      unplacedInstances: (count) =>
        `${count} ${plural(count, 'instância ficou', 'instâncias ficaram')} fora do mapa`,
    },
  },

  kpi: {
    orders: (window) => `ORDENS CONCLUÍDAS · ${window}`,
    ordersSub: (rate, total) => `${rate} de um total de ${total} encerradas`,
    volume: (window) => `VOLUME · ${window}`,
    volumeSub: (typical) => `mediana do ticket ${typical}`,
    disputes: (window) => `DISPUTAS · ${window}`,
    disputesSub: (closed, rate) => `${closed} delas encerradas · ${rate} das ordens`,
    rightNow: 'AGORA MESMO',
    rightNowSub: (pending) => `em andamento · ${pending} esperando ser tomadas`,
  },

  matrix: {
    heading: 'MOEDA × INSTÂNCIA · ORDENS CONCLUÍDAS',
    caption: 'Ordens concluídas por cada instância em cada moeda, na janela escolhida',
    instance: 'instância',
    cell: (instance, code, orders) => `${instance} · ${code}: ${orders}`,
    none: 'sem ordens concluídas',
    empty:
      'Nenhuma instância publicou ordens concluídas em nenhuma moeda para esta janela.',
  },

  fiat: {
    heading: 'VOLUME POR MOEDA',
    caption: 'Volume por moeda na janela escolhida',
    currency: 'moeda',
    volume: 'volume',
    sats: 'sats',
    orders: 'ordens',
    ticketAvg: 'ticket médio',
    sortBy: (column) => `Ordenar por ${column}`,
    empty: 'Nada a informar nesta janela.',
  },

  swaps: {
    heading: 'SWAPS',
    caption: 'Swaps entre Lightning e bitcoin em outra rede na janela escolhida',
    rail: 'trocado por',
    completed: 'swaps',
    sats: 'sats',
    typical: 'mediana do swap',
    nineInTen: '9 em 10 abaixo de',
    rails: {
      onchain: 'Bitcoin on-chain',
      liquid: 'Bitcoin na Liquid',
      rootstock: 'Bitcoin na Rootstock',
    },
    note: (count) =>
      `${count} das ordens concluídas foram swaps de sats da Lightning por bitcoin em outra rede. São contadas aqui e não na tabela de moedas; as duas juntas somam as ordens concluídas.`,
    noteUncounted:
      'Os swaps de sats da Lightning por bitcoin em outra rede são contados aqui e não na tabela de moedas; as duas juntas somam as ordens concluídas.',
    tag: 'swap',
  },

  pairs: {
    ordersHeading: 'ORDENS',
    canceled: 'canceladas',
    untaken: 'não tomadas',
    notCompleted: 'não concluídas',
    unclassified: 'sem classificação',
    ticketAvg: 'ticket médio',
    largest: 'maior ordem',
    timeToComplete: 'mediana do tempo até concluir',
    disputesHeading: 'DISPUTAS · DEV FEES',
    disputeRate: 'taxa de disputa',
    resolved: 'resolvidas no período',
    resolutionTypical: 'mediana do tempo de resolução',
    devFees: 'dev fees',
    coverage: 'cobertura',
    impliedVolume: 'volume implícito',
    referenceVolume: 'volume em USD',
  },

  notMeasurable: {
    heading: 'ALÉM DO QUE SE PODE MEDIR',
    items: [
      {
        title: 'Usuários únicos',
        why: 'as chaves são efêmeras por ordem; contar pubkeys conta ordens, não pessoas.',
      },
      {
        title: 'O assunto de uma disputa',
        why: 'o evento de disputa não nomeia a ordem que a provocou.',
      },
      {
        title: 'Por que uma ordem foi cancelada',
        why: 'os eventos registram a mudança de estado, nunca a causa.',
      },
    ],
  },

  disputes: {
    heading: 'DISPUTAS ABERTAS AGORA',
    listLabel: 'Disputas abertas',
    empty: (days) =>
      `Nenhuma disputa está aberta agora, pelos eventos das próprias instâncias dos últimos ${days} dias.`,
    live: (days) =>
      `Disputas que cada instância declarou iniciadas ou em andamento, pelos seus próprios eventos assinados dos últimos ${days} dias. As idades são medidas pelo relógio deste navegador.`,
    status: { initiated: 'iniciada', 'in-progress': 'em andamento' },
    rowTitle: (id, instance) => `Disputa ${id} · instância ${instance}`,
  },

  absence: {
    noData: 'sem dados',
    notMeasured: 'não medido',
    notPublished: 'não publicado',
  },

  info: {
    ticketLabel: 'Mediana e média do ticket, explicadas',
    ticketNote:
      'Mediana: o tamanho da negociação do meio. Metade das ordens concluídas foi menor e metade maior. Média: o volume em sats dividido pelo número de ordens concluídas. Poucas ordens grandes puxam a média para cima, por isso ela fica acima da mediana.',
  },

  inferred: {
    mark: 'inf',
    label: 'Número inferido',
    labelWith: (error) => `Número inferido. ${error}`,
  },

  loading: {
    announcement: (what) => `Carregando ${what}…`,
    figures: 'os números da rede',
  },

  fatal: {
    heading: 'Sem números verificados.',
    timeout: 'Nenhum relay respondeu com o índice do publicador.',
    unverified: (reason) => `O índice não pôde ser verificado: ${reason}.`,
    note: 'Esta página não mostra números que não possa provar.',
  },

  footnote: (relays) =>
    `Lido de ${relays} ${plural(relays, 'relay', 'relays')} e verificado neste navegador com a chave do publicador. Um valor ausente é desenhado como ausente e nunca como zero; um número inferido é marcado como tal.`,
}
