# Neon Litoral — Praia Neon

Protótipo original de jogo de cidade costeira para navegador e PWA. A identidade visual usa rosa neon, roxo, palmeiras, praia, píer, lancha e reflexos na chuva. Mel Rodrigues da Silva e Lucas Andrade Oliveira são os dois personagens jogáveis. Nenhum asset, mapa, personagem ou missão da Rockstar foi copiado.

## O que está jogável

- Bairro **Praia Neon** com praça, avenidas, prédios, orla, píer e água.
- Mel e Lucas, com troca de personagem.
- Andar, correr, entrar e sair de carros e lancha.
- Carro e lancha com direção arcade.
- Minimapa, dinheiro, celular dentro do jogo e menu no canto superior esquerdo.
- Missões principais e secundárias com recompensa, dificuldade e desbloqueio sequencial.
- Polícia com nível de procurado e abordagem sem gore.
- Ciclo de dia/noite, chuva e reflexos neon.
- Controles de toque com joystick e botões grandes, além de teclado.
- Progresso local no `localStorage`, manifest e service worker para PWA/offline.
- Render 2D limitado a 30 FPS e modo econômico de partículas.

## As 10 missões jogáveis

1. O encontro da orla
2. Dois caminhos, uma cidade
3. Encomenda da Lua
4. Corrida do pôr do sol
5. Fuga da maré
6. Resgate no farol
7. Três sinais no porto
8. A loja da Mel
9. Protegendo o farol
10. Noite de neon

O arquivo `missions.js` também contém o **plano com 500 missões**: 100 histórias principais da dupla e 400 secundárias de entrega, corrida, fuga, resgate, investigação, negócio, proteção e exploração. Cada item do plano tem objetivo, recompensa e dificuldade. As missões de 11 a 500 ainda não são jogáveis.

## Como jogar

Depois de publicar este diretório em um servidor estático ou no GitHub Pages:

```bash
cd /caminho/do/repositorio
python3 -m http.server 8000
```

Abra `http://localhost:8000/neon/` no Chrome do Android. No celular, use o menu do Chrome e escolha **Instalar aplicativo** ou **Adicionar à tela de início**, quando a opção de instalação estiver disponível.

No GitHub Pages, o endereço previsto após publicar a branch padrão é `https://canthropic865-collab.github.io/Gold-list/neon/`; é necessário que o GitHub Pages esteja habilitado no repositório.

### Toque

- Arraste o joystick para mover ou dirigir.
- Segure **CORRER** para acelerar a pé.
- Perto de um veículo, use **CARRO**, **LANCHA** ou **ENTRAR**; em um veículo, use **SAIR**.
- Aproxime a lancha do píer para desembarcar.
- Toque em **☰** no canto superior esquerdo para abrir o menu e o celular.

### Teclado

- **WASD** ou **setas**: mover/dirigir.
- **Shift**: correr.
- **E** ou **Espaço**: entrar/sair de veículo.
- **Q**: trocar entre Mel e Lucas.
- **Esc**: menu ou fechar painel.

## Limites honestos do protótipo

Esta entrega é um recorte vertical 2D, não um APK e não o mundo aberto 3D completo pedido. Centro Neon, Porto, Favela no Morro, Zona Rural, Rodovia e Ilhas estão identificados como expansões planejadas. As NPCs têm comportamento simples de caminhar e fugir da polícia. A meta de 30 FPS foi implementada no loop, mas o desempenho precisa ser medido em um Moto e22 físico; não é uma garantia de 30 FPS em qualquer aparelho.

## Verificação

```bash
node --check neon/missions.js
node --check neon/game.js
node --check neon/sw.js
node neon/smoke.js
```

O smoke test verifica o plano de 500 missões, a inicialização do jogo e a conclusão das 10 missões jogáveis com um DOM/Canvas simulado.
