# PROJECT_STATUS.md

Atualizado em: 11/11/2026 · Etapa: **organização técnica (sem redesign)** · Versão do conteúdo: v16 (`original/raic-landing-v13-original.html`)

> **Versão confirmada pelo dono do projeto: v16.** O briefing citava `v13` por esquecimento. O arquivo recebido (`raic-landing-v16.html`)
> é a fonte oficial e foi preservado, byte a byte, como `original/raic-landing-v13-original.html` (nome mantido conforme pedido; o conteúdo é a v16).

## 1. Concluído
- Projeto estruturado conforme a árvore oficial (`css/`, `js/`, `assets/images/*`, `assets/videos/vsl/`, documentos na raiz).
- HTML reduzido de 2.805.368 para ~25 KB (referências externas em vez de Base64).
- 16 ocorrências Base64 extraídas → **14 arquivos únicos** (logo ×3 idêntico unificado), bytes idênticos aos originais.
- CSS separado em `style.css` / `animations.css` / `responsive.css`.
- JS do formulário/eventos movido para `js/landing.js`; `player.js` e `animations.js` criados como estrutura reservada.
- Documentação: AGENTS, PROJECT_CONTEXT, PROJECT_STATUS, HANDOFF_PROMPT, README.
- Testes executados (seção 5).

> **Atualização (versão em inglês):** a página PT recebeu o seletor **PT | EN** no header e um script de redirecionamento no `<head>`;
> todo o restante do PT (corpo, estilos, layout, eventos) segue idêntico ao original (ver seção 9). Veja também a seção 9 para o `en/index.html`.

## 2. Preservado (verificado por teste)
- Visual idêntico ao original: **0 diferenças** em estilos computados (422 elementos + `::before/::after`) e screenshots de página
  inteira idênticos, em 1440, 1024, 820 e 390 px, tema claro e escuro.
- Textos, cores, tipografia, espaçamentos, animações/transições e estrutura de seções.
- `<title>`, meta description, Open Graph, `theme-color`, JSON-LD (Organization) e o comentário do GTM.
- Formulário: validação, mensagem de WhatsApp, eventos `dataLayer` (`cta_click`, `generate_lead` + UTM) idênticos ao original.
- Link do `<link>` do Google Fonts e `preconnect` inalterados.
- Arquivo original intacto em `original/`.

## 3. Reorganizado
| Antes | Depois |
|---|---|
| `<style>` único (~46 KB) | `css/style.css` (geral + tema escuro), `css/animations.css` (transições, hover, reduced-motion), `css/responsive.css` (19 blocos `@media (max-width)`, ordem original) |
| `<script>` inline | `js/landing.js` (lógica idêntica) |
| Base64 no HTML/CSS inline | `assets/images/...` (ver mapa abaixo) |
| `style="background-image:url(data…)"` no `#contato` | regra `#contato{background-image:url("../assets/…")}` em `style.css` |
| `<link rel="icon" href="data:…">` | `<link rel="icon" type="image/png" href="assets/images/logo/logo-robo-construtor.png">` |

### Mapa de imagens
| Arquivo | Onde é usada | Dimensões | Observação |
|---|---|---|---|
| `logo/logo-robo-construtor.png` | favicon, header, footer | 394×320 | 3 usos, 1 arquivo |
| `hero/hero-robo-por-do-sol.jpg` | fundo do hero | 1400×788 | |
| `hero/banner-robo-quatro-angulos.jpg` | banner após Tecnologia | 1672×941 | **Colagem de 4 ângulos — NÃO serve para 360°** |
| `hero/contato-fundo-robo-por-do-sol.jpg` | fundo de `#contato` (CSS) | 1200×670 | |
| `process/etapa-1-radier.jpg` … `etapa-4-casa-pronta.jpg` | 4 etapas | ~390×385 | |
| `robot/robo-vista-frontal-formas.jpg` | figura "Fôrmas de EcoPainéis" | 1300×1009 | |
| `applications/parede-concreto-aparente-interior.jpg` | Validação (parede) | 1200×984 | |
| `applications/casa-xingu-56-{fachada,sala,quarto}.jpg` | galeria Casa Xingu 56 | 1184×864 / 900×600 | |
| `applications/engenheiro-tablet-ao-lado-do-robo.jpg` | FAQ | 896×1200 | Classificada em `applications/` por ser cena de obra; não há pasta mais específica |

