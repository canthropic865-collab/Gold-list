/* GOLDLIST — Trilha: Investimentos */
TRACKS.invest = {
  id: 'invest', name: 'Investimentos', tag: 'Carteira, juros e futuro', char: 'invest',
  ranks: RANK_INVEST, levels: LEVELS,
  intro: 'Construa patrimônio com método: renda fixa, ações, fundos e planejamento — educação, não recomendação.',
  units: [
    { level: 0, title: 'Começando Bem', desc: 'Juros compostos, renda fixa e ações.',
      lessons: [
        { id: 'i1', title: 'Juros Compostos', xp: 15, ex: [
          { t: 'mc', q: 'Juros compostos significam que…', opts: ['Os juros rendem juros (efeito bola de neve)', 'Os juros são cobrados uma vez', 'O rendimento é fixo para sempre'], a: 0, why: 'Rendimento sobre rendimento: o tempo é o ingrediente mais poderoso.' },
          { t: 'mc', q: 'R$ 1.000 a 10% ao ano, juros compostos. Após 2 anos você terá aproximadamente…', opts: ['R$ 1.210', 'R$ 1.200', 'R$ 1.100'], a: 0, why: '1000×1,1 = 1.100; 1.100×1,1 = 1.210. O segundo ano rende sobre o primeiro.' },
          { t: 'tf', q: 'Começar a investir 10 anos antes pode mais que dobro do aporte de quem começa tarde.', a: true, why: 'O composto trabalha com TEMPO: anos iniciais valem ouro.' },
          { t: 'mc', q: 'A regra do 72 estima…', opts: ['Em quantos anos o dinheiro dobra (72 ÷ taxa %)', 'O imposto devido', 'A inflação'], a: 0, why: 'A 12% ao ano, dobra em ~6 anos (72÷12). Aproximação clássica e útil.' },
          { t: 'story', text: 'Warren Buffett começou a investir aos 11 anos e diz que a maior parte da riqueza veio depois dos 50 — pelo efeito composto.', q: 'A grande lição é…', opts: ['Tempo no mercado > timing do mercado', 'Investir só depois dos 50', 'Nunca investir jovem'], a: 0, why: 'Começar cedo, mesmo com pouco, supera esperar o "momento perfeito".' }
        ] },
        { id: 'i2', title: 'Renda Fixa', xp: 15, ex: [
          { t: 'mc', q: 'Tesouro Selic é considerado o investimento…', opts: ['Mais seguro do país, atrelado à taxa básica de juros', 'De altíssimo risco', 'Imobiliário'], a: 0, why: 'É dívida do governo federal: referência de "livre de risco" local, ideal para reserva de emergência.' },
          { t: 'mc', q: 'O CDB que paga 100% do CDI significa que…', opts: ['Rende igual à taxa CDI', 'Rende o dobro do CDI', 'É isento de imposto'], a: 0, why: 'CDI acompanha a Selic na prática. CDBs pagam um % do CDI; FGC cobre até R$ 250 mil por CPF/instituição.' },
          { t: 'tf', q: 'LCI e LCA são isentas de imposto de renda para pessoa física.', a: true, why: 'Isenção legal, mas compare taxas: um CDB de 110% do CDI pode render mais que LCA de 90%.' },
          { t: 'mc', q: 'Reserva de emergência ideal fica em…', opts: ['Liquidez diária e baixo risco (Tesouro Selic, CDB diário)', 'Cripto de alta volatilidade', 'Ações de small caps'], a: 0, why: 'Emergência precisa estar disponível e íntegra: liquidez + segurança, não rentabilidade.' },
          { t: 'order', q: 'Ordene a montagem da base financeira:', items: ['Quitar dívidas caras (cartão, cheque especial)', 'Montar reserva de emergência', 'Definir objetivos e prazos', 'Investir conforme o perfil e objetivo'], why: 'Dívida caras "rendem negativo": pagar 300% a.a. no rotativo perde de qualquer investimento.' }
        ] },
        { id: 'i3', title: 'Ações', xp: 20, ex: [
          { t: 'mc', q: 'Ao comprar uma ação você se torna…', opts: ['Sócio (proprietário de uma fração) da empresa', 'Credor da empresa', 'Dono do prédio da bolsa'], a: 0, why: 'Ação = participação no capital. Credor é quem compra debêntures/títulos de dívida.' },
          { t: 'mc', q: 'Dividendos são…', opts: ['Parte do lucro distribuída aos acionistas', 'Corretagem', 'Imposto'], a: 0, why: 'Empresas maduras distribuem parte do lucro — fluxo de caixa para o sócio.' },
          { t: 'tf', q: 'A Bolsa (B3) é um ambiente organizado onde ações são negociadas com transparência.', a: true, why: 'A B3 concentra negociação, custódia e liquidação no Brasil.' },
          { t: 'mc', q: 'Análise fundamentalista avalia…', opts: ['Negócio, balanços e valuation da empresa', 'Apenas candles de 5 minutos', 'Clima e sazonalidade'], a: 0, why: 'Fundamentalista compra o NEGÓCIO; o gráfico (análise técnica) auxilia o timing.' },
          { t: 'mc', q: 'P/L (preço/lucro) de 10 significa aproximadamente…', opts: ['Você paga 10 anos de lucro atual pela ação', 'A empresa tem 10 acionistas', 'Lucro de 10% garantido'], a: 0, why: 'P/L compara preço ao lucro: útil comparando com o setor e com o histórico — nunca isolado.' }
        ] }
      ] },
    { level: 1, title: 'Diversificando', desc: 'FIIs, ETFs e cripto.',
      lessons: [
        { id: 'i4', title: 'Fundos Imobiliários (FIIs)', xp: 25, ex: [
          { t: 'mc', q: 'FIIs de tijolo investem em…', opts: ['Imóveis físicos (galpões, shoppings) e distribuem aluguéis', 'Apenas ações', 'Moedas estrangeiras'], a: 0, why: 'Tijolo = imóveis reais com aluguel mensal; papel = títulos de dívida imobiliária (CRIs).' },
          { t: 'tf', q: 'Dividendos de FIIs para pessoa física são geralmente isentos de imposto de renda.', a: true, why: 'Rendimentos de FIIs listados são isentos para PF (condições legais aplicáveis) — um dos atrativos.' },
          { t: 'mc', q: 'Risco principal de FII de tijolo:', opts: ['Vacância (imóveis vagos) reduzir a renda', 'O aluguel dobrar demais', 'A B3 fechar'], a: 0, why: 'Vacância e reajustes abaixo da inflação são os riscos centrais do setor.' },
          { t: 'mc', q: 'O valor do FII oscila na bolsa. Se a vacância sobe, o preço tende a…', opts: ['Cair, refletindo a menor renda esperada', 'Subir sempre', 'Congelar'], a: 0, why: 'Preço acompanha expectativa de fluxo de caixa: renda menor → preço menor.' },
          { t: 'fill', q: 'Complete: a sigla que mede o retorno anualizado de aluguéis sobre o preço do imóvel é a taxa de ___', code: 'taxa de ___', answers: ['cap'], bank: ['cap', 'juros2', 'risco0', 'swap'], why: 'Cap rate = receita operacional ÷ valor do imóvel. Comparação básica entre imóveis.' }
        ] },
        { id: 'i5', title: 'ETFs e Indexação', xp: 25, ex: [
          { t: 'mc', q: 'Um ETF (ex.: IVVB11 que segue o S&P 500) é…', opts: ['Um fundo negociado em bolsa que replica um índice', 'Uma ação individual', 'Um título do governo'], a: 0, why: 'Uma ordem = cesta inteira: diversificação instantânea e custo baixo.' },
          { t: 'tf', q: 'Fundos ativos tentam bater o índice; ETFs passivos buscam segui-lo com custo menor.', a: true, why: 'A maioria dos fundos ativos não bate o índice no longo prazo — daí a força da indexação.' },
          { t: 'mc', q: 'Aportes mensais automáticos em ETFs usam a estratégia de…', opts: ['DCA (custo médio gradual)', 'Day trade', 'Alavancagem'], a: 0, why: 'Aporte fixo periódico compra mais quando cai e menos quando sobe — disciplina automatizada.' },
          { t: 'mc', q: 'Taxa de administração alta em ETF…', opts: ['Come o retorno no longo prazo', 'Não importa nada', 'Aumenta o dividendo'], a: 0, why: '1% vs 0,1% a.a. em 30 anos é uma diferença enorme no patrimônio final.' }
        ] },
        { id: 'i6', title: 'Cripto', xp: 25, ex: [
          { t: 'mc', q: 'Bitcoin tem oferta máxima de…', opts: ['21 milhões de unidades', 'Ilimitada', '1 bilhão'], a: 0, why: 'Escassez programada: código limita a emissão — parte da tese de "ouro digital".' },
          { t: 'tf', q: 'Criptomoedas podem perder mais de 70% do valor em ciclos de baixa.', a: true, why: 'Volatilidade extrema faz parte da classe: só aloque o que suporta perder sem comprometer objetivos.' },
          { t: 'mc', q: 'Custódia segura de cripto envolve…', opts: ['Carteira própria com seed guardada offline (cold wallet)', 'Print da chave privada', 'Postar a seed em grupo'], a: 0, why: 'A seed é a chave MESTRA: quem tem a seed tem os fundos. Nunca compartilhe.' },
          { t: 'mc', q: 'Staking em redes proof-of-stake significa…', opts: ['Bloquear moedas para validar a rede e receber recompensas', 'Vender no prejuízo', 'Minerar com CPU'], a: 0, why: 'Validadores são remunerados por proteger a rede — com risco de corte (slashing) e trava.' },
          { t: 'story', text: 'Em 2022, o colapso da exchange FTX levou bilhões de clientes junto. Lição: "not your keys, not your coins".', q: 'O que isso ensina sobre custódia?', opts: ['Deixar tudo em exchange de terceiros carrega risco contraparte real', 'Exchange nunca quebra', 'Chaves próprias são inúteis'], a: 0, why: 'Exchange é para negociar; guarda de longo prazo pede auto-custódia ou instituições reguladas.' }
        ] }
      ] },
    { level: 2, title: 'Construindo a Carteira', desc: 'Diversificação, impostos e perfil.',
      lessons: [
        { id: 'i7', title: 'Diversificação e Alocação', xp: 30, ex: [
          { t: 'mc', q: 'Diversificação serve para…', opts: ['Reduzir o risco específico de cada ativo sem abrir mão do retorno esperado', 'Garantir lucro diário', 'Pagar menos corretagem'], a: 0, why: 'Ativos que não andam juntos suavizam a volatilidade da carteira inteira.' },
          { t: 'mc', q: 'Alocação de ativos é…', opts: ['O percentual de cada classe (ações, renda fixa, etc.) na carteira', 'O horário de compra', 'A corretora escolhida'], a: 0, why: 'Estudos clássicos apontam a alocação como o maior determinante do resultado da carteira.' },
          { t: 'tf', q: 'Rebalanceamento vende o que subiu e compra o que caiu para voltar aos percentuais-alvo.', a: true, why: 'É "vender caro, comprar barato" disciplinado — não é mercado de timing.' },
          { t: 'order', q: 'Ordene a definição de uma carteira:', items: ['Definir objetivo e prazo', 'Avaliar tolerância a risco', 'Escolher a alocação entre classes', 'Escolher os ativos dentro de cada classe', 'Rebalancear periodicamente'], why: 'Objetivo define tudo: prazo e necessidade determinam o risco que faz sentido.' },
          { t: 'sim', q: 'Sua carteira-alvo é 70% renda fixa / 30% ações. Após alta das ações, ficou 60/40. O rebalanceamento correto é…', candles: [{o:40,f:46,h:47,l:39},{o:46,f:52,h:53,l:45},{o:52,f:58,h:59,l:51},{o:58,f:64,h:65,l:57}], opts: ['Vender ações até voltar a 30% e comprar renda fixa', 'Comprar mais ações para "pegar a alta"', 'Vender tudo'], a: 0, why: 'Voltar ao alvo mantém o risco planejado e disciplina compra-baixo/vende-alto.' }
        ] },
        { id: 'i8', title: 'Impostos e Custos', xp: 30, ex: [
          { t: 'mc', q: 'Venda de ações no Brasil com até R$ 20 mil no mês (swing trade) é…', opts: ['Isenta de IR para pessoa física; acima, 15% sobre o lucro', 'Sempre tributada em 20%', 'Isenta para sempre'], a: 0, why: 'Isenção mensal de vendas até 20 mil (não vale para day trade). Acima disso: 15% sobre ganho.' },
          { t: 'mc', q: 'O imposto sobre ganhos na bolsa é pago…', opts: ['Pelo próprio contribuinte, via DARF até o fim do mês seguinte', 'Automaticamente pela corretora, sempre', 'Nunca'], a: 0, why: 'Responsabilidade é do investidor: DARF 6016. Atraso gera multa e juros.' },
          { t: 'tf', q: 'Prejuízos na bolsa podem ser compensados com ganhos futuros da mesma modalidade.', a: true, why: 'Carry-forward de prejuízo: declara no IR e compensa dentro da mesma classe (ação com ação).' },
          { t: 'mc', q: 'Custo total de um investimento inclui…', opts: ['Taxas, corretagem, spread e impostos', 'Apenas a taxa de administração', 'Nada'], a: 0, why: 'Custo total impacta diretamente o retorno líquido — compare sempre taxas inteiras.' },
          { t: 'fill', q: 'Complete o código DARF para pagamento de ganhos na bolsa:', code: 'DARF nº ___', answers: ['6016'], bank: ['6016', '0000', '1234', '7777'], why: '6016 = ganhos líquidos em renda variável. Guardar os controles mensais é essencial.' }
        ] }
      ] },
    { level: 3, title: 'Mestre do Patrimônio', desc: 'Planejamento e simulação de carteira.',
      lessons: [
        { id: 'i9', title: 'Planejamento Financeiro de Vida', xp: 40, ex: [
          { t: 'order', q: 'Ordene as etapas do planejamento:', items: ['Mapear receitas e despesas', 'Eliminar dívidas caras', 'Reserva de emergência (6 meses)', 'Proteção (seguros e previdência)', 'Investimentos por objetivo e prazo'], why: 'Base sólida antes de risco: sem colchão, um imprevisto desmonta a carteira.' },
          { t: 'mc', q: 'Independência financeira (RE) requer…', opts: ['Patrimônio que cubra as despesas anuais ÷ taxa de retirada (ex.: 4%)', 'Apostas esportivas', 'Herança'], a: 0, why: 'Regra dos 4%: patrimônio ≈ 25× a despesa anual. Plano de décadas, não promessa rápida.' },
          { t: 'mc', q: 'Inflação alta erode…', opts: ['O poder de compra — investir abaixo da inflação é perder em termos reais', 'Apenas o salário', 'Nada'], a: 0, why: 'Retorno real = nominal − inflação. 10% a.a. com 9% de inflação = ~1% real.' },
          { t: 'tf', q: 'Objetivos de curto prazo (2 anos) devem ficar majoritariamente em renda fixa pós-fixada ou atrelada ao prazo.', a: true, why: 'Volatilidade de renda variável não cabe em objetivo de 2 anos.' },
          { t: 'story', text: 'No crash de 2008, quem vendeu tudo no fundo do mercado travou a perda; quem manteve a alocação se recuperou em poucos anos.', q: 'A lição comportamental é…', opts: ['Plano e alocação sustentam as crises; vender no pânico trava prejuízo', 'Vender no pânico é ótimo', 'Investir é apostar'], a: 0, why: 'Crises são inevitáveis; a reação a elas é opcional — e define o resultado.' }
        ] },
        { id: 'i10', title: 'Simulador de Carteira', xp: 50, ex: [
          { t: 'proj', text: 'Monte sua primeira carteira simulada (dinheiro fictício) no Simulador de Carteira do app, seguindo as etapas guiadas.',
            steps: [
              { q: 'Etapa 1 — Fundação: qual classe recebe a reserva de emergência?', code: 'carteira = {\n  "reserva": "Tesouro Selic",\n  "___": null\n}', opts: ['acoes', 'cripto100', 'loteria'], a: 0, why: 'Reserva em liquidez diária primeiro; depois cresce a parte arriscada.' },
              { q: 'Etapa 2 — Crescimento: a classe de renda variável mais simples para começar é…', code: 'carteira["acoes"] = "___"', opts: ['ETF amplo (ex.: índice amplo)', 'Small cap aleatória', 'Penny stock'], a: 0, why: 'ETF de índice amplo dá diversificação imediata com custo baixo.' },
              { q: 'Etapa 3 — Renda: para renda mensal isenta, qual classe?', code: 'carteira["renda_mensal"] = "___"', opts: ['FIIs', 'Bitcoin', 'CDB 60 dias'], a: 0, why: 'FIIs distribuem aluguéis mensais, geralmente isentos para PF.' },
              { q: 'Etapa 4 — Proteção: alocação defensiva contra choques…', code: 'carteira["defesa"] = "___"', opts: ['Tesouro IPCA+', 'Cripto alavancada', 'Day trade'], a: 0, why: 'Tesouro IPCA+ protege poder de compra — o "colchão" do portfolio.' },
              { q: 'Etapa 5 — Manutenção: a rotina que mantém os percentuais-alvo é…', code: 'def rotina():\n    return "___"', opts: ['Rebalancear periodicamente', 'Checar preço a cada minuto', 'Comprar na moda'], a: 0, why: 'Rebalanceamento periódico = disciplina. Agora monte a sua no simulador!' }
            ] },
          { t: 'mc', q: 'No Simulador de Carteira do app, o dinheiro é…', opts: ['Fictício — para treinar sem risco', 'Real — invista já', 'Emprestado'], a: 0, why: 'Tudo aqui é simulação educacional. Nenhuma promessa de lucro, nenhuma recomendação.' },
          { t: 'tf', q: 'Diversificar entre classes (fixa, ações, FIIs, ETFs, cripto) reduz o risco total da carteira.', a: true, why: 'Classes diferentes reagem diferente aos mesmos eventos — essa é a essência da diversificação.' }
        ] }
      ] }
  ],
  placement: [
    { t: 'mc', q: 'Juros compostos…', opts: ['Rendem juros sobre juros', 'São cobrados uma vez', 'Não existem'], a: 0 },
    { t: 'mc', q: 'Reserva de emergência deve ser…', opts: ['Líquida e segura', 'Em cripto', 'Em small caps'], a: 0 },
    { t: 'mc', q: 'Ação é…', opts: ['Fração de propriedade da empresa', 'Dívida do governo', 'Seguro'], a: 0 },
    { t: 'tf', q: 'FIIs distribuem rendimentos mensais geralmente isentos para PF.', a: true },
    { t: 'mc', q: 'ETF replica…', opts: ['Um índice', 'Uma empresa só', 'Uma moeda'], a: 0 },
    { t: 'mc', q: 'Isenção de IR em ações (PF) vale para vendas mensais até…', opts: ['R$ 20 mil', 'R$ 1 mil', 'Ilimitado'], a: 0 },
    { t: 'order', q: 'Ordene: quitar dívidas, reserva, objetivos, investir.', items: ['Quitar dívidas caras', 'Reserva de emergência', 'Definir objetivos', 'Investir por perfil'] },
    { t: 'tf', q: 'Rebalanceamento volta a carteira aos percentuais-alvo.', a: true }
  ],
  ctf: [
    { id: 'ci1', name: 'Regra mágica', pts: 100, desc: '72 ÷ 12 = anos para dobrar. flag{6}', a: 'flag{6}', hint: 'Divida 72 por 12.' },
    { id: 'ci2', name: 'Isenção mensal', pts: 150, desc: 'Limite de venda isenta por mês (swing, PF): flag{20k}', a: 'flag{20k}', hint: 'R$ vinte mil.' },
    { id: 'ci3', name: 'DARF', pts: 200, desc: 'Código DARF de ganhos na bolsa: flag{6016}', a: 'flag{6016}', hint: 'Quatro dígitos, começa com 6.' },
    { id: 'ci4', name: 'Mestre do patrimônio', pts: 500, desc: 'Complete a trilha de Investimentos inteira. flag{investidorouro}', a: 'flag{investidorouro}', hint: 'Ouro é o seu nome.' }
  ]
};

finalizeTracks();
