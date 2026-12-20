# ADR 000 — Arquitetura base e plano de marcos

- **Status:** aceito
- **Data:** 2026-12-20
- **Contexto:** criação do AVG1 do zero, dentro do repositório `Gold-list` (subdiretório `avg1/`, preservando o app existente na raiz).

## Visão geral

AVG1 é um jogo de mundo aberto 3D de ação e crime, jogável no navegador, com estética própria do gênero (cidade litorânea fictícia, direção arcade-realista, combate em terceira pessoa, sistema de procurado, missões roteirizadas). Nada de assets, marcas ou mapas de terceiros: tudo procedural ou original.

A cena principal roda em **Three.js puro**, com renderer próprio encapsulado em `src/engine/renderer` para controle de draw calls. A camada de UI/HUD usa **React**; React Three Fiber fica reservado a UI 3D, nunca à cena principal.

## Decisões de arquitetura

### stack obrigatório

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Linguagem | TypeScript estrito | Segurança de tipo em código de jogo de grande escala; `noImplicitAny` proibido |
| Build/dev | Vite | DX rápido, build de produção estático (sem backend) |
| Render | Three.js + `src/engine/renderer` | Controle direto de draw calls, LOD e streaming |
| Física | Rapier (WASM) | Corpos rígidos e veículos com bom desempenho |
| Estado de jogo | Zustand | Store global leve (economia, procurado, celular) |
| Máquinas de estado | XState | Personagem, veículo, missão e procurado com transições testáveis |
| UI/HUD | React | Menus, celular, opções e HUD declarativos |
| Áudio | Web Audio API | Grafo de mixagem com buses (música, SFX, diálogo, ambiente, UI) |
| Testes | Vitest + Playwright | Unidade headless + build real headless com bridge de debug |
| Save | IndexedDB local | Versionamento e migração, sem backend |

### Renderizador próprio

`src/engine/renderer` encapsula o `WebGLRenderer` da Three.js e expõe apenas operações do jogo (render, resize, stats, dispose). Nenhum outro módulo toca o renderer diretamente; isso permite trocar backend de render no futuro e medir draw calls/triângulos de forma centralizada.

### Loop de tempo fixo

Simulação em passo fixo (60 Hz) com accumulator pattern e clamp de passos por frame (proteção contra spiral of death). Render é interpolado pelo alpha restante. Mesma sequência de timestamps produz exatamente a mesma simulação — requisito de determinismo.

### Determinismo

Toda geração procedural (cidade, tráfego, spawn) usa PRNG com seed fixa definida em config (`src/data/config.ts` no futuro). PRNG base: `mulberry32` em `src/world/rng.ts`. Rodar duas vezes com a mesma seed gera o mesmo mundo.

### Streaming de mundo

Células de 128 m com 3 níveis de LOD e impostores de distância. Colisão carregada apenas no anel próximo ao jogador. Densidade de pedestres/tráfego por zona e horário, com pool reciclado e orçamento fixo de agentes ativos.

### Testes

- **Vitest (headless, node):** física, IA, economia, missões, save/load, loop, RNG, generators puros.
- **Playwright:** build de produção rodando headless no Chromium, asserções de estado via bridge de debug `window.__AVG1__` (expõe milestone, FPS, draw calls, contadores de simulation e estado do jogo).
- Todo sistema só é considerado pronto com teste automatizado do comportamento central.

### Performance (orçamento)

- 60 FPS em 1080p em GPU integrada moderna.
- ≤ 8 ms de CPU por frame.
- Streaming sem hitch acima de 100 ms.
- Relatórios por marco em `docs/perf/Mn.md`.

### Persistência

Save local em IndexedDB com versionamento (`schemaVersion`) e migração incremental. Estado persistido: posição, economia, procurado, missões, veículos guardados.

## Estrutura de diretórios (relativa a `avg1/`)

```
src/
  engine/    renderer, loop, culling, LOD, streaming, cena, tempo, debug overlay
  physics/   veículos, corpos, ragdoll, colisão (Rapier)
  world/     gerador de cidade, zonas, interiores, props, tráfego, pedestres, rng
  actors/    jogador, NPCs, IA de combate, IA de direção
  systems/   procurado, economia, inventário, clima, dia/noite, celular, rádio
  missions/  runtime de missão, grafo, objetivos, cutscenes
  ui/        HUD, minimapa, menus, pause, opções (React)
  audio/     grafo de mixagem Web Audio
  data/      defs de conteúdo em JSON tipado + config (seeds)
  persistence/ save local IndexedDB com migração
  debug/     bridge de debug para testes
tools/       gerador de cidade offline, validador de conteúdo, profiler
docs/adr/    decisões arquiteturais
docs/perf/   relatórios de performance por marco
playwright/  testes end-to-end headless
MARCO.md     acompanhamento dos marcos M0–M9
```

## Plano de marcos

| Marco | Conteúdo | Estado |
|---|---|---|
| M0 | Bootstrap: projeto, CI, lint, renderer, loop de tempo fixo, debug overlay (FPS/draw calls), cena de teste | ✅ atual |
| M1 | Locomoção e câmera: colisão, cápsula, blend procedural, câmera orbital com colisão | pendente |
| M2 | Mundo estático: gerador de cidade, streaming, LOD, colisão, spawn determinístico | pendente |
| M3 | Veículos: física, dano, entrada/saída, câmera veicular, motos e barco | pendente |
| M4 | Combate: armas, mira, cobertura, ragdoll, dano | pendente |
| M5 | IA: pedestres e tráfego com rotinas, reação e direção | pendente |
| M6 | Procurado e polícia: escala 1–5, busca, reforços, fuga | pendente |
| M7 | Missões e cutscenes: runtime completo, 3 missões jogáveis | pendente |
| M8 | Economia, celular, rádio, propriedades, save/load | pendente |
| M9 | Conteúdo: 9 missões restantes, interiores, secundárias, clima, polimento, otimização de performance | pendente |

## Consequências

- O app existente na raiz do repositório (Gold-list) não é alterado; o jogo vive em `avg1/` com seu próprio `package.json`, build e CI dedicado (`.github/workflows/avg1.yml`).
- Decisões arquiteturais relevantes futuras serão registradas como ADRs numerados em `docs/adr/`.
