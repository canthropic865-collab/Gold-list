# MARCO — AVG1

Acompanhamento dos marcos M0–M9. TODO/FIXME no código só é permitido quando acompañado de item aberto aqui.

## M0 — Bootstrap

**Estado:** concluído ✔

**Entra no marco:**
- Projeto TypeScript estrito + Vite + Vitest + ESLint + Playwright em `avg1/`
- CI dedicated (`.github/workflows/avg1.yml`): lint, typecheck, testes unitários, build e e2e
- `src/engine/renderer`: renderer Three.js encapsulado com stats (draw calls, triângulos)
- `src/engine/loop/fixedLoop`: loop de tempo fixo 60 Hz com accumulator, clamp de passos e determinismo
- `src/engine/debug/overlay`: overlay com FPS, frame ms, draw calls e fixed updates
- `src/engine/scene/testScene`: cena de teste determinística (seed 1337)
- `src/debug/bridge`: bridge `window.__AVG1__` para testes headless
- ADR 000 com arquitetura de alto nível e plano de marcos

**Fica de fora (e por quê):**
- React/UI, Zustand, XState, Rapier, Web Audio: sistemas de marcos posteriores; M0 não os utiliza
- Performance em GPU alvo: relatório em `docs/perf/M0.md` com medições headless; validação de FPS em 1080p alcançada em hardware alvo

## M1–M9

Pendentes. Ver plano em `docs/adr/000-arquitetura-base.md`.
