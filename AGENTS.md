# AGENTS.md — Instruções permanentes para qualquer IA neste projeto

Projeto: landing page institucional e comercial da **RAIC BUILDERS** (Robô Construtor, construção civil).
Leia também: `PROJECT_CONTEXT.md` (contexto), `PROJECT_STATUS.md` (estado atual) e `HANDOFF_PROMPT.md`.

## 1. Regra de ouro
**Preservar.** Não recriar o site, não fazer redesign e não alterar textos, cores, espaçamentos, tipografia,
imagens ou animações sem pedido explícito do dono do projeto. Mudanças são cirúrgicas e justificadas.

## 1b. Duas versões de idioma
`index.html` (pt-BR) e `en/index.html` (inglês dos EUA, **adaptado**, não só traduzido). Mudanças de texto, estrutura, `id`s, `data-*` ou valores do formulário
devem ser aplicadas **nas duas**. Na versão EN: unidades em sq ft (com o equivalente métrico), nada de credenciais/normas/financiamentos exclusivos do Brasil
(Caixa, PBQP-H, INPI, FINEP, SENAI, ABNT, SINDUSCON, LGPD), **nunca afirmar conformidade com códigos dos EUA** (IBC/IRC/ACI) sem comprovação, e rotular dados
de referência como do Brasil. Caminhos em `en/` começam com `../`. Alterações de idioma passam por revisão de falante nativo e de jurídico antes de publicar.

## 2. Tecnologias autorizadas
- HTML5, CSS3 e JavaScript nativos.
- GSAP + ScrollTrigger — **somente** quando a etapa de animações/360° for iniciada (hoje NÃO estão carregados).
- Player próprio de sequência de imagens (`js/player.js`, reservado) para o futuro efeito 360°.
- Google Fonts (já em uso: Archivo, IBM Plex Sans, IBM Plex Mono).

**Proibido sem aprovação:** React, Vue, Angular, Next.js, jQuery, Bootstrap/Tailwind, bundlers, ou qualquer
dependência nova. O projeto deve continuar estático, leve e hospedável em qualquer servidor.

## 3. Arquitetura e ordem de carga
```
index.html  ->  css/style.css -> css/animations.css -> css/responsive.css  ->  js/landing.js (fim do <body>)
```
- `style.css`: tokens (`:root`), tipografia, componentes, seções, tema escuro (`prefers-color-scheme`).
- `animations.css`: transições, hover, `prefers-reduced-motion`.
- `responsive.css`: todas as `@media (max-width: …)`. **Deve ser o último CSS** (preserva a precedência original).
- `js/landing.js`: WhatsApp, eventos `dataLayer`/GTM, UTM, pré-seleção de perfil, formulário.
- `js/player.js` e `js/animations.js`: **reservados, NÃO carregar** até a etapa 360°/GSAP.
- `original/raic-landing-v13-original.html`: **somente leitura**. Nunca editar, mover ou sobrescrever.

## 4. Convenções de código
- Indentação e estilo existentes (CSS compacto, uma regra por linha). Não reformatar arquivos inteiros.
- Cores/fontes/raios apenas via variáveis CSS de `:root` (`--bg`, `--accent`, `--band`, `--font-display`…).
  Não inserir cores hard-coded novas se existir token equivalente.
- Tema claro/escuro: toda cor nova precisa de par claro/escuro.
- Estilos novos de componente em `style.css`; animações em `animations.css`; breakpoints em `responsive.css`.
- JS em ES5 dentro de IIFE (como em `landing.js`), sem módulos/bundler, sem variáveis globais novas
  (exceto `window.dataLayer`, já existente).
- Acessibilidade existente deve ser mantida: skip link, `aria-label`, foco visível, `aria-invalid`, `role="status"`.
- Caminhos relativos: do HTML `assets/...`; do CSS `../assets/...`.
- Nomes de arquivos de imagem: minúsculos, hifenizados e descritivos (`etapa-2-robo-montado-operadores.jpg`).

## 5. Imagens oficiais (crítico)
- Usar **exclusivamente** o logo e as fotografias oficiais do produto fornecidas pela RAIC.
- Proibido substituir o robô por imagens genéricas, banco de imagens, robôs de IA ou máquinas diferentes.
- Não recomprimir, recortar, converter formato ou alterar cores das imagens existentes sem aprovação.
- Não duplicar arquivos idênticos (o logo é um único arquivo usado em header, footer e favicon).
- **Nunca simular o efeito 360°** com uma única foto ou com `hero/banner-robo-quatro-angulos.jpg`
  (colagem de 4 ângulos). O 360° exige sequência real de frames do robô oficial.
- Imagem nova: salvar na pasta de `assets/images/` correspondente e documentar a origem em `PROJECT_STATUS.md`.
- Pendência aberta: confirmar com a RAIC quais imagens atuais são fotografias reais e quais são ilustrações/renders
  (ver `PROJECT_STATUS.md`).

## 6. Formulário e integrações
- O formulário atual valida no cliente e abre o WhatsApp comercial. **Manter esse fluxo** até a integração com
  Google Sheets (etapa separada).
- Eventos `dataLayer` (`cta_click`, `generate_lead`) e UTM devem continuar idênticos.

## 7. Segurança
- **Nenhuma credencial, token, chave de API, URL privada de planilha ou segredo no front-end.** Para Google Sheets,
  usar um endpoint intermediário (ex.: Google Apps Script publicado ou backend) cuja chave não fique no repositório.
- Não registrar dados pessoais de leads em `console.log` nem em arquivos do repositório.
- Links externos com `target="_blank"` mantêm `rel="noopener"`.
- Scripts de terceiros: somente com versão fixada e justificativa; preferir arquivos locais.
- Cuidado com LGPD: o texto do formulário já informa o uso dos dados; não alterá-lo sem validação jurídica.

## 8. Antes de entregar qualquer alteração
1. Rodar o site localmente (ver `README.md`) e abrir em desktop e celular.
2. Console sem erros novos; nenhuma imagem quebrada; nenhum 404.
3. Comparar visualmente com `original/` (screenshots) se a tarefa não era visual.
4. Atualizar `PROJECT_STATUS.md`.
5. **Não declarar teste como feito se não foi executado.**