`assets/images/technology/` e `assets/videos/vsl/` estão vazias (com `.gitkeep`): nenhuma imagem atual era exclusivamente "tecnologia" e não há vídeo.
Total de imagens: ~1,88 MB.

## 4. Funcionalidades existentes
Navegação por âncoras · CTAs com `data-ev` · pré-seleção de perfil nos cards · formulário com validação (Nome, Perfil, WhatsApp ≥ 10 dígitos)
e envio via WhatsApp · botão WhatsApp flutuante (desktop) e barra fixa (≤ 700 px) · FAQ com `<details>` · tema claro/escuro automático ·
skip link · link externo para reportagem no YouTube.

## 5. Testes executados (ambiente: Chromium headless 153 via Playwright, servidor `http.server` local)
| # | Teste | Resultado |
|---|---|---|
| 1 | HTML — `html-validate` regras estruturais (id duplicado, ordem de fechamento, conteúdo/pai permitido, referências) | **0 erros** |
| 1b | HTML — lint "recommended" | 20 apontamentos de estilo/acessibilidade, **todos pré-existentes** (o original tem 21; a diferença é −1 `style=""` inline movido). Ver pendências |
| 2 | CSS carrega (3 folhas, ordem correta) | **OK** — 0 respostas ≠ 200 (19 requisições locais) |
| 3 | JS sem erros de execução (`node --check` nos 3 arquivos + sem `pageerror` no navegador) | **OK** |
| 4 | Imagens carregando | **OK** — 14/14 `<img>` com `naturalWidth>0`; fundo CSS de `#contato` resolve para o arquivo novo e retorna 200 |
| 5 | Caminhos quebrados | **Nenhum** — 17 referências HTML + 1 `url()` CSS existentes; nenhum asset órfão; nenhum duplicado |
| 6 | Links/botões | **OK** — todas as âncoras `#…` têm destino; 4 links de WhatsApp com número/mensagem corretos; CTA do header → `#contato`; botão "Loteadora" pré-seleciona o perfil |
| 7 | Formulário preservado | **OK, idêntico ao original, exceto a correção do envio duplo (item 6.1)** — vazio: marca nome/perfil/tel e não chama WhatsApp; telefone curto: marca só `tel`; válido: monta a mesma URL de WhatsApp; `generate_lead` com UTM idêntico |
| 8 | Responsividade | **OK** — comparação com o original em 1440, 1024, 820 e 390 px (claro e escuro): 0 diferenças de estilo/layout e screenshots idênticos. Teste foi validado com controle negativo (removendo `responsive.css` o teste acusa 2.159 diferenças) |
| 9 | Fontes externas (Google Fonts) | **NÃO TESTADO** — o ambiente de teste não resolve DNS externo (`ERR_NAME_NOT_RESOLVED`; o original falha igual). Verificado apenas que as tags `<link>` são idênticas às do original. Testar online |
| 10 | Sem Base64 desnecessário | **OK** — 0 ocorrências em HTML, CSS e JS |
| 11 | Sem dependências desnecessárias | **OK** — nenhum framework/lib; GSAP/ScrollTrigger e arquivos reservados **não** carregados |
| 12 | Nenhum arquivo original perdido | **OK** — SHA-256 de `original/…` = SHA-256 do arquivo recebido; 16/16 Base64 mapeados |

Não executado: teste em dispositivos físicos, Safari/Firefox (somente Chromium), Lighthouse, teste de envio real ao WhatsApp, teste sob HTTPS/hospedagem real.

