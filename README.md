# GOLDLIST — Lista de Ouro 🦁

App educacional estilo Duolingo em **preto e dourado**, com o mascote **GOLD, o leão dourado**, que ensina 4 trilhas:

| Trilha | Temas |
|---|---|
| 🛡️ Hacker Chapéu Branco | Redes, Linux, criptografia, engenharia social, OWASP Top 10, pentest, CTFs, vulnerabilidades, relatórios, ética e legislação |
| 🤖 Inteligência Artificial | Lógica, Python, ML, redes neurais, LLMs, prompt engineering, IA generativa, automações, agentes, mini-projeto guiado |
| 📈 Day Trade | Candles, suporte/resistência, indicadores, gestão de risco, psicologia, estratégias, corretoras |
| 🏦 Investimentos | Juros compostos, renda fixa, ações, FIIs, ETFs, cripto, diversificação, impostos, planejamento |

## Como rodar

É 100% estático — nenhum build. Servindo por HTTP (necessário para o PWA/service worker):

```bash
# qualquer servidor estático serve; por exemplo:
python3 -m http.server 8000
# abra http://localhost:8000
```

Funciona em navegador web e pode ser **instalado como app em iOS/Android** (PWA: "Adicionar à tela de início"), com modo offline das lições teóricas via service worker.

## O que está implementado

