(function (root) {
  const playable = [
    {
      id: 1,
      kind: 'main',
      title: 'O encontro da orla',
      character: 'mel',
      district: 'praia',
      difficulty: 1,
      reward: 150,
      playable: true,
      briefing: 'Mel recebe um recado de Lucas e precisa cruzar a praça antes que o neon da orla apague.',
      objective: 'Encontre Mel na praça e acompanhe Lucas até a avenida leste.',
      steps: [
        { type: 'reach', x: 1050, y: 900, r: 85, label: 'Encontre Mel na praça central' },
        { type: 'reach', x: 1650, y: 850, r: 85, label: 'Acompanhe Lucas na avenida leste' }
      ]
    },
    {
      id: 2,
      kind: 'main',
      title: 'Dois caminhos, uma cidade',
      character: 'lucas',
      district: 'praia',
      difficulty: 1,
      reward: 220,
      playable: true,
      briefing: 'Lucas quer provar que a dupla pode começar um novo negócio sem pisar na lei.',
      objective: 'Passe pelos três pontos de encontro traçados por Lucas.',
      steps: [
        { type: 'reach', x: 450, y: 450, r: 80, label: 'Encontre Lucas no cruzamento norte' },
        { type: 'reach', x: 1050, y: 450, r: 80, label: 'Siga até a praça do mercado' },
        { type: 'reach', x: 1650, y: 1250, r: 80, label: 'Feche o combinado na orla' }
      ]
    },
    {
      id: 3,
      kind: 'side',
      type: 'delivery',
      title: 'Encomenda da Lua',
      district: 'praia',
      difficulty: 1,
      reward: 290,
      playable: true,
      briefing: 'Uma caixa de doces precisa chegar ao quiosque da orla sem amassar.',
      objective: 'Pegue a encomenda no mercado e entregue no quiosque leste.',
      steps: [
        { type: 'reach', x: 600, y: 450, r: 75, label: 'Pegue a encomenda no mercado' },
        { type: 'reach', x: 2150, y: 1250, r: 75, label: 'Entregue no quiosque da orla' }
      ]
    },
    {
      id: 4,
      kind: 'side',
      type: 'race',
      title: 'Corrida do pôr do sol',
      district: 'praia',
      difficulty: 2,
      reward: 360,
      playable: true,
      timeLimit: 50,
      briefing: 'Uma corrida amigável entre as luzes da orla. O carro é sua melhor escolha.',
      objective: 'Atravesse cinco checkpoints de carro antes do tempo acabar.',
      onStart: { vehicle: 'car' },
      steps: [
        { type: 'reach', x: 450, y: 450, r: 100, vehicle: 'car', label: 'Checkpoint 1: avenida norte' },
        { type: 'reach', x: 1050, y: 450, r: 100, vehicle: 'car', label: 'Checkpoint 2: mercado' },
        { type: 'reach', x: 1650, y: 850, r: 100, vehicle: 'car', label: 'Checkpoint 3: avenida central' },
        { type: 'reach', x: 2150, y: 1250, r: 100, vehicle: 'car', label: 'Checkpoint 4: orla leste' },
        { type: 'reach', x: 1650, y: 1250, r: 100, vehicle: 'car', label: 'Checkpoint 5: retorno da orla' }
      ]
    },
    {
      id: 5,
      kind: 'side',
      type: 'escape',
      title: 'Fuga da maré',
      district: 'praia',
      difficulty: 2,
      reward: 430,
      playable: true,
      briefing: 'Uma confusão nas ruas chamou atenção da patrulha. Mantenha a calma e escape.',
      objective: 'Evite a patrulha por 20 segundos, sem violência.',
      onStart: { wanted: 2 },
      steps: [
        { type: 'survive', seconds: 20, wanted: 2, label: 'Evite a patrulha por 20 segundos' }
      ]
    },
    {
      id: 6,
      kind: 'side',
      type: 'rescue',
      title: 'Resgate no farol',
      district: 'praia',
      difficulty: 3,
      reward: 500,
      playable: true,
      briefing: 'Um barco de pesca perdeu o rumo perto da Ilha do Farol.',
      objective: 'Use a lancha para localizar o barco e levar o resgate de volta ao píer.',
      onStart: { vehicle: 'boat' },
      steps: [
        { type: 'reach', x: 2000, y: 1600, r: 105, vehicle: 'boat', label: 'Localize o barco de socorro' },
        { type: 'reach', x: 2250, y: 1660, r: 110, vehicle: 'boat', label: 'Siga até a Ilha do Farol' },
        { type: 'reach', x: 2000, y: 1560, r: 95, vehicle: 'boat', label: 'Leve o resgate de volta ao píer' }
      ]
    },
    {
      id: 7,
      kind: 'side',
      type: 'investigation',
      title: 'Três sinais no porto',
      district: 'praia',
      difficulty: 3,
      reward: 570,
      playable: true,
      briefing: 'Lucas encontrou três luzes diferentes piscando sobre os galpões.',
      objective: 'Investigue os três sinais espalhados pelo distrito.',
      steps: [
        { type: 'reach', x: 1800, y: 1250, r: 70, label: 'Investigue o galpão da orla' },
        { type: 'reach', x: 2150, y: 1250, r: 70, label: 'Investigue o posto do porto' },
        { type: 'reach', x: 2150, y: 450, r: 70, label: 'Investigue o sinal no norte' }
      ]
    },
    {
      id: 8,
      kind: 'side',
      type: 'business',
      title: 'A loja da Mel',
      district: 'praia',
      difficulty: 4,
      reward: 640,
      playable: true,
      briefing: 'Mel quer transformar um pontinho vazio em uma loja de surfe e café.',
      objective: 'Colete três materiais e leve tudo até o ponto da futura loja.',
      steps: [
        { type: 'reach', x: 450, y: 1250, r: 70, label: 'Colete madeiras no oeste' },
        { type: 'reach', x: 1050, y: 1250, r: 70, label: 'Colete tecido na praça' },
        { type: 'reach', x: 1650, y: 1250, r: 70, label: 'Colete tintas no leste' },
        { type: 'reach', x: 1800, y: 1250, r: 80, label: 'Entregue os materiais para a loja' }
      ]
    },
    {
      id: 9,
      kind: 'side',
      type: 'protection',
      title: 'Protegendo o farol',
      district: 'praia',
      difficulty: 4,
      reward: 720,
      playable: true,
      briefing: 'O farol ilumina a região e a dupla vai garantir que a área permaneça segura.',
      objective: 'Fique na zona do farol durante 25 segundos e afaste a patrulha.',
      onStart: { wanted: 1 },
      steps: [
        { type: 'survive', x: 2000, y: 1450, r: 150, seconds: 25, wanted: 1, label: 'Proteja a zona do farol por 25 segundos' }
      ]
    },
    {
      id: 10,
      kind: 'side',
      type: 'exploration',
      title: 'Noite de neon',
      district: 'praia',
      difficulty: 5,
      reward: 800,
      playable: true,
      briefing: 'A noite chuvosa revelou cinco postais impossíveis de ignorar.',
      objective: 'Explore cinco mirantes do bairro durante a noite chuvosa.',
      onStart: { time: 22, rain: true },
      steps: [
        { type: 'reach', x: 450, y: 450, r: 75, label: 'Mirante 1: avenida norte' },
        { type: 'reach', x: 1050, y: 850, r: 75, label: 'Mirante 2: praça central' },
        { type: 'reach', x: 1650, y: 450, r: 75, label: 'Mirante 3: telhados neon' },
        { type: 'reach', x: 2150, y: 1250, r: 75, label: 'Mirante 4: orla leste' },
        { type: 'reach', x: 2000, y: 1450, r: 85, label: 'Mirante 5: píer do farol' }
      ]
    }
  ];

  const districts = [
    { id: 'praia', name: 'Praia Neon', status: 'playable', description: 'Bairro inicial com praça, avenidas, beach club, píer e lancha.' },
    { id: 'centro', name: 'Centro Neon', status: 'planned', description: 'Torres, lojas e avenidas iluminadas — expansão planejada.' },
    { id: 'porto', name: 'Porto', status: 'planned', description: 'Galpões, contêineres e movimento de carga — expansão planejada.' },
    { id: 'morro', name: 'Favela no Morro', status: 'planned', description: 'Ruas íngremes e vistas da cidade — expansão planejada.' },
    { id: 'rural', name: 'Zona Rural', status: 'planned', description: 'Chácaras e estradas cercadas de palmeiras — expansão planejada.' },
    { id: 'rodovia', name: 'Rodovia', status: 'planned', description: 'Pistas rápidas ligando a costa ao interior — expansão planejada.' },
    { id: 'ilhas', name: 'Ilhas', status: 'planned', description: 'Ilhas e rotas de lancha — expansão planejada.' }
  ];

  const places = ['Centro Neon', 'Porto', 'Morro', 'Zona Rural', 'Rodovia', 'Ilhas', 'Praia Neon'];
  const sideTypes = [
    { type: 'delivery', label: 'Entrega', objective: 'Entregue a carga no destino marcado' },
    { type: 'race', label: 'Corrida', objective: 'Complete os checkpoints antes do tempo acabar' },
    { type: 'escape', label: 'Fuga', objective: 'Evite a patrulha até sumir do radar' },
    { type: 'rescue', label: 'Resgate', objective: 'Localize a pessoa e leve o resgate ao ponto seguro' },
    { type: 'investigation', label: 'Investigação', objective: 'Reúna as pistas espalhadas pelo distrito' },
    { type: 'business', label: 'Negócio', objective: 'Reúna materiais e abra o novo ponto de negócio' },
    { type: 'protection', label: 'Proteção', objective: 'Mantenha a área protegida pelo tempo indicado' },
    { type: 'exploration', label: 'Exploração', objective: 'Descubra os pontos de visão do distrito' }
  ];

  const storyBeats = [
    'Encontre Lucas no ponto de encontro e ouça o recado',
    'Recupere a encomenda antes que o cliente desista',
    'Ajude um vizinho a resolver um problema do bairro',
    'Escolha o caminho mais seguro para cruzar o distrito',
    'Investigue uma luz suspeita junto ao porto',
    'Proteja o pequeno negócio da dupla por algumas horas',
    'Encontre uma rota alternativa quando a via estiver bloqueada',
    'Reúna as peças necessárias para reabrir o ponto de encontro',
    'Tome uma decisão que afete a confiança entre Mel e Lucas',
    'Leve a dupla até o mirante e feche o capítulo'
  ];

  const missions = playable.slice();
  for (let i = 11; i <= 500; i += 1) {
    const isMain = i <= 108;
    const template = sideTypes[(i - 109 + sideTypes.length) % sideTypes.length];
    const place = places[(i * 3) % places.length];
    const difficulty = Math.min(10, 5 + Math.floor((i - 11) / 45));
    const reward = 800 + (i - 10) * 25 + (difficulty - 5) * 50;
    if (isMain) {
      const chapter = i - 8;
      missions.push({
        id: i,
        kind: 'main',
        title: 'Capítulo ' + chapter + ': ' + place,
        character: chapter % 2 ? 'mel' : 'lucas',
        district: ['centro', 'porto', 'morro', 'rural', 'rodovia', 'ilhas'][(i - 11) % 6],
        difficulty,
        reward,
        playable: false,
        briefing: 'Nova etapa da história de Mel e Lucas na cidade costeira fictícia.',
        objective: storyBeats[(chapter - 1) % storyBeats.length] + ' em ' + place + '.',
        steps: []
      });
    } else {
      missions.push({
        id: i,
        kind: 'side',
        type: template.type,
        title: template.label + ' em ' + place + ' #' + (i - 108),
        district: ['centro', 'porto', 'morro', 'rural', 'rodovia', 'ilhas'][(i - 109) % 6],
        difficulty,
        reward,
        playable: false,
        briefing: 'Desafio secundário planejado para ampliar a vida do bairro.',
        objective: template.objective + ' em ' + place + '.',
        steps: []
      });
    }
  }

  const result = { missions, districts };
  root.NEON_MISSIONS = missions;
  root.NEON_DISTRICTS = districts;
  if (typeof module !== 'undefined' && module.exports) module.exports = result;
})(typeof window !== 'undefined' ? window : globalThis);