## 6. Achados pré-existentes (item 1 corrigido; os demais NÃO alterados)
1. ~~Envio do formulário chamava o WhatsApp 2 vezes~~ — **CORRIGIDO (11/11/2026, aprovado pelo dono).** Causa: `window.open(...,"noopener")` retorna sempre `null`, então o `location.href` também disparava. Agora: `window.open(url,"_blank")` + `w.opener=null` (mesma proteção); `location.href` só roda se o popup for realmente bloqueado. Testado: 1 chamada ao WhatsApp (antes 2), aba da landing preservada, URL e eventos idênticos, plano B com popup bloqueado OK, `opener` nulo. **Não testado em iOS/Safari nem em celular real.** Única mudança de comportamento em relação ao original, localizada em `js/landing.js`.
2. **Divergência de área:** faixa de números diz "casas de 44 m² a 120 m²"; seção Tecnologia e card Loteadoras dizem "56 m² a 120 m²".
3. **GTM não instalado** (só comentário `GTM-542MMSL`): eventos vão para `dataLayer` sem leitor.
4. Sem `og:image`, `og:url`, `canonical`, `robots`/`sitemap`; favicon é o logo 394×320 (94 KB) sem versões 32/180 px.
5. Nenhuma imagem tem `loading="lazy"` (só o hero tem `fetchpriority="high"`): ~1,9 MB carregados de uma vez.
6. Acessibilidade (lint): 4 `<th>` sem `scope`; `aria-label` em `<div>` sem papel (`.trust` e `.partners`); `<input>` sem `type`; `for` redundante em labels que já envolvem o campo.
7. CSS sem uso no HTML atual: `.flow`, `.hero-cap`, `.photo`, `.risk`, `.step(s)`, `.stages-cap`.
8. Parceiros aparecem só como texto (`data-logo`); o CSS prevê `<img>` de logos, que não existem.
9. Rodapé declara "Imagens ilustrativas". **Várias imagens têm aparência de ilustração/render** (hero, robô, etapas, banner, sala, quarto, engenheiro), o que conflita com a regra de usar somente fotografias oficiais.
10. Dois `style=""` curtos mantidos (`margin-top` na seção `#como` e na `.cta-row` da seção).

## 7. Pendências
- [ ] **Confirmar com a RAIC se as imagens atuais são as fotografias/artes oficiais.** (Versão do conteúdo já confirmada: v16.)
- [ ] Obter **sequência real de frames** do robô (ex.: 90–180 frames, mesmo enquadramento, fundo consistente) — pré-requisito do 360°.
- [ ] Testar o envio ao WhatsApp em celular real (iOS/Safari e Android) antes de publicar.
- [ ] Decidir a divergência 44/56 m² (achado 2).
- [ ] Instalar GTM (`GTM-542MMSL`) ao publicar.
- [ ] Testar fontes do Google Fonts em ambiente com internet; rodar Lighthouse.
- [ ] VSL (vídeo): pasta `assets/videos/vsl/` criada, sem arquivo.
- [ ] Logos reais dos parceiros (se autorizados).

## 8. Próximos passos recomendados
1. Validar as imagens com a RAIC (item de pendência 1).
2. Correções de baixo risco, em tarefa separada e aprovada: SEO (`og:image`, canonical), `loading="lazy"` abaixo da dobra, `scope` em `<th>`, favicon em tamanhos corretos.
3. **GSAP + ScrollTrigger** (`js/animations.js`) — fixando versão, respeitando `prefers-reduced-motion`.
4. **360°** (`js/player.js`) com frames reais, `<canvas>`, pré-carga progressiva.
5. **Google Sheets**: endpoint intermediário (sem chaves no front), manter fallback WhatsApp e o evento `generate_lead`.

## 9. Versão em inglês (EUA) — `en/index.html`
**Escopo escolhido pelo dono:** versão *adaptada* ao mercado americano (não tradução literal). Idioma do navegador define a 1ª visita; seletor PT | EN no header.

