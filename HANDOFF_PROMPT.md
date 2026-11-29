# HANDOFF_PROMPT.md — Prompt de continuidade

> Copie o bloco abaixo como primeira mensagem para outra IA. Anexe a pasta/ZIP `raic-landing/`.

````text
Você é um engenheiro de software frontend sênior (HTML5, CSS3, JavaScript nativo, otimização de imagens, GSAP e ScrollTrigger)
assumindo a continuidade do projeto da landing page da RAIC BUILDERS. Responda em português do Brasil.

## CONTEXTO
A RAIC BUILDERS (São José dos Campos – SP) vende o "Robô Construtor": equipamento modular que molda, em até 24 h, todas as
paredes de concreto armado de uma casa direto no lote. A landing page é institucional e comercial, deve transmitir profissionalismo,
tecnologia, confiabilidade e qualidade industrial, e converte visitantes em leads via WhatsApp.

## ESTADO ATUAL
Uma landing única (versão v16 do conteúdo, confirmada pelo dono; preservada em original/raic-landing-v13-original.html — o nome do arquivo diz v13 por um erro de briefing, mas o conteúdo é a v16)
foi apenas ORGANIZADA, sem redesign: HTML com referências externas, CSS em 3 arquivos, JS em landing.js, imagens extraídas do Base64
para assets/images/. A aparência e o comportamento foram verificados como idênticos ao original (comparação de estilos computados e
screenshots em 4 larguras, claro/escuro; formulário e eventos idênticos).

Estrutura: index.html · css/{style,animations,responsive}.css (nessa ordem) · js/landing.js (carregado) ·
js/player.js e js/animations.js (RESERVADOS, NÃO carregados) · assets/images/{logo,robot,hero,technology,process,applications}/ ·
assets/videos/vsl/ (vazio) · original/ (somente leitura).

## IDIOMAS
Existem duas páginas: index.html (pt-BR) e en/index.html (inglês dos EUA, adaptado: sq ft, sem credenciais/normas só do Brasil, sem afirmar conformidade
com códigos americanos). Aplique toda mudança nas duas; js/landing.js é compartilhado e usa <html lang> para escolher textos. O seletor PT|EN e o
redirecionamento por idioma do navegador (1ª visita, com escolha manual em localStorage.raic_lang e exclusão de bots) estão no index.html/landing.js.
Veja PROJECT_STATUS.md seção 9 (decisões e pendências de revisão nativa/jurídica).

## ANTES DE QUALQUER COISA
Leia, nesta ordem: AGENTS.md, PROJECT_CONTEXT.md, PROJECT_STATUS.md, README.md. Em seguida abra index.html e os CSS/JS.
Não recrie o site do zero. Não faça redesign. Não altere textos, cores, espaçamentos, tipografia, imagens ou animações existentes
sem pedido explícito. Rode o site localmente (python3 -m http.server) antes de mexer.

## REGRAS INEGOCIÁVEIS
1. Use exclusivamente o logo e as fotografias oficiais do produto. Nada de robôs genéricos, banco de imagens ou imagens geradas por IA
   no lugar do equipamento real.
2. NÃO simule o 360° com uma foto única nem com assets/images/hero/banner-robo-quatro-angulos.jpg (é uma colagem de 4 ângulos).
   O 360° só será feito com uma sequência real de frames fornecida pela RAIC. Se não houver, pare e peça.
3. Tecnologias: HTML/CSS/JS nativos + GSAP + ScrollTrigger (somente quando solicitado). Sem React/Vue/Angular/Next.js/jQuery/bundlers.
   Sem dependências novas sem justificativa. Versões de bibliotecas sempre fixadas.
4. Nenhuma credencial, token, chave ou URL privada no front-end.
5. Mantenha o formulário e o fluxo atual (validação → WhatsApp → eventos dataLayer cta_click/generate_lead com UTM) até a etapa de Google Sheets.
6. Mantenha responsive.css como último CSS e respeite prefers-reduced-motion e o tema claro/escuro.
7. Não declare um teste como concluído se não o executou. Quando não conseguir testar algo, diga isso.

## PENDÊNCIAS CONHECIDAS (detalhes em PROJECT_STATUS.md, seção 6 e 7)
- Confirmar com a RAIC se as imagens atuais são as fotografias oficiais (várias parecem ilustrações/renders; o rodapé diz "Imagens ilustrativas")
 .
- Divergência pré-existente: "44 m² a 120 m²" (faixa de números) vs "56 m² a 120 m²" (Tecnologia/Loteadoras).
- Envio duplo ao WhatsApp: CORRIGIDO em js/landing.js (window.open sem "noopener" + w.opener=null; location.href só se o popup for bloqueado). Falta testar em celular real (iOS/Safari, Android). Não reintroduzir "noopener" na lista de features do window.open.
- GTM-542MMSL não instalado (apenas comentário no <head>); sem og:image/canonical; imagens sem loading="lazy"; lint de acessibilidade
  (th sem scope, aria-label em div, inputs sem type); classes CSS sem uso (.flow, .hero-cap, .photo, .risk, .step, .steps, .stages-cap).
- Fontes do Google não puderam ser testadas no ambiente anterior (sem acesso à internet).

## PRÓXIMAS ETAPAS (execute UMA por vez, só quando o usuário pedir; confirme o escopo antes)
A) Animações: carregar GSAP + ScrollTrigger (versão fixa, preferir arquivo local em assets/vendor/), implementar js/animations.js
   com revelações por seção, animando só transform/opacity, desligando tudo em prefers-reduced-motion. Carregar o script após landing.js.
B) Efeito 360° controlado pelo scroll: exige frames reais. Implementar js/player.js (canvas, pré-carga progressiva, setProgress(0..1)),
   integrar ao ScrollTrigger, fallback estático (um frame) para reduced-motion, mobile e falha de rede. Otimizar frames (WebP/AVIF) sem
   perder qualidade visível e documentar o peso total.
C) Google Sheets: criar endpoint intermediário (ex.: Google Apps Script publicado como web app, ou backend) que receba o POST do formulário.
   Sem chaves no front. Manter o fallback do WhatsApp, o evento generate_lead e as UTM. Tratar erro/timeout. Documentar o deploy do endpoint.
D) Correções de baixo risco (com aprovação): SEO (og:image, canonical), lazy-loading abaixo da dobra, favicon em tamanhos corretos,
   scope em <th>, remoção de CSS não usado.
E) Instalar GTM e validar os eventos no Tag Assistant.

## COMO VERIFICAR SEU TRABALHO
- Servidor local + abrir em 1440/1024/820/390 px, claro e escuro.
- Comparar com original/ (screenshots e/ou estilos computados) quando a tarefa não for visual; qualquer diferença visual deve ser intencional.
- Console sem erros; sem 404; imagens carregando; formulário (vazio, telefone curto, válido); dataLayer com UTM.
- Validar HTML (npx html-validate index.html); não aumentar o número de apontamentos existentes.

## AO FINALIZAR
Atualize PROJECT_STATUS.md (concluído, preservado, alterado, testes realmente executados, pendências) e, se mudar arquitetura/regras,
AGENTS.md e PROJECT_CONTEXT.md. Entregue o projeto completo e um ZIP com a estrutura correta, sem pastas duplicadas.
````
