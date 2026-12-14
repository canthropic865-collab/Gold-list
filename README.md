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
- **Tela inicial do curso**: barra de status com avatar (+ para convidado criar perfil), ícone do curso (abre o painel de troca de curso), sequência (chama), energia (bateria, começa em 25) e gemas; cabeçalho "SEÇÃO n, UNIDADE 1"; trilha vertical em zigue-zague com círculos dourados — ⭐ lição, 🏋️ treino, ícone do curso (revisão), 🧰 baú e 🌟 estrela final — o nó atual brilha e é maior, os próximos ficam cinza; personagem do curso ao lado da trilha; cartões de evento e meta da semana; menu inferior com 6 abas (Início, Personagens, Missões/Baú, Ligas/Troféu, Perfil, Mais).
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
- **Testes**: `node smoke.js` roda 18 verificações de fluxo (onboarding completo, trilhas, energia, resultado, troca de curso, super, banner de perfil).

## Avisos educacionais

- 🛡️ **Hacking apenas ético**: todo conteúdo ensina segurança ofensiva para uso **exclusivo em ambientes autorizados e laboratórios**. O terminal e os CTFs são 100% simulados — nenhum sistema real é acessado.
- 📈 **Trade e investimentos**: conteúdo **educacional e simulado**, com dinheiro fictício. **Sem promessa de lucro e sem recomendação de investimento.**

## Stack

HTML + CSS + JavaScript puros (sem dependências, sem build), SVG paramétrico para o mascote, Canvas para os gráficos do simulador, WebAudio para os sons, Service Worker + manifest para PWA offline.
