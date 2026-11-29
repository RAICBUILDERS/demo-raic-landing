# PROJECT_CONTEXT.md — RAIC BUILDERS

## 1. Negócio
A **RAIC Builders** (Parque de Inovação Tecnológica de São José dos Campos, SP) comercializa o **Robô Construtor**:
equipamento modular, transportado em carreta, que fecha fôrmas (EcoPainéis) sobre malha de aço e recebe concreto para
moldar **todas as paredes de uma casa de uma só vez, direto no lote**. Não é impressão 3D.

Dados de contato presentes na página (conforme `index.html`):
- WhatsApp comercial: (13) 99179-8141 (número `5513991798141` em `js/landing.js`).
- Endereço: Avenida Doutor Altino Bondesan, nº 500, Sala 103, Eugênio de Melo, São José dos Campos – SP, CEP 12247-016.

> Afirmações comerciais da página (24 h vs ~45 dias, −20% custo, −50% mão de obra, 12 ton., casas de 44/56 a 120 m²,
> ISO 9001, PBQP-H nível A, patente INPI, financiamento Caixa, FINEP, SENAI Smart Factory) vêm do conteúdo fornecido
> pela RAIC. Não foram verificadas por quem organizou o projeto. **Não alterar sem confirmação do dono do conteúdo.**
> Observação: o hero/estatísticas citam "44 m² a 120 m²" e a seção Tecnologia cita "56 m² a 120 m²" — divergência
> pré-existente, mantida (ver pendências).

## 2. Objetivo do site
Apresentar empresa, equipamento, tecnologia, aplicações e benefícios, e **converter visitantes em leads**
(agendamento de apresentação via WhatsApp). Público: construtoras, incorporadoras, prefeituras/habitação social,
loteadoras e investidores/parceiros. Deve transmitir profissionalismo, tecnologia, confiabilidade e qualidade industrial.

## 3. Identidade visual (fonte: `:root` em `css/style.css`)
Conceito declarado no CSS: *vitrine industrial em ardósia e aço, tipografia condensada em caixa-alta, um único azul de
ação, números como protagonistas.*
- Claro: `--bg #EEF1F5`, `--ink #1D2330`, `--accent #3E6AE1`, `--band #2A3140` (mesmo fundo do logo), `--band-deep #1B202B`.
- Escuro automático (`prefers-color-scheme: dark`) e forçável por `data-theme="dark|light"` em `<html>`.
- Fontes: **Archivo** (títulos, condensada via `font-stretch`), **IBM Plex Sans** (texto), **IBM Plex Mono** (rótulos/dados).
- Raio padrão `--r: 4px`; largura máxima `--maxw: 1160px`.
- Botão de ação azul; WhatsApp em verde `#1FA855`.

## 4. Estrutura da página (ordem em `index.html`)
Header fixo (nav + CTA) → **Hero** (H1 "Paredes prontas em 24 horas…") → **Números + credenciais** →
**#como Tecnologia** (4 etapas, detalhes, especificações, tabela comparativa, CTA) → **Banner** (robô em 4 ângulos) →
**#publicos Para quem** (4 cards) → **#prova Resultados** (marcos, imagem de parede, galeria Casa Xingu 56, parceiros em texto) →
**#modelo Como participar** (3 modelos) → **#faq** (9 perguntas, `<details>`) → **#contato** (formulário + dados) →
Footer → botão WhatsApp flutuante (desktop) / barra fixa (mobile ≤ 700 px).

## 5. Comportamento (js/landing.js)
- Preenche os `href` de WhatsApp (`wa-hero`, `wa-direct`, `wa-float`, `wa-mbar`) com mensagem padrão.
- Captura UTM (`utm_source|medium|campaign|content|term`) e as envia no evento `generate_lead`.
- Cliques em `[data-ev]` → `dataLayer.push({event:"cta_click", cta})`.
- `[data-perfil]` pré-seleciona o campo Perfil do formulário.
- Formulário `#lead`: obrigatórios Nome, Perfil e WhatsApp (≥ 10 dígitos); ao enviar monta a mensagem, exibe `#ok`,
  dispara `generate_lead` e abre o WhatsApp.
- O GTM **não está instalado** (há apenas o comentário `GTM-542MMSL` no `<head>`); os eventos já vão para `dataLayer`.

## 6. Decisões técnicas
| Decisão | Motivo |
|---|---|
| Organização sem redesign | Prioridade é estabilidade; verificada por comparação pixel a pixel e de estilos computados contra o original |
| Imagens Base64 extraídas byte a byte | HTML caiu de ~2,8 MB para ~25 KB; cache e manutenção; sem recompressão |
| Logo único para header, footer e favicon | Os 3 Base64 eram idênticos (mesmo SHA-256); sem duplicatas |
| Fundo do `#contato` movido de `style=""` inline para `css/style.css` | Remove imagem do HTML; resultado visual idêntico (testado) |
| Transições/hover em `animations.css` | Apenas as declarações foram movidas; valores intactos |
| Todas as `@media (max-width)` em `responsive.css` (carregado por último) | Mantém precedência original; testado em 4 viewports |
| JSON-LD e comentário GTM mantidos inline no HTML | SEO/dados estruturados e ponto de instalação do GTM |
| `player.js` e `animations.js` existem mas não são carregados | Reservados para a próxima versão; evita requisições inúteis |
| 2 `style=""` curtos mantidos (`margin-top` em `#como` e na `.cta-row` do #como) | Mover não traz ganho e arrisca regressão; ver pendências |

## 6b. Versão em inglês (EUA)
Página `en/index.html`, criada em 11/2026 a pedido do dono (opção "adaptada ao mercado americano", não tradução literal). Decisões e regras em `PROJECT_STATUS.md` seção 9
e `AGENTS.md` seção 1b. O público-alvo EN assume projetos nos EUA; a empresa, a fábrica e o endereço continuam no Brasil e isso é dito na página.

## 7. Próxima versão prevista
GSAP + ScrollTrigger; efeito 360° por scroll com **sequência real** de frames do robô oficial; animações adicionais;
integração do formulário com Google Sheets (sem credenciais no front). Detalhes em `PROJECT_STATUS.md`.