- **Onboarding em 7 passos (estilo Duolingo)**: apresentação do leão Gold com balão de fala → escolha do curso (com "Ver todos" e CONTINUAR desativado até escolher) → "Como você soube do Goldlist?" → motivos de aprendizado (seleção múltipla com caixinhas) → "Quanto você sabe?" (define onde começa na trilha) → aviso das 8 perguntas rápidas (teste de nível) → lembrete na tela inicial com widget e "Torce por mim, Gold!". Barra de progresso no topo e seta de voltar em todos os passos.
- **Tela inicial do curso (botão por botão)**: banner "Crie um perfil pra salvar o seu progresso!" com botão COMEÇAR (e-mail, Google, Apple) que some após o cadastro; avatar com "+" (cria/edita perfil); ícone do curso (painel de troca); chama → tela **Ofensiva**; bateria → como recarregar energia (gemas ou Super); cabeçalho de unidade clicável → **guia da unidade** com resumo; divisores de subtópico ("Quebre a senha", "Leia o candle"); círculos ⭐/🏋️/ícone do curso/🏆/🧰 com o Gold pousado no nó atual; **"PULAR PRA CÁ?"** (teste rápido que libera a unidade bloqueada); botão flutuante ↑ quando a trilha rola longe; personagem dormindo (bloqueado) ou animado (liberado); cartões "7 dias" e dia da semana clicáveis; menu inferior com 6 abas — Início, **Praticar** (bolinha vermelha quando há erros a revisar), Missões, Ligas, **Amigos** e **Mais**.
- **Ofensiva (tela 2)**: número grande de dias, **escudos de ofensiva** (ganha 2 ao começar a sequência; cada escudo protege 1 dia perdido), calendário mensal navegável (dias praticados em dourado, dias salvos com escudo), **meta da semana 1/7 dias** com recompensa em gemas e **Sociedade do Leão Dourado** (7 dias seguidos abrem o cadeado: moldura, roupas do leão e gemas). Botão de compartilhar gera uma imagem da ofensiva.
- **Widget da tela inicial (tela 3)**: cartão ilustrado com 3 estados — praticou hoje ("Até a próxima!", Gold de óculos escuros), ofensiva em risco (Gold bravo) e sequência alta (Gold comemorando com brilhos); atualiza sozinho durante o dia.
- **Amigos (tela 4)**: 5 círculos de novidades com "+", **ofensiva compartilhada** com presentes diários de gemas (enviar/receber), busca por nome de usuário, importação de contatos e link de convite (WhatsApp/Instagram).
- **Menu "Mais" (tela 5)**: folha que sobe de baixo com fundo escurecido — Loja (gemas, escudos, energia, coroa e óculos do leão), Assinatura, Social e rankings, simuladores, laboratório, prática, certificados e configurações.
- **Cursos e trilhas**: o curso Hacker Chapéu Branco tem **20 seções**; sem ordem obrigatória entre cursos (troca livre pelo painel com "+ Curso" e "Novos cursos"); **cada curso tem seu próprio progresso, XP, nível e sequência**.
- **Resultado da lição**: tela de resultado com o Gold comemorando, título e frase que mudam conforme o desempenho ("Mestre de ouro puro!", "Aprendiz de grande mestre", "Leão de garra!", "Persistência de leão"), cartões **TOTAL DE XP** e **PARTIDAS** e botão **RECEBER XP** (o XP é creditado no clique, com rugido ao subir de nível).
- **Trilhas em caminho vertical**: círculos dourados (disponível), cinza (bloqueado) e dourado com coroa (concluído); níveis Iniciante → Profissional e **teste de nível inicial** em cada curso (no onboarding ou refazendo depois).
- **Tipos de exercício**: múltipla escolha, verdadeiro/falso, completar código/comandos, ordenar passos (ataque ético/estratégia), leitura de gráficos e padrões de candles, **terminal simulado**, histórias e casos reais, mini-projetos de IA com código guiado.
- **Gamificação real**: XP (global e por curso), sequência diária por curso com **congelamento e reparo**, **energia** (1 por lição, recarrega 1 a cada 10 min, infinita no Super), gemas e **loja funcional**, missões diárias/semanais, **baú diário e baús de seção**, ligas semanais (Bronze → Diamante) com ranking, conquistas e **patentes** (Script Kiddie → Analista → Pentester → Mestre Chapéu Branco; Novato → Trader → Investidor → Mestre do Mercado).
- **Mascote GOLD**: leão dourado SVG com expressões (sério, orgulhoso, bravo, comemorando), variações por curso (hacker, cientista de IA, trader, investidor) e **modo Super**.
- **GOLD Super**: leão verde com gradiente (#0B6B1E → #2ECC40), **raios verdes animados em ciclo de ~7s**, transição animada (tremor + flash) e troca do tema dourado → verde-neon em todo o app + selo SUPER no perfil.
- **Laboratórios e simuladores**: terminal simulado com comandos reais de estudo, **simulador de day trade com preços em tempo real e saldo fictício**, **simulador de carteira**, **desafios CTF com pontuação** e ranking.
- **Social**: amigos, duelos de quiz, ranking global de CTF e de trade, grupos de estudo.
- **Planos**: Gratuito (energia limitada), **Super** (energia ilimitada, sem anúncios, labs completos) e **Super com IA** (tutor que explica erros, dicas contextuais).
- **Cadastro, login e progresso salvos** no dispositivo (localStorage), convidado que vira perfil mantendo todo o progresso, exportação/importação de dados, **notificações/lembretes diários** e **certificados por trilha** (imprimíveis).
- **Sons sintetizados** (acerto, erro, moedas, rugido do leão ao subir de nível, raios do Super) e partículas douradas ao concluir lições.
- **Testes**: `node smoke.js` roda 33 verificações de fluxo (onboarding completo, trilhas v2 com divisores/troféu/widget, guia da unidade, teste "pular pra cá", ofensiva com calendário/escudos/meta/sociedade, amigos com presentes, folha Mais, energia por erro, super, banner de perfil).

## Avisos educacionais

- 🛡️ **Hacking apenas ético**: todo conteúdo ensina segurança ofensiva para uso **exclusivo em ambientes autorizados e laboratórios**. O terminal e os CTFs são 100% simulados — nenhum sistema real é acessado.
- 📈 **Trade e investimentos**: conteúdo **educacional e simulado**, com dinheiro fictício. **Sem promessa de lucro e sem recomendação de investimento.**

## Stack

HTML + CSS + JavaScript puros (sem dependências, sem build), SVG paramétrico para o mascote, Canvas para os gráficos do simulador, WebAudio para os sons, Service Worker + manifest para PWA offline.

## Neon Litoral — protótipo de jogo

Foi adicionado um jogo original separado em [`neon/`](neon/index.html), com o bairro jogável Praia Neon, Mel e Lucas, controles de toque, veículos, missões e PWA. O app GOLDLIST existente continua independente. Consulte [`neon/README.md`](neon/README.md) para jogar, controlar e entender os limites do protótipo e o plano de 500 missões.
