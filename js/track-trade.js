/* GOLDLIST — Trilha: Day Trade */
TRACKS.trade = {
  id: 'trade', name: 'Day Trade', tag: 'Mercado, gráficos e disciplina', char: 'trade',
  ranks: RANK_TRADE, levels: LEVELS,
  intro: 'Aprenda a ler gráficos, gerenciar risco e controlar a mente — com simulador, sem promessa de lucro.',
  units: [
    { level: 0, title: 'Primeiros Passos no Mercado', desc: 'Candles, níveis e ordens.',
      lessons: [
        { id: 't1', title: 'Anatomia do Candle', xp: 15, ex: [
          { t: 'mc', q: 'Um candle verde (ou oco) indica que…', opts: ['O fechamento ficou ACIMA da abertura', 'O preço caiu', 'O mercado fechou'], a: 0, why: 'Candle de alta: fechou acima de onde abriu. O corpo mostra a distância; as sombras, as extremidades.' },
          { t: 'mc', q: 'O que a sombra superior (pavio) de um candle representa?', opts: ['A máxima atingida no período', 'A abertura', 'O volume'], a: 0, why: 'Pavio de cima = máxima; pavio de baixo = mínima; corpo = abertura e fechamento.' },
          { t: 'chart', q: 'Que padrão de candle é este?', pattern: 'martelo', opts: ['Martelo', 'Estrela cadente', 'Doji', 'Marubozu'], a: 0, why: 'Corpo pequeno no topo e longa sombra inferior: compradores reagiram após queda — possível fundo.' },
          { t: 'chart', q: 'E este padrão?', pattern: 'doji', opts: ['Doji (indecisão)', 'Engolfo de alta', 'Três soldados', 'Martelo'], a: 0, why: 'Abertura ≈ fechamento: equilíbrio entre compradores e vendedores.' },
          { t: 'sim', q: 'Leia o gráfico e diga: o que aconteceu no último candle?', candles: [{o:50,f:44,h:52,l:42},{o:44,f:38,h:46,l:36},{o:38,f:48,h:50,l:37},{o:48,f:56,h:58,l:47}], opts: ['Forte alta (fechou bem acima da abertura)', 'Forte baixa', 'Indecisão total'], a: 0, why: 'Corpo verde grande = domínio dos compradores naquele período.' }
        ] },
        { id: 't2', title: 'Suporte e Resistência', xp: 15, ex: [
          { t: 'mc', q: 'Suporte é…', opts: ['Região de preço onde a demanda costuma segurar as quedas', 'Onde o preço sobe sem parar', 'Uma ordem de venda'], a: 0, why: 'No suporte, compradores históricos voltam a agir. Resistência é o oposto: oferta segura as altas.' },
          { t: 'mc', q: 'Quando o preço rompe a resistência com volume, costuma-se dizer que…', opts: ['Houve rompimento e a resistência pode virar suporte', 'O gráfico quebrou', 'Nada acontece'], a: 0, why: 'Rompimentos com volume têm mais chance de continuidade; sem volume, suspeite de falsa ruptura.' },
          { t: 'tf', q: 'Suportes e resistências são zonas aproximadas, não linhas exatas de centavo.', a: true, why: 'Preço é movido por gente: zonas têm largura. Quer exatidão = quer magia.' },
          { t: 'sim', q: 'O preço testou a mesma região de fundo três vezes e reagiu. O que essa região é?', candles: [{o:50,f:42,h:51,l:40},{o:44,f:46,h:48,l:41},{o:46,f:43,h:47,l:40},{o:43,f:52,h:53,l:42}], opts: ['Suporte', 'Resistência', 'Canal descendente'], a: 0, why: 'Região que repetidamente segura quedas = suporte.' },
          { t: 'chart', q: 'Este padrão de topos repetidos e queda após o segundo topo chama-se…', pattern: 'topo duplo', opts: ['Topo duplo', 'Fundo duplo', 'Três soldados'], a: 0, why: 'Topo duplo: duas tentativas de alta falham na mesma região — clássico sinal de reversão.' }
        ] },
        { id: 't3', title: 'Ordens e Corretoras', xp: 20, ex: [
          { t: 'mc', q: 'Ordem a mercado (market)…', opts: ['Executa imediatamente pelo melhor preço disponível', 'Espera um preço específico', 'Cancela sozinha'], a: 0, why: 'A market garante execução, não preço. A limit garante preço, não execução.' },
          { t: 'mc', q: 'A ordem STOP é usada principalmente para…', opts: ['Limitar perdas (stop loss) ou proteger lucros', 'Aumentar alavancagem', 'Pagar menos corretagem'], a: 0, why: 'Stop loss define, ANTES da operação, o máximo de perda aceitável.' },
          { t: 'tf', q: 'Alavancagem amplifica ganhos E perdas.', a: true, why: 'Alavancar 10x: 1% contra você = 10% do capital. É o que quebra contas rápidos.' },
          { t: 'order', q: 'Ordene a rotina de envio de uma operação protegida:', items: ['Analisar o setup no gráfico', 'Definir ponto de entrada', 'Definir stop loss ANTES de entrar', 'Calcular o tamanho da posição pelo risco', 'Definir alvo (take profit) e enviar a ordem'], why: 'Stop antes de entrada: quem define o stop depois que a posição está negativa tende a adiá-lo.' }
        ] }
      ] },
    { level: 1, title: 'Ferramentas do Trader', desc: 'Indicadores, padrões e gestão de risco.',
      lessons: [
        { id: 't4', title: 'Indicadores Essenciais', xp: 25, ex: [
          { t: 'mc', q: 'RSI acima de 70 costuma indicar…', opts: ['Região sobrecomprada', 'Sobrecompra não existe', 'Fundo do mercado'], a: 0, why: 'RSI > 70 = sobrecomprado; < 30 = sobrevendido. Sinal de exaustão, não de ordem automática.' },
          { t: 'mc', q: 'A média móvel de 200 períodos serve geralmente para…', opts: ['Identificar a tendência de longo prazo', 'Medir volume', 'Calcular dividendos'], a: 0, why: 'Preço acima da MM200 = viés de alta no longo prazo; abaixo, de baixa.' },
          { t: 'tf', q: 'MACD cruza duas médias móveis exponenciais para sinalizar mudanças de momentum.', a: true, why: 'MACD = EMA12 − EMA26, com linha de sinal EMA9 do próprio MACD.' },
          { t: 'mc', q: 'Volume alto num rompimento indica…', opts: ['Participação real (convicção)', 'Erro do gráfico', 'Queda de preço garantida'], a: 0, why: 'Volume valida o movimento. Rompimento sem volume merece desconfiança.' },
          { t: 'mc', q: 'Indicadores são…', opts: ['Ferramentas de leitura, não bola de cristal', 'Garantia de lucro', 'Proibidos'], a: 0, why: 'Nenhum indicador prevê o futuro: eles organizam informação para decisões probabilísticas.' }
        ] },
        { id: 't5', title: 'Padrões de Reversão', xp: 25, ex: [
          { t: 'chart', q: 'Após uma queda, este candle sugere…', pattern: 'martelo', opts: ['Possível reversão para cima', 'Continuação da queda garantida', 'Nada'], a: 0, why: 'Martelo após queda: vendedores empurraram, compradores devolveram — atenção à confirmação.' },
          { t: 'chart', q: 'Este padrão de três candles verdes consecutivos é…', pattern: 'três soldados', opts: ['Três soldados (força compradora)', 'Três corvos', 'Doji triplo'], a: 0, why: 'Três altas sequenciais com corpos consistentes = momentum comprador.' },
          { t: 'chart', q: 'E estes três candles verdes APÓS uma alta prolongada (três corvos no topo)? Na prática, o padrão oposto com candles vermelhos chama-se…', pattern: 'trend de baixa', opts: ['Tendência de baixa (continuação)', 'Tendência de alta', 'Consolidação'], a: 0, why: 'Toques seguidos de mínimas e máximas descendentes = tendência de baixa.' },
          { t: 'tf', q: 'Padrões de candle devem ser confirmados com contexto: nível de preço, volume e tendência maior.', a: true, why: 'Padrão isolado sem contexto é ruído. Contexto primeiro, padrão depois.' },
          { t: 'sim', q: 'Analise: corpo pequeno, sombra superior longa, após alta forte. Nome e implicação?', candles: [{o:40,f:52,h:53,l:39},{o:52,f:62,h:64,l:51},{o:62,f:64,h:86,l:61}], opts: ['Estrela cadente — exaustão compradora', 'Martelo — fundo', 'Marubozu — força total'], a: 0, why: 'Sombra superior longa após alta: compradores falharam em sustentar — cuidado com reversão.' }
        ] },
        { id: 't6', title: 'Gestão de Risco', xp: 30, ex: [
          { t: 'mc', q: 'A regra do 1% diz para arriscar por operação no máximo…', opts: ['1% do capital', '50% do capital', 'Tudo'], a: 0, why: 'Pequeno por operação = sobreviver às sequências de perdas e seguir no jogo.' },
          { t: 'mc', q: 'Risco:retorno de 1:3 significa…', opts: ['Arrisca 10 para ganhar 30', 'Arrisca 30 para ganhar 10', 'Ganha sempre'], a: 0, why: 'Com 1:3, você pode errar 3 em 4 vezes e ainda sair no azul.' },
          { t: 'tf', q: 'Expectativa = (taxa de acerto × ganho médio) − (taxa de erro × perda média).', a: true, why: 'Positiva = estratégia com vantagem estatística; negativa = prejuízo no longo prazo.' },
          { t: 'mc', q: 'Você tem R$ 10.000 e arrisca 1% por trade. Qual o máximo de perda por operação?', opts: ['R$ 100', 'R$ 1.000', 'R$ 10'], a: 0, why: '1% de 10.000 = 100. O stop e o tamanho da posição se calculam a partir disso.' },
          { t: 'story', text: 'No "Flash Crash" de 2010, o Dow Jones caiu ~9% em minutos e se recuperou. Algoritmos e liquidez seca ampliaram o movimento.', q: 'Que proteção individual isso reforça?', opts: ['Stops e limite de exposição — o mercado pode ficar irracional', 'Alavancar no pânico', 'Operar sem stop'], a: 0, why: 'Eventos extremos acontecem: gestão de risco é o que mantém você no jogo.' }
        ] }
      ] },
    { level: 2, title: 'Mente e Estratégia', desc: 'Psicologia, planos e consistência.',
      lessons: [
        { id: 't7', title: 'Psicologia do Trader', xp: 30, ex: [
          { t: 'mc', q: '"Revenge trading" é…', opts: ['Operar por impulso para recuperar a perda recente', 'Uma estratégia de reversão', 'Um indicador'], a: 0, why: 'Operar com raiva aumenta tamanho e reduz critério — a receita da conta zerada.' },
          { t: 'mc', q: 'FOMO leva o trader a…', opts: ['Entrar tarde em movimento que já aconteceu', 'Respeitar o plano', 'Parar de operar'], a: 0, why: 'Medo de ficar de fora gera entradas no topo. Missed trade é melhor que bad trade.' },
          { t: 'tf', q: 'Diário de operações ajuda a identificar erros repetidos e vieses.', a: true, why: 'O que não é medido não melhora: registro entrada, saída, emoção e contexto.' },
          { t: 'order', q: 'Ordene o protocolo anti-tilt:', items: ['Perceber a emoção (raiva/ansiedade)', 'Parar de operar imediatamente', 'Revisar o diário e o plano', 'Voltar só com setup válido e tamanho reduzido'], why: 'Emoção detectada → pausa → análise → retorno controlado.' },
          { t: 'story', text: 'Estudos de finanças comportamentais (Kahneman/Tversky) mostram que a dor de perder ~2x o prazer de ganhar o mesmo valor.', q: 'Esse viés chama-se…', opts: ['Aversão à perda', 'Ancoragem', 'Efeito manada'], a: 0, why: 'Aversão à perda explica segurar prejuízo e realizar lucro cedo demais — contra o plano.' }
        ] },
        { id: 't8', title: 'Estratégias Clássicas', xp: 35, ex: [
          { t: 'mc', q: 'Pullback é…', opts: ['Recuo do preço dentro de uma tendência — entrada a favor', 'Queda sem volta', 'Tipo de ordem'], a: 0, why: 'Comprar o recuo em tendência de alta oferece stop mais próximo e melhor risco:retorno.' },
          { t: 'mc', q: 'Range (mercado lateral) pede…', opts: ['Operar nas bordas: comprar no suporte, vender na resistência', 'Seguir tendência inexistente', 'Alavancar máximo'], a: 0, why: 'Sem tendência, bordas do range definem as entradas probabilísticas.' },
          { t: 'tf', q: 'Breakout trading entra no rompimento de um nível, esperando continuação.', a: true, why: 'Entrada no rompimento (ou no reteste) com volume — stop atrás do nível rompido.' },
          { t: 'order', q: 'Ordene um plano de trade completo:', items: ['Definir mercado e horário de operação', 'Criterios de entrada claros', 'Stop loss e alvo definidos antes', 'Tamanho da posição pelo risco', 'Registro no diário após a saída'], why: 'Plano escrito evita decisão emocional no calor do momento.' },
          { t: 'mc', q: 'Backtesting serve para…', opts: ['Testar a estratégia em dados históricos antes de arriscar', 'Prever amanhã com certeza', 'Evitar o simulador'], a: 0, why: 'Histórico não garante futuro, mas filtra estratégias sem vantagem estatística.' }
        ] }
      ] },
    { level: 3, title: 'Operador Sênior', desc: 'Simulados avançados e plano de carreira.',
      lessons: [
        { id: 't9', title: 'Simulado de Mercado', xp: 40, ex: [
          { t: 'sim', q: 'Mercado em alta, preço volta ao suporte com candle de martelo. Melhor ação?', candles: [{o:60,f:50,h:61,l:48},{o:50,f:44,h:51,l:42},{o:44,f:48,h:49,l:30},{o:48,f:56,h:57,l:47}], opts: ['Comprar o reteste com stop abaixo do fundo', 'Vender descoberto sem stop', 'Não operar nunca mais'], a: 0, why: 'Tendência + suporte + padrão de reversão = setup clássico de pullback. Stop protege se falhar.' },
          { t: 'mc', q: 'Você errou 3 operações seguidas dentro do plano. O que fazer?', opts: ['Continuar dentro do plano — sequências de perda são normais', 'Triplicar a aposta', 'Descartar o plano imediatamente'], a: 0, why: 'Se as regras foram seguidas, variância é esperada. Trocar de plano após 3 trades é ruído.' },
          { t: 'mc', q: 'Notícias econômicas importantes (ex.: decisão de juros) devem te levar a…', opts: ['Reduzir exposição ou não operar na janela do evento', 'Alavancar na direção do "chute"', 'Ignorar completamente'], a: 0, why: 'Eventos geram gaps e volatilidade extrema: gestão de risco inclui o calendário.' },
          { t: 'tf', q: 'No simulador, o objetivo é validar processo e disciplina, não "enriquecer rápido".', a: true, why: 'Simulador treina execução e gestão — sem promessa de lucro no mercado real.' }
        ] },
        { id: 't10', title: 'Plano de Trading e Carreira', xp: 45, ex: [
          { t: 'order', q: 'Ordene a construção do seu plano de trading:', items: ['Definir capital e risco por operação', 'Escolher mercados e horários', 'Escrever regras de entrada e saída', 'Backtest e simulador por 3 meses', 'Revisar métricas mensalmente e ajustar'], why: 'Plano → validação → métricas. Sem isso, é apostar, não operar.' },
          { t: 'mc', q: 'Métrica que mede ganho médio sobre perda média:', opts: ['Payoff (risco:retorno realizado)', 'Volume', 'Corretagem'], a: 0, why: 'Payoff + taxa de acerto compõem a expectativa da estratégia.' },
          { t: 'mc', q: 'Imposto sobre day trade no Brasil (para pessoa física) incide sobre…', opts: ['Lucro mensal em operações day trade (tabela específica, sem isenção de vendas até 20 mil)', 'Todas as operações, mesmo com prejuízo', 'A corretagem'], a: 0, why: 'Day trade tem alíquota própria sobre o ganho líquido mensal e não usa a isenção de vendas até R$ 20 mil (que vale para swing). Compensação de prejuízos é permitida dentro da mesma modalidade. Consulte um contador.' },
          { t: 'tf', q: 'Operar com capital que você precisa no mês seguinte é gestão de risco adequada.', a: false, why: 'Nunca: só capital que pode ficar investido/perdido sem comprometer a vida. Educação e simulação primeiro.' }
        ] }
      ] }
  ],
  placement: [
    { t: 'mc', q: 'Candle verde significa…', opts: ['Fechou acima da abertura', 'Fechou abaixo', 'Neutro sempre'], a: 0 },
    { t: 'mc', q: 'Suporte é região onde…', opts: ['Quedas costumam ser seguradas', 'Altas são travadas', 'Volume é zero'], a: 0 },
    { t: 'tf', q: 'Stop loss limita a perda de uma operação.', a: true },
    { t: 'mc', q: 'RSI acima de 70 indica…', opts: ['Sobrecompra', 'Sobrevenda', 'Alta garantida'], a: 0 },
    { t: 'mc', q: 'Regra do 1% refere-se a…', opts: ['Risco por operação', 'Lucro mínimo', 'Corretagem'], a: 0 },
    { t: 'order', q: 'Ordene: analisar, definir stop, calcular posição, enviar ordem.', items: ['Analisar setup', 'Definir stop', 'Calcular posição', 'Enviar ordem'] },
    { t: 'chart', q: 'Que padrão é este (corpo pequeno, sombra inferior longa, após queda)?', pattern: 'martelo', opts: ['Martelo', 'Estrela cadente', 'Doji'], a: 0 },
    { t: 'tf', q: 'Alavancagem amplia ganhos e perdas.', a: true }
  ],
  ctf: [
    { id: 'ct1', name: 'Leitor de candles', pts: 100, desc: 'Padrão com corpo pequeno + sombra inferior longa após queda: flag{martelo}', a: 'flag{martelo}', hint: 'Ferramenta de carpinteiro.' },
    { id: 'ct2', name: 'Risco puro', pts: 150, desc: 'Capital R$ 5.000, risco 1%: quantos reais por operação? flag{50}', a: 'flag{50}', hint: '1% de 5000.' },
    { id: 'ct3', name: 'Indicador exausto', pts: 200, desc: 'RSI acima de 70 = sobre___. flag{compra}', a: 'flag{compra}', hint: 'Sobre-compra.' },
    { id: 'ct4', name: 'Mestre do gráfico', pts: 500, desc: 'Complete todas as lições da unidade "Ferramentas do Trader". flag{chartmaster}', a: 'flag{chartmaster}', hint: 'Indicadores, padrões e risco.' }
  ]
};