### Decisões de conteúdo (revisar com a RAIC)
| Tema | PT | EN |
|---|---|---|
| Unidades | 44 / 56 / 120 m²; 12 ton. | ~475 / ~600 / ~1,290 sq ft (com m² entre parênteses); 12 t (≈26.000 lb). **A divergência 44 × 56 m² do PT foi mantida** |
| Credenciais | Caixa, ISO 9001, PBQP-H, patente INPI, FINEP, SENAI | **Somente ISO 9001** e residência no Parque Tecnológico de SJC (rotulado "Brazil") |
| Marcos de prova | Casa financiada/aprovada pela Caixa, reportagem (YouTube), patente, FINEP/SENAI | Casa Xingu 56 como "reference project (Brazil)", ISO 9001, Parque Tecnológico. Removidos: história da Caixa (R$ 250 mil/R$ 180 mil), link da reportagem, "primeiro robô de grande porte do mundo" (atrelado à patente) |
| Parceiros | 7 nomes | 6 (removido "Caixa Aqui") |
| FAQ normas | ABNT NBR 16055/15575, PBQP-H | Pergunta "U.S. building codes": afirma apenas que IBC/IRC/ACI 318 e licenciamento são avaliados projeto a projeto. **Texto redigido por quem organizou o projeto — validar** |
| FAQ financiamento / garantia | Caixa; garantia SINDUSCON | Textos neutros ("depends on lender/project"; "defined per project and market") |
| Públicos | Construtoras, Incorporadoras, Prefeituras/habitação social, Loteadoras | Builders, Developers, Municipalities/affordable housing, Land developers; "padrão compatível com financiamento" → "Repeatable build standard" |
| Contato | (13) 99179-8141, endereço BR | +55 13 99179-8141, endereço identificado como Brazil; placeholder de telefone `+1 000 000 0000`; mensagem do WhatsApp em inglês |
| Privacidade | menção à LGPD | Removida a menção; texto genérico de segurança dos dados |
| Eventos | `generate_lead` | igual + `lang:"en"` |

### Idioma e redirecionamento
Script inline no `<head>` do PT (precisa rodar antes da renderização): 1ª visita com `navigator.languages[0]` começando por `en` → `en/` (mantém `?utm` e `#âncora`).
`localStorage.raic_lang` (gravado pelo seletor) tem prioridade; bots (`bot|crawl|spider|slurp|facebookexternalhit|lighthouse`) não são redirecionados (evita prejudicar a indexação do PT).
É por **idioma do navegador**, não por país/IP (ex.: brasileiro com navegador em inglês também vai ao EN, e americano com navegador em português fica no PT; o seletor resolve).

### Testes executados (Chromium/Playwright)
- PT × original: corpo idêntico (0 diferenças de estilo e pixels idênticos abaixo do header) em 1440/1024/820/390 px, claro e escuro; só o header mudou (seletor), como esperado.
- PT: `dataLayer` e URL do WhatsApp idênticos ao original.
- EN: sem erro de JS; 19 requisições locais 200; 14/14 imagens; fundo CSS; âncoras válidas; ids únicos; sem rolagem horizontal em 1440/820/390 px; varredura sem português residual (exceto nomes próprios);
  formulário (vazio, telefone curto, válido com `+1`), mensagem em inglês, 1 chamada ao WhatsApp, `generate_lead` com UTM e `lang:"en"`, pré-seleção de perfil.
- Redirecionamento: en-US e en-GB → EN (UTM/#âncora mantidos); pt-BR e es-ES ficam no PT; escolha manual vence; Googlebot não é redirecionado; seletor PT/EN funciona nos dois sentidos sem "voltar" ao idioma errado.
- **Não testado:** revisão por falante nativo, Safari/Firefox/dispositivos reais, Lighthouse/SEO real (hreflang depende do domínio), fontes do Google (sem internet no ambiente).

### Pendências do EN
- [ ] Revisão do inglês por falante nativo e do texto de "U.S. building codes" / privacidade por jurídico (CCPA etc.).
- [ ] Definir canal de contato para os EUA: WhatsApp é pouco usado nos EUA; avaliar telefone/e-mail/CRM (ver `TODO` no formulário).
- [ ] Adicionar `hreflang` e `canonical` com URLs absolutas do domínio final; `og:image` para ambos.
- [ ] Confirmar que a lista de parceiros e as referências (Casa Xingu 56) fazem sentido/são autorizadas para o público americano.
- [ ] Decidir nome comercial em inglês ("Construction Robot" é provisório; o logotipo mostra "ROBÔ CONSTRUTOR").
- [ ] Manutenção em dobro: toda mudança deve ir para as duas páginas.
