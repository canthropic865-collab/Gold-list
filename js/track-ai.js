/* GOLDLIST — Trilha: Inteligência Artificial */
TRACKS.ai = {
  id: 'ai', name: 'Inteligência Artificial', tag: 'Lógica, ML, LLMs e agentes', char: 'ai',
  ranks: RANK_AI, levels: LEVELS,
  intro: 'Da lógica aos agentes autônomos: entenda, treine e automatize com IA — na prática.',
  units: [
    { level: 0, title: 'Fundamentos', desc: 'Lógica, Python e o que é machine learning.',
      lessons: [
        { id: 'a1', title: 'Lógica e Pensamento Computacional', xp: 15, ex: [
          { t: 'mc', q: 'Se "todo A é B" e "x é A", concluímos que…', opts: ['x é B', 'x não é B', 'nada podemos concluir'], a: 0, why: 'Silogismo básico: a base do raciocínio dedutivo usado em sistemas especialistas.' },
          { t: 'mc', q: 'A porta lógica AND retorna verdadeiro somente quando…', opts: ['Ambas as entradas são verdadeiras', 'Pelo menos uma é verdadeira', 'Nenhuma é verdadeira'], a: 0, why: 'AND exige as duas; OR basta uma; NOT inverte.' },
          { t: 'tf', q: 'Um algoritmo é uma sequência finita e ordenada de passos para resolver um problema.', a: true, why: 'Definição clássica: finito, ordenado e sem ambiguidade.' },
          { t: 'mc', q: 'Um chatbot segue a regra: SE usuário diz "oi" ENTÃO responde "olá". Isso é…', opts: ['IA baseada em regras', 'Aprendizado profundo', 'Computação quântica'], a: 0, why: 'Sistemas baseados em regras foram a primeira geração de IA.' },
          { t: 'order', q: 'Ordene o ciclo de resolução de um problema computacional:', items: ['Entender o problema', 'Modelar (dados e regras)', 'Implementar o algoritmo', 'Testar e depurar', 'Iterar e melhorar'], why: 'Pular o entendimento do problema é a causa nº 1 de projetos fracassados.' }
        ] },
        { id: 'a2', title: 'Python para IA', xp: 15, ex: [
          { t: 'mc', q: 'Qual biblioteca é o padrão para manipulação de tabelas/dados em Python?', opts: ['pandas', 'flask', 'requests'], a: 0, why: 'pandas organiza dados em DataFrames; numpy cuida dos números por trás.' },
          { t: 'fill', q: 'Complete o código que treina um modelo simples de classificação:', code: 'from sklearn.tree import ___TreeClassifier', answers: ['Decision'], bank: ['Decision', 'Random', 'Linear', 'Knn'], why: 'DecisionTreeClassifier é o classificador de árvore de decisão do scikit-learn.' },
          { t: 'mc', q: 'Em Python, o que imprime: len([1,2,3]) + 1 ?', opts: ['4', '3', '6'], a: 0, why: 'len([1,2,3]) = 3; 3 + 1 = 4.' },
          { t: 'tf', q: 'Em Python, listas são imutáveis.', a: false, why: 'Listas são mutáveis; tuplas são imutáveis.' },
          { t: 'mc', q: 'Para dividir dados em treino e teste usamos…', opts: ['train_test_split', 'fit_transform', 'concat'], a: 0, why: 'Nunca avalie o modelo nos mesmos dados do treino — isso é vazamento.' }
        ] },
        { id: 'a3', title: 'O Que É Machine Learning', xp: 20, ex: [
          { t: 'mc', q: 'Aprendizado supervisionado significa que…', opts: ['Os dados têm rótulos (respostas conhecidas)', 'O modelo inventa rótulos', 'Não há dados'], a: 0, why: 'Supervisionado: entrada + resposta (ex.: e-mail → spam ou não). Não supervisionado: sem rótulos (clusters).' },
          { t: 'mc', q: 'Classificar e-mails em spam/não-spam é um problema de…', opts: ['Classificação', 'Regressão', 'Agrupamento'], a: 0, why: 'Duas categorias fixas = classificação binária. Prever um número (preço) = regressão.' },
          { t: 'tf', q: 'Overfitting é quando o modelo decora os dados de treino e erra em dados novos.', a: true, why: 'O modelo "decoreba" não generaliza. Combata com mais dados, regularização e validação.' },
          { t: 'mc', q: 'A métrica acurácia pode enganar quando…', opts: ['As classes são muito desbalanceadas (99% não-spam)', 'Os dados são numéricos', 'O modelo é linear'], a: 0, why: 'Se 99% é "não-spam", acertar tudo como "não-spam" dá 99% sem inteligência alguma. Use precisão/recall.' },
          { t: 'order', q: 'Ordene o fluxo de um projeto de ML:', items: ['Coletar dados', 'Limpar e preparar', 'Treinar o modelo', 'Avaliar com métricas', 'Implantar e monitorar'], why: '80% do trabalho real de ML é coleta e preparação de dados.' }
        ] }
      ] },
    { level: 1, title: 'Modelos e LLMs', desc: 'Redes neurais, LLMs e prompt engineering.',
      lessons: [
        { id: 'a4', title: 'Redes Neurais', xp: 25, ex: [
          { t: 'mc', q: 'Um "neurônio" artificial calcula…', opts: ['Soma ponderada das entradas + função de ativação', 'A média dos dados', 'Uma tabela verdade'], a: 0, why: ' pesos × entradas + viés → ativação (ReLU, sigmoid…). Milhões disso em camadas = rede profunda.' },
          { t: 'mc', q: 'Backpropagation serve para…', opts: ['Ajustar os pesos com base no erro', 'Apagar a rede', 'Juntar dados'], a: 0, why: 'O erro propaga de trás para frente, corrigindo pesos — é como a rede "aprende".' },
          { t: 'tf', q: 'A função ReLU retorna o próprio valor se positivo e zero se negativo.', a: true, why: 'ReLU(x) = max(0, x): simples e eficaz em redes profundas.' },
          { t: 'mc', q: 'Uma "época" (epoch) no treinamento é…', opts: ['Uma passada completa por todo o dataset', 'Um neurônio', 'Uma camada'], a: 0, why: 'Muitas épocas demais → overfitting; de menos → underfitting.' },
          { t: 'fill', q: 'Complete a ativação mais usada em redes profundas:', code: 'model.add(Dense(64, activation=___))', answers: ['relu'], bank: ['relu', 'softmax2', 'cold', 'wifi'], why: 'relu é o padrão em camadas ocultas por ser simples e evitar o problema do gradiente desvanecente.' }
        ] },
        { id: 'a5', title: 'LLMs por Dentro', xp: 25, ex: [
          { t: 'mc', q: 'LLMs (como os modelos da Mistral AI) geram texto…', opts: ['Prevendo o próximo token, um de cada vez', 'Copiando da internet', 'Buscando respostas prontas num banco'], a: 0, why: 'Autoregressão: o modelo prevê o próximo token condicionado ao contexto.' },
          { t: 'mc', q: '"Token" em LLMs é…', opts: ['Uma unidade de texto (palavra ou pedaço de palavra)', 'Um virus', 'Uma senha'], a: 0, why: 'Modelos processam tokens, não letras. "inteligência" pode virar 3-4 tokens.' },
          { t: 'tf', q: 'A janela de contexto limita quantos tokens o modelo consegue considerar de uma vez.', a: true, why: 'Passou do limite, o conteúdo antigo "sai" do contexto — por isso resumir ajuda.' },
          { t: 'mc', q: 'Alucinação em LLMs é…', opts: ['Resposta confabulada com aparência confiável', 'Tela piscando', 'Modelo travado'], a: 0, why: 'O modelo otimiza plausibilidade, não verdade — sempre valide fatos críticos.' },
          { t: 'story', text: 'O artigo "Attention Is All You Need" (2017) apresentou os Transformers, substituindo redes recorrentes e viabilizando os LLMs modernos.', q: 'Qual mecanismo foi a chave?', opts: ['Atenção (self-attention)', 'Recorrência', 'Árvores de decisão'], a: 0, why: 'Self-attention processa o contexto todo em paralelo, capturando relações distantes no texto.' }
        ] },
        { id: 'a6', title: 'Prompt Engineering', xp: 25, ex: [
          { t: 'mc', q: 'Few-shot prompting significa…', opts: ['Incluir exemplos de entrada e saída desejada no prompt', 'Pedir com raiva', 'Usar menos tokens'], a: 0, why: 'Exemplos guiam o formato e o estilo da resposta — "shots" = exemplos.' },
          { t: 'mc', q: 'Qual prompt tende a gerar melhor resultado?', opts: ['"Resuma este contrato em 5 bullets para um leigo, citando riscos"', '"Resuma isso"', '"Faça um resumo bom por favor"'], a: 0, why: 'Papel + tarefa + formato + restrições = prompt eficaz.' },
          { t: 'tf', q: 'Chain-of-thought pede que o modelo raciocine passo a passo antes da resposta final.', a: true, why: 'Explicitar o raciocínio melhora resultados em problemas de lógica e matemática.' },
          { t: 'order', q: 'Ordene os componentes de um prompt de sistema robusto:', items: ['Definir o papel da IA', 'Descrever a tarefa', 'Estabelecer restrições e regras', 'Definir o formato da saída', 'Fornecer exemplos'], why: 'Estrutura clara reduz alucinação e padroniza saídas.' },
          { t: 'mc', q: 'Temperatura baixa (0.0–0.3) em LLMs produz…', opts: ['Respostas mais determinísticas e consistentes', 'Respostas mais criativas', 'Erros de sintaxe'], a: 0, why: 'Temperatura alta = mais aleatoriedade/criatividade; baixa = mais previsível. Para código, prefira baixa.' }
        ] }
      ] },
    { level: 2, title: 'IA Generativa e Automação', desc: 'Gerar conteúdo e automatizar tarefas.',
      lessons: [
        { id: 'a7', title: 'IA Generativa', xp: 30, ex: [
          { t: 'mc', q: 'Modelos de difusão (ex.: geradores de imagem) criam imagens…', opts: ['Removendo ruído gradualmente a partir do texto', 'Copiando fotos da web', 'Desenhando pixel por pixel por regras'], a: 0, why: 'O modelo aprende a "des-ruidar" imagens condicionado ao prompt.' },
          { t: 'tf', q: 'Conteúdo gerado por IA pode conter erros factuais e deve ser revisado por humanos.', a: true, why: 'Human-in-the-loop é princípio básico de uso responsável de IA generativa.' },
          { t: 'mc', q: 'Uso ético questionável de IA generativa:', opts: ['Criar voz clonada de pessoa real para enganar (deepfake)', 'Gerar rascunhos de texto', 'Gerar ideias de design'], a: 0, why: 'Deepfakes enganosos violam direitos de imagem e podem configurar crime.' },
          { t: 'mc', q: 'RAG (Retrieval-Augmented Generation) combina…', opts: ['Busca em documentos próprios + geração do LLM', 'Duas LLMs brigando', 'Som de alta qualidade'], a: 0, why: 'RAG ancora a resposta em seus documentos, reduzindo alucinação.' }
        ] },
        { id: 'a8', title: 'Automações com IA', xp: 30, ex: [
          { t: 'order', q: 'Ordene uma automação típica "e-mail → IA → planilha":', items: ['Gatilho: novo e-mail recebido', 'Extrair o conteúdo do e-mail', 'Enviar para o LLM com prompt estruturado', 'Validar a saída (JSON válido?)', 'Gravar resultado na planilha'], why: 'Sempre valide a saída da IA antes de persistir — automações espalham erros rápido.' },
          { t: 'fill', q: 'Complete o código que chama um LLM e trata falhas:', code: 'try:\n    r = llm(prompt)\nexcept ___:\n    r = "erro"', answers: ['Exception'], bank: ['Exception', 'Erro', 'Fail', 'None'], why: 'Tratar exceções evita que a automação inteira caia por um único retorno inválido.' },
          { t: 'mc', q: 'Webhook é…', opts: ['Chamada HTTP que um sistema faz no seu endpoint quando algo acontece', 'Um tipo de gancho de pesca', 'Um comentário em código'], a: 0, why: 'Webhooks são o coração das automações orientadas a eventos.' },
          { t: 'tf', q: 'Idempotência (rodar duas vezes sem duplicar efeito) é desejável em automações.', a: true, why: 'Retries acontecem; sem idempotência, você duplica e-mails, cobranças e registros.' }
        ] }
      ] },
    { level: 3, title: 'Agentes e Projetos', desc: 'Agentes autônomos e mini-projeto guiado.',
      lessons: [
        { id: 'a9', title: 'Agentes de IA', xp: 35, ex: [
          { t: 'mc', q: 'Um agente de IA diferencia-se de um chatbot porque…', opts: ['Planeja passos e usa ferramentas para atingir um objetivo', 'Fala mais bonito', 'É sempre maior'], a: 0, why: 'Agente = LLM + ferramentas + loop de planejamento/ação/observação.' },
          { t: 'order', q: 'Ordene o loop ReAct de um agente:', items: ['Receber o objetivo', 'Raciocinar (Thought): o que fazer agora?', 'Agir (Action): chamar ferramenta', 'Observar (Observation): o resultado', 'Repetir até concluir e responder'], why: 'Thought → Action → Observation em loop é o padrão ReAct.' },
          { t: 'mc', q: 'Risco clássico de agentes autônomos:', opts: ['Loop infinito gastando recursos sem atingir a meta', 'Respostas curtas demais', 'Usar pouca memória RAM'], a: 0, why: 'Limite de passos, orçamento e human-in-the-loop são controles essenciais.' },
          { t: 'tf', q: 'Function calling permite que o LLM solicite a execução de funções do seu sistema com argumentos estruturados.', a: true, why: 'É a ponte entre linguagem natural e ações reais (APIs, bancos, arquivos).' }
        ] },
        { id: 'a10', title: 'Mini-Projeto: Classificador Guiado', xp: 50, ex: [
          { t: 'proj', text: 'Vamos construir, passo a passo, um classificador de sentimentos simples (positivo/negativo) em Python. Siga as etapas!',
            steps: [
              { q: 'Etapa 1 — carregar os dados. Qual biblioteca organiza os dados em tabela?', code: 'import ___ as pd\ndf = pd.read_csv("avisos.csv")', opts: ['pandas', 'flask', 'math'], a: 0, why: 'pandas é o padrão para dados tabulares.' },
              { q: 'Etapa 2 — separar treino e teste. Qual função divide os dados?', code: 'from sklearn.model_selection import train_test_split\nX_tr, X_te, y_tr, y_te = ___(X, y)', opts: ['train_test_split', 'split_train', 'divide'], a: 0, why: 'train_test_split separa treino e teste para avaliar sem vazamento.' },
              { q: 'Etapa 3 — vetorizar o texto. Qual transformador converte texto em números?', code: 'from sklearn.feature_extraction.text import ___\nvec = ___()\nXv = vec.fit_transform(X_tr)', opts: ['CountVectorizer', 'Scaler', 'Encoder2000'], a: 0, why: 'CountVectorizer conta palavras; TfidfVectorizer pondera pela raridade.' },
              { q: 'Etapa 4 — treinar e medir. Qual linha avalia a acurácia?', code: 'clf = MultinomialNB().fit(Xv, y_tr)\nacc = clf.___(vec.transform(X_te), y_te)', opts: ['score', 'grade', 'check'], a: 0, why: 'model.score(X, y) retorna a acurácia no conjunto de teste.' },
              { q: 'Etapa 5 — usar o modelo. O que falta na predição?', code: 'nova = vec.transform(["Parabéns, aprovado!"])\nprint(clf.predict(nova))', opts: ['Nada — o código está correto', 'Treinar de novo', 'Apagar o modelo'], a: 0, why: 'Transforme o texto novo com o MESMO vetorizador e prediga. Projeto completo!' }
            ] },
          { t: 'mc', q: 'Para melhorar seu classificador, o próximo passo mais eficaz costuma ser…', opts: ['Mais dados de qualidade e testar outros modelos', 'Aumentar a fonte do código', 'Remover o conjunto de teste'], a: 0, why: 'Dados e experimentação batem truques: mais exemplos reais + comparação de modelos.' },
          { t: 'tf', q: 'Você pode publicar seu projeto na Hugging Face com a interface Gradio em poucos minutos.', a: true, why: 'Gradio/HF Spaces é a porta de entrada para portfólios de IA.' }
        ] }
      ] }
  ],
  placement: [
    { t: 'mc', q: 'Aprendizado supervisionado usa…', opts: ['Dados rotulados', 'Dados sem rótulos', 'Sem dados'], a: 0 },
    { t: 'mc', q: 'Prever o preço de uma casa é…', opts: ['Classificação', 'Regressão', 'Clustering'], a: 1 },
    { t: 'tf', q: 'Overfitting = decorar treino e errar em dados novos.', a: true },
    { t: 'mc', q: 'LLMs geram texto…', opts: ['Prevendo o próximo token', 'Copiando bancos', 'Sorteando palavras soltas'], a: 0 },
    { t: 'mc', q: 'Few-shot prompting inclui…', opts: ['Exemplos no prompt', 'Menos contexto', 'Imagens apenas'], a: 0 },
    { t: 'fill', q: 'Complete: from sklearn.tree import Decision___Classifier', code: 'from sklearn.tree import Decision___Classifier', answers: ['Tree'] },
    { t: 'order', q: 'Ordene o fluxo de ML:', items: ['Coletar dados', 'Preparar', 'Treinar', 'Avaliar', 'Implantar'] },
    { t: 'mc', q: 'Um agente de IA usa…', opts: ['Ferramentas e planejamento', 'Apenas texto', 'Apenas imagens'], a: 0 }
  ],
  ctf: [
    { id: 'ca1', name: 'Prompt escondido', pts: 100, desc: 'Que instrução oculta num prompt é o "prompt injection"? Envie: flag{injection}', a: 'flag{injection}', hint: 'O nome da técnica diz tudo.' },
    { id: 'ca2', name: 'Token math', pts: 150, desc: '"inteligência artificial" tem cerca de 5 tokens; "IA" tem 2. Quantos tokens no total aproximado? flag{7}', a: 'flag{7}', hint: 'Some 5 + 2.' },
    { id: 'ca3', name: 'Ativação', pts: 200, desc: 'Qual função de ativação retorna max(0, x)? flag{relu}', a: 'flag{relu}', hint: 'Três letras, muito usada.' },
    { id: 'ca4', name: 'RAG na prática', pts: 250, desc: 'Retrieval-Augmented Generation reduz qual problema? flag{alucinacao}', a: 'flag{alucinacao}', hint: 'Respostas inventadas têm um nome.' },
    { id: 'ca5', name: 'Projeto mestre', pts: 500, desc: 'Complete a lição "Mini-Projeto: Classificador Guiado". flag{mlmaster}', a: 'flag{mlmaster}', hint: 'Conclua o mini-projeto.' }
  ]
};
