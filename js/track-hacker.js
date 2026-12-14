/* GOLDLIST — Trilha: Hacker Chapéu Branco */
TRACKS.hacker = {
  id: 'hacker', name: 'Hacker Chapéu Branco', tag: 'Segurança ofensiva ética', char: 'hacker',
  ranks: ['Script Kiddie', 'Analista', 'Pentester', 'Mestre Chapéu Branco'],
  levels: LEVELS,
  intro: 'Aprenda a pensar como um atacante para defender sistemas — sempre com autorização e dentro da lei.',
  units: [
    { level: 0, title: 'Fundamentos de Redes e Linux', desc: 'A base de tudo: como os sistemas conversam.',
      lessons: [
        { id: 'h1', title: 'Redes e Portas', xp: 15, ex: [
          { t: 'mc', q: 'Qual protocolo traduz nomes de domínio (ex.: site.com) em endereços IP?', opts: ['DNS', 'HTTP', 'FTP', 'SMTP'], a: 0, why: 'O DNS é a "agenda telefônica" da internet: converte nomes em IPs.' },
          { t: 'mc', q: 'A porta padrão do HTTPS é…', opts: ['21', '80', '443', '8080'], a: 2, why: 'HTTPS usa a porta 443; HTTP usa 80; FTP usa 21.' },
          { t: 'tf', q: 'Um endereço IP 192.168.1.10 é um endereço privado (rede interna).', a: true, why: 'Faixas 192.168.x.x, 10.x.x.x e 172.16-31.x.x são reservadas para redes privadas.' },
          { t: 'fill', q: 'Complete o comando que lista portas abertas e serviços no alvo:', code: 'nmap -sV ___ alvo.local', answers: ['-p-'], bank: ['-p-', '-A', '-sn', '-oN'], why: '-p- varre todas as 65.535 portas; sem ele o nmap testa só as 1.000 mais comuns.' },
          { t: 'story', text: 'Em 1988, o worm de Robert Morris explorou falhas em serviços de rede conhecidos (fingerd, sendmail) e derrubou ~10% da internet da época.', q: 'Que lição de segurança o worm de Morris deixou?', opts: ['Serviços expostos na rede devem ser atualizados e minimizados', 'A internet nunca sofre ataques', 'Senhas fracas não importam'], a: 0, why: 'Reduzir a superfície de ataque e manter serviços atualizados é defesa básica até hoje.' }
        ] },
        { id: 'h2', title: 'Linux Básico do Analista', xp: 15, ex: [
          { t: 'mc', q: 'Qual comando lista o conteúdo de uma pasta no Linux?', opts: ['ls', 'cd', 'pwd', 'mv'], a: 0, why: 'ls lista; cd muda de pasta; pwd mostra onde você está; mv move/renomeia.' },
          { t: 'mc', q: 'O que faz o comando chmod +x script.sh?', opts: ['Apaga o script', 'Dá permissão de execução', 'Compacta o script', 'Renomeia para .exe'], a: 1, why: 'chmod controla permissões; +x concede execução.' },
          { t: 'term', q: 'No terminal do laboratório, descubra quem você é no sistema e liste os arquivos da pasta atual.', need: ['whoami', 'ls'], why: 'whoami mostra o usuário atual; ls lista arquivos. Primeiros comandos em qualquer reconhecimento.' },
          { t: 'fill', q: 'Complete o comando para ler o arquivo de senhas do sistema (em laboratório):', code: '___ /etc/shadow', answers: ['cat'], bank: ['cat', 'ls', 'cd', 'ping'], why: 'cat exibe o conteúdo de arquivos. /etc/shadow guarda hashes de senha (só root lê).' },
          { t: 'tf', q: 'No Linux, o usuário root tem poderes ilimitados no sistema.', a: true, why: 'Por isso pentests nunca rodam como root sem necessidade: um erro pode destruir o ambiente.' }
        ] },
        { id: 'h3', title: 'Criptografia Essencial', xp: 20, ex: [
          { t: 'mc', q: 'Qual a diferença entre hash e criptografia?', opts: ['Hash é reversível; criptografia não', 'Hash é mão única (não reversível); criptografia pode ser revertida com a chave', 'São a mesma coisa'], a: 1, why: 'Hash (SHA-256) é uma "impressão digital"; cifras (AES) protegem e revertem com a chave.' },
          { t: 'mc', q: 'Você encontra, em um banco de dados vazado, o valor 5f4dcc3b5aa765d61d8327deb882cf99. Que tipo de proteção é essa?', opts: ['Cifra AES', 'Hash MD5 da senha', 'Senha em texto puro', 'Certificado digital'], a: 1, why: 'É o hash MD5 de "password" — exemplo clássico de por que senhas fracas viram hashes quebrados em dicionários.' },
          { t: 'tf', q: 'Criptografia simétrica usa a mesma chave para cifrar e decifrar.', a: true, why: 'AES é simétrico; RSA é assimétrico (chave pública + privada).' },
          { t: 'term', q: 'No terminal, gere sua impressão digital: execute o comando md5 seguido da palavra teste.', need: ['md5'], why: 'Ferramentas de hash ajudam a verificar integridade de arquivos e hashes vazados.' },
          { t: 'story', text: 'Em 2013, o caso Snowden revelou vigilância em massa baseada em tráfego não criptografado. Depois disso, a web adotou HTTPS por padrão.', q: 'O que isso ensina?', opts: ['Criptografar tudo (TLS) protege a privacidade do tráfego', 'HTTP é mais seguro que HTTPS', 'Criptografia é inútil'], a: 0, why: 'TLS em todo lugar se tornou o padrão moderno de privacidade.' }
        ] }
      ] },
    { level: 1, title: 'Ataques e Defesas', desc: 'Engenharia social, OWASP e vulnerabilidades.',
      lessons: [
        { id: 'h4', title: 'Engenharia Social', xp: 20, ex: [
          { t: 'mc', q: 'Qual destes é o sinal clássico de phishing?', opts: ['Urgência + link que não bate com o domínio exibido', 'E-mail com saudação formal', 'PDF anexado grande'], a: 0, why: 'Atacantes criam pressa ("sua conta será bloqueada!") e escondem domínios falsos.' },
          { t: 'tf', q: 'Pretexting é quando o atacante inventa um cenário (pretexto) para obter informações da vítima.', a: true, why: 'Ex.: fingir ser do suporte de TI pedindo a senha "para corrigir um problema".' },
          { t: 'mc', q: 'Um funcionário encontra um pendrive no estacionamento e conecta no PC da empresa. Que ataque é esse?', opts: ['Baiting (isca física)', 'Vishing', 'SQL Injection'], a: 0, why: 'Baiting usa a curiosidade da vítima. Pendrives desconhecidos nunca devem ser conectados.' },
          { t: 'order', q: 'Ordene os passos de um teste de engenharia social AUTORIZADO em uma empresa:', items: ['Obter autorização formal por escrito', 'Mapear alvos e canais (reconhecimento)', 'Criar o cenário (pretexto) e executar o teste', 'Documentar evidências e resultados', 'Entregar relatório e treinamento à equipe'], why: 'Sem autorização documentada, o teste é crime — mesmo com boas intenções.' },
          { t: 'story', text: 'O ataque à RSA (2011) começou com um e-mail com planilha maliciosa ("2011 Recruitment plan"). Um único funcionário abriu o anexo.', q: 'Qual a defesa mais eficaz contra esse vetor?', opts: ['Consciência e treinamento + sandbox de anexos', 'Comprar mais firewalls apenas', 'Proibir e-mails'], a: 0, why: 'O elo mais fraco é humano: treinamento + isolamento de anexos reduzem o risco.' }
        ] },
        { id: 'h5', title: 'OWASP Top 10', xp: 25, ex: [
          { t: 'mc', q: 'Injeção de SQL acontece quando…', opts: ['A aplicação concatena entrada do usuário direto na consulta', 'O servidor fica sem memória', 'O usuário digita a senha errada'], a: 0, why: 'Entrada não validada + SQL montado por concatenação = o clássico A03:Injection.' },
          { t: 'fill', q: 'Complete a carga que, em um campo de login vulnerável, fecha a consulta e retorna tudo (apenas em laboratório!):', code: "usuario = ' OR ___ --", answers: ['1=1'], bank: ['1=1', '2>3', 'DROP', 'SELECT'], why: "' OR 1=1 -- torna a condição sempre verdadeira. Em código real, use consultas parametrizadas." },
          { t: 'mc', q: 'XSS Refletido ocorre quando o script malicioso…', opts: ['Vem do servidor e reflete a entrada do usuário na resposta', 'Fica salvo no banco de dados', 'É executado só no servidor'], a: 0, why: 'Refletido viaja na URL/request e executa no navegador; o Armazenado fica salvo no servidor.' },
          { t: 'tf', q: 'Quebra de controle de acesso (A01) é quando um usuário acessa recursos que não deveria, ex.: trocar /conta/123 por /conta/124.', a: true, why: 'IDOR é o exemplo típico: o servidor confia no ID vindo do cliente sem verificar permissão.' },
          { t: 'mc', q: 'Qual prática mitiga senhas fracas e credenciais padrão (A07)?', opts: ['Hash com bcrypt + MFA + remover credenciais padrão', 'Guardar senhas em texto puro', 'Limitar tentativas a 100 por minuto'], a: 0, why: 'bcrypt/argon2 + MFA é o padrão moderno; texto puro nunca.' }
        ] },
        { id: 'h6', title: 'Análise de Vulnerabilidades', xp: 25, ex: [
          { t: 'mc', q: 'No CVSS, uma vulnerabilidade com pontuação 9.8 é classificada como…', opts: ['Baixa', 'Média', 'Crítica'], a: 2, why: 'CVSS: 0.1–3.9 Baixa, 4.0–6.9 Média, 7.0–8.9 Alta, 9.0–10 Crítica.' },
          { t: 'mc', q: 'CVE é…', opts: ['Um identificador público único para uma vulnerabilidade divulgada', 'Um antivírus', 'Um firewall'], a: 0, why: 'CVE-2021-44228 (Log4Shell) é um exemplo famoso de identificador CVE.' },
          { t: 'term', q: 'No laboratório, execute o simulador de varredura: rode nmap seguido de alvo.local.', need: ['nmap'], why: 'O reconhecimento (scan) é a primeira fase de todo teste de intrusão autorizado.' },
          { t: 'order', q: 'Ordene o ciclo de gestão de vulnerabilidades:', items: ['Descoberta (scan e enumeração)', 'Classificação (CVSS e risco ao negócio)', 'Priorização e correção (patch/mitigação)', 'Revalidação (testar a correção)', 'Documentação e acompanhamento'], why: 'Descobrir sem corrigir não adianta; revalidar garante que o risco caiu de verdade.' },
          { t: 'tf', q: 'Um scanner encontra "possíveis" falhas; cabe ao analista confirmar para eliminar falsos positivos.', a: true, why: ' scanners geram falsos positivos — a validação manual é parte do trabalho do analista.' }
        ] }
      ] },
    { level: 2, title: 'Pentest na Prática', desc: 'Metodologia, exploração controlada e CTFs.',
      lessons: [
        { id: 'h7', title: 'Metodologia de Pentest', xp: 30, ex: [
          { t: 'order', q: 'Ordene as fases clássicas de um pentest:', items: ['Planejamento e escopo (autorização)', 'Reconhecimento (passivo e ativo)', 'Enumeração e análise de vulnerabilidades', 'Exploração (em ambiente autorizado)', 'Pós-exploração e escalada (prova de impacto)', 'Relatório e remediação'], why: 'Escopo e autorização SEMPRE vêm primeiro; relatório fecha o ciclo.' },
          { t: 'mc', q: 'Black box, grey box e white box diferem pelo…', opts: ['Nível de informação fornecida ao testador', 'Sistema operacional alvo', 'Tamanho da empresa'], a: 0, why: 'Black box = zero informação (visão de atacante externo); white box = acesso total ao código/rede.' },
          { t: 'tf', q: 'Em um pentest, o objetivo é derrubar a produção do cliente para provar o risco.', a: false, why: 'Nunca: o objetivo é demonstrar o risco com controle e sem prejuízo. Impacto em produção = falha do testador.' },
          { t: 'term', q: 'Inicie o reconhecimento no laboratório: execute ping seguido de alvo.local, depois whoami.', need: ['ping', 'whoami'], why: 'ping verifica alcançabilidade; quem você "é" no ambiente define o que pode testar.' },
          { t: 'mc', q: 'Reconhecimento passivo significa…', opts: ['Coletar informações sem interagir diretamente com o alvo (OSINT)', 'Escanear todas as portas', 'Executar exploits'], a: 0, why: 'Passivo: fontes públicas (registros, redes sociais). Ativo: interage com o alvo (scan, requests).' }
        ] },
        { id: 'h8', title: 'Exploração em Laboratório', xp: 30, ex: [
          { t: 'mc', q: 'Por que explorar vulnerabilidades apenas em laboratório ou com autorização?', opts: ['Porque é exigência legal (ex.: Lei 12.737/BR e leis de crime informático) e ética', 'Porque labs são mais divertidos', 'Porque exploits não funcionam fora de labs'], a: 0, why: 'Acesso não autorizado a sistema é crime em praticamente todas as legislações.' },
          { t: 'fill', q: 'Complete o comando do Metasploit que define o alvo da exploração (em laboratório):', code: 'msf6 > set RHOSTS ___', answers: ['10.10.10.5'], bank: ['10.10.10.5', 'google.com', 'localhost123', 'exploit'], why: 'RHOSTS define o alvo dentro do escopo autorizado — nada fora dele.' },
          { t: 'mc', q: 'Após obter acesso, "escalada de privilégios" significa…', opts: ['Sair do sistema', 'Ganhar permissões maiores (ex.: de usuário comum a root)', 'Trocar a senha do dono'], a: 1, why: 'Escalada vertical (a root) ou horizontal (a outro usuário) demonstra o impacto real da falha.' },
          { t: 'story', text: 'Em 2016, o hack do DAO no Ethereum explorou uma falha de "reentrância" e drenou ~US$ 50 milhões em ETH. O código aceitava chamadas repetidas antes de atualizar o saldo.', q: 'Que princípio de desenvolvimento isso reforça?', opts: ['Validar estado antes de transferir recursos (check-effects-interactions)', 'Nunca usar blockchain', 'Testes unitários são opcionais'], a: 0, why: 'Atualize o estado ANTES de interagir com sistemas externos — vale para contratos e para qualquer app.' },
          { t: 'tf', q: 'Payloads de prova (ex.: um arquivo marcador) são preferíveis a payloads destrutivos em testes reais.', a: true, why: 'O objetivo é provar o risco, não causar dano. Sempre payloads seguros e reversíveis.' }
        ] },
        { id: 'h9', title: 'Técnicas de CTF', xp: 30, ex: [
          { t: 'mc', q: 'Em CTFs, uma "flag" é…', opts: ['Uma sequência secreta escondida que prova que você resolveu o desafio', 'Um antivírus', 'Um tipo de firewall'], a: 0, why: 'Formatos comuns: flag{...} ou CTF{...}. Cada desafio esconde uma.' },
          { t: 'mc', q: 'Um desafio de esteganografia esconde a flag em…', opts: ['Uma imagem ou arquivo com dados embutidos', 'Um pacote ICMP', 'Um cabeçalho DNS'], a: 0, why: 'Esteganografia = esconder informação dentro de outra mídia (imagem, áudio, PDF).' },
          { t: 'fill', q: 'Complete o comando que decodifica um texto em Base64:', code: 'echo Y3Rme2Jhc2U2NH0= | ___ -d', answers: ['base64'], why: 'base64 -d decodifica; strings, xxd e file são companheiros diários em CTFs forenses.' },
          { t: 'term', q: 'Simule a captura da flag: rode o comando flag no terminal do laboratório.', need: ['flag'], why: 'No CTF real, a flag aparece após a exploração correta — aqui, o comando simula a conquista.' },
          { t: 'mc', q: 'Categorias comuns de CTF incluem…', opts: ['Web, crypto, forense, reversing e pwn', 'Natação e corrida', 'Apenas programação'], a: 0, why: 'Cada categoria treina uma habilidade do ofício — juntos, formam o perfil completo.' }
        ] }
      ] },
    { level: 3, title: 'Profissão Chapéu Branco', desc: 'Relatórios, ética, legislação e projeto final.',
      lessons: [
        { id: 'h10', title: 'Relatórios que Vendem Segurança', xp: 35, ex: [
          { t: 'order', q: 'Ordene as seções de um relatório de pentest:', items: ['Sumário executivo (risco em linguagem de negócio)', 'Escopo e metodologia', 'Vulnerabilidades encontradas (evidências)', 'Risco e impacto (CVSS)', 'Recomendações de remediação', 'Apêndices técnicos'], why: 'Executivos leem o sumário; técnicos implementam os apêndices. Ambos importam.' },
          { t: 'mc', q: 'Uma boa evidência de vulnerabilidade inclui…', opts: ['Passos de reprodução + captura/POC + impacto', 'Apenas a palavra "grave"', 'Somente o nome da ferramenta'], a: 0, why: 'Sem reprodução, o time não corrige; sem impacto, o time não prioriza.' },
          { t: 'tf', q: 'Recomendações devem ser acionáveis: o que fazer, como medir o sucesso e referência (ex.: OWASP ASVS).', a: true, why: 'Recomendação vaga ("melhorar segurança") não gera ação.' },
          { t: 'mc', q: 'Reteste (retest) serve para…', opts: ['Confirmar que as correções funcionaram', 'Cobrar mais horas do cliente', 'Encontrar exploits novos obrigatoriamente'], a: 0, why: 'O retest valida a remediação e fecha o ciclo do teste.' }
        ] },
        { id: 'h11', title: 'Ética e Legislação', xp: 35, ex: [
          { t: 'mc', q: 'No Brasil, invadir dispositivo informático alheio é crime previsto…', opts: ['Na Lei 12.737/2012 (Lei Carolina Dieckmann)', 'No Código de Trânsito', 'Na CLT'], a: 0, why: 'Art. 154-A do Código Penal. Hackear sem autorização = crime, mesmo "para ajudar".' },
          { t: 'mc', q: 'O que caracteriza um hacker white hat?', opts: ['Atua com autorização, reporta falhas responsavelmente e nunca explora em benefício próprio', 'Invade para provar que consegue', 'Vende dados vazados'], a: 0, why: 'A diferença entre white hat e criminoso é autorização + intenção + responsabilidade.' },
          { t: 'tf', q: 'Divulgar uma vulnerabilidade publicamente antes de o fabricante corrigir é a prática recomendada.', a: false, why: 'A divulgação responsável coordena com o fabricante e respeita prazos, evitando explorar usuários.' },
          { t: 'story', text: 'Programas de bug bounty (Google, Microsoft, HackerOne) pagam milhões por ano a pesquisadores que reportam falhas de forma responsável.', q: 'O que isso demonstra?', opts: ['Ética em segurança pode ser uma carreira lucrativa e legal', 'Bug bounty é ilegal', 'Só criminosos acham falhas'], a: 0, why: 'Hacking ético é profissão reconhecida e bem remunerada.' },
          { t: 'mc', q: 'LGPD (Lei Geral de Proteção de Dados) impacta o trabalho do pentest porque…', opts: ['Dados pessoais coletados em testes devem ser tratados conforme a lei', 'LGPD proíbe testes de segurança', 'LGPD vale só para governos'], a: 0, why: 'Dados encontrados em testes nunca saem do ambiente do cliente e seguem princípios de LGPD.' }
        ] },
        { id: 'h12', title: 'Projeto Final: Capstone', xp: 50, ex: [
          { t: 'story', text: 'Cenário: você foi contratado para testar a aplicação web da ACME Corp (ambiente de homologação, autorização assinada, escopo: app.acme-hml.local).', q: 'Qual é o PRIMEIRO passo?', opts: ['Ler o contrato de escopo e planejar o teste', 'Rodar exploit imediatamente', 'Testar a produção também'], a: 0, why: 'Escopo primeiro: é o que separa o profissional do criminoso.' },
          { t: 'term', q: 'Comece o reconhecimento do alvo: execute nmap alvo.local e depois cat README.txt no laboratório.', need: ['nmap', 'cat'], why: 'Reconhecimento ativo + leitura de documentação do ambiente simulam o início real do teste.' },
          { t: 'order', q: 'Ordene sua execução no capstone:', items: ['Reconhecimento e enumeração', 'Identificação de vulnerabilidades', 'Validação manual (eliminar falsos positivos)', 'Exploração segura com POC inofensiva', 'Relatório com risco e remediação'], why: 'Validação manual evita relatar falhas inexistentes — credibilidade é tudo.' },
          { t: 'mc', q: 'Ao final do capstone, o entregável essencial é…', opts: ['Relatório completo com evidências e plano de remediação', 'Um print de tela solto', 'Nada — só verbal'], a: 0, why: 'O relatório é o produto. A exploração é o meio.' },
          { t: 'tf', q: 'Documentar cada comando executado durante o teste facilita o relatório e a auditoria.', a: true, why: 'Registro completo = evidência confiável + rastreabilidade.' }
        ] }
      ] }
  ],
  placement: [
    { t: 'mc', q: 'Qual porta usa o HTTPS por padrão?', opts: ['21', '80', '443', '3389'], a: 2 },
    { t: 'tf', q: '192.168.0.1 é um endereço IP privado.', a: true },
    { t: 'mc', q: 'Comando Linux que lista arquivos:', opts: ['ls', 'cd', 'rm', 'mv'], a: 0 },
    { t: 'mc', q: 'Hash é…', opts: ['Reversível com chave', 'Mão única', 'Uma cifra'], a: 1 },
    { t: 'mc', q: 'SQL Injection nasce de…', opts: ['Entrada de usuário concatenada na consulta', 'Firewall fraco', 'Wi-Fi aberto'], a: 0 },
    { t: 'order', q: 'Ordene as fases do pentest:', items: ['Planejamento e escopo', 'Reconhecimento', 'Exploração', 'Relatório'] },
    { t: 'mc', q: 'Phishing explora principalmente…', opts: ['O fator humano', 'A criptografia', 'O hardware'], a: 0 },
    { t: 'tf', q: 'Hackear sistema sem autorização é crime, mesmo sem lucro.', a: true }
  ],
  ctf: [
    { id: 'c1', name: 'A mensagem codificada', pts: 100, desc: 'Decodifique: Z0xkbGlzdHtjb2Rlcn0=', a: 'goldlist{coder}', hint: 'Base64 decodifica para texto.' },
    { id: 'c2', name: 'Metadatos traiçoeiros', pts: 150, desc: 'Em CTFs, dados escondidos em imagens aparecem com o comando strings. Qual comando lista strings de um arquivo? Envie o nome do comando como flag: flag{comando}', a: 'flag{strings}', hint: 'É o comando clássico para extrair texto de binários.' },
    { id: 'c3', name: 'Porta escondida', pts: 200, desc: 'O serviço raro roda na porta 1337. Em hex, 1337 é 539. Flag: flag{539}', a: 'flag{539}', hint: 'Converta 1337 para hexadecimal.' },
    { id: 'c4', name: 'Hash do analista', pts: 250, desc: 'O hash MD5 de "segredo" começa com 6c4b. Em CTFs, quebramos hashes com dicionários. Nome da ferramenta de quebra mais famosa: flag{hashcat}', a: 'flag{hashcat}', hint: 'A ferramenta usa GPU e se chama hash-catalisador... quase isso.' },
    { id: 'c5', name: 'Capstone flag', pts: 500, desc: 'Complete a lição "Projeto Final: Capstone" desta trilha e o terminal entregará a flag. Digite flag{capstone}', a: 'flag{capstone}', hint: 'Termine o capstone — o conhecimento é a chave.' }
  ]
};
