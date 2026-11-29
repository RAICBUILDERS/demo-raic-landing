# RAIC BUILDERS — Landing page do Robô Construtor

Site estático (HTML5 + CSS3 + JavaScript nativo). Sem build, sem dependências de instalação.

## Estrutura
```
raic-landing/
├── index.html                 # versão em português (pt-BR): estrutura semântica, SEO e JSON-LD
├── en/index.html              # versão em inglês adaptada ao mercado dos EUA (mesmo CSS/JS/imagens, caminhos ../)
├── css/
│   ├── style.css              # tokens, tipografia, componentes, seções, tema escuro
│   ├── animations.css         # transições, hover, prefers-reduced-motion
│   └── responsive.css         # @media (max-width) — carregar por último
├── js/
│   ├── landing.js             # WhatsApp, eventos dataLayer/GTM, UTM, formulário, PT/EN (CARREGADO)
│   ├── player.js              # reservado: player de sequência 360°               (NÃO carregado)
│   └── animations.js          # reservado: GSAP + ScrollTrigger                   (NÃO carregado)
├── assets/
│   ├── images/{logo,robot,hero,technology,process,applications}/
│   └── videos/vsl/            # vazio (futuro VSL)
├── original/raic-landing-v13-original.html   # referência intacta (somente leitura)
└── AGENTS.md · PROJECT_CONTEXT.md · PROJECT_STATUS.md · HANDOFF_PROMPT.md · README.md
```
(`.gitkeep` apenas mantém as pastas vazias `technology/` e `videos/vsl/` no Git.)

## Tecnologias
HTML5, CSS3, JavaScript nativo (ES5, IIFE). Fontes: Google Fonts (Archivo, IBM Plex Sans, IBM Plex Mono).
GSAP/ScrollTrigger: **previstos, ainda não incluídos.**

## Executar localmente
Opção A — abrir `index.html` no navegador (funciona via `file://`).
Opção B — servidor local (recomendado, simula hospedagem):
```bash
cd raic-landing
python3 -m http.server 8000      # depois acesse http://localhost:8000
```

## Testar
Checklist manual:
1. Abrir em desktop e em largura de celular (DevTools → 390 px); alternar tema claro/escuro do sistema.
2. Console sem erros; aba Network sem 404.
3. Clicar nos CTAs (devem rolar para `#contato`) e nos cards "Quero uma proposta" (devem pré-selecionar o Perfil).
4. Formulário: enviar vazio (3 campos marcados), com telefone curto (marca só WhatsApp) e válido (abre o WhatsApp comercial).
5. Testar UTM: `index.html?utm_source=teste&utm_campaign=x` e verificar `dataLayer` no console (`generate_lead` leva as UTM).
6. Comparar visualmente com `original/raic-landing-v13-original.html`; a aparência deve ser idêntica.

Validação de HTML (opcional): `npx html-validate index.html`.

## Publicar
Hospedagem estática (Hostinger, Netlify, Vercel, GitHub Pages, S3…): envie **toda a pasta** mantendo a estrutura (os caminhos são relativos).
Antes de publicar: instalar o GTM (`GTM-542MMSL`, comentário no `<head>`), definir domínio/HTTPS e testar o formulário em produção.

## Dependências externas
- Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) — única dependência de rede.
- WhatsApp (`api.whatsapp.com`) — destino do formulário e botões.
- YouTube — apenas um link de reportagem (não incorpora player).
- GTM — ainda não instalado.

## Documentação para IAs / continuidade
Ler nesta ordem: `AGENTS.md` → `PROJECT_CONTEXT.md` → `PROJECT_STATUS.md` → `HANDOFF_PROMPT.md`.

## Idiomas (PT e EN)
- `index.html` = português (padrão). `en/index.html` = inglês **adaptado** ao mercado dos EUA (sq ft, sem credenciais/normas só do Brasil — ver `PROJECT_STATUS.md` seção 9).
- Seletor **PT | EN** no header. Na 1ª visita, quem tem o **navegador em inglês** é levado a `en/index.html` (UTM e `#âncora` preservados; funciona em servidor e também abrindo o arquivo direto, `file://`); a escolha manual
  fica salva em `localStorage.raic_lang` e tem prioridade. Rastreadores (Googlebot etc.) não são redirecionados.
- `js/landing.js` detecta o idioma por `<html lang>` (mensagem do WhatsApp e `lang:"en"` no evento `generate_lead` só no EN).
- **Toda alteração de texto/estrutura precisa ser feita nas duas páginas.** Ao publicar, adicionar `hreflang` com URLs absolutas (TODO no `<head>`).
- Testar o redirecionamento: abrir com idioma do navegador em inglês (DevTools → Sensors/Locale, ou navegador em inglês) e limpar `localStorage.raic_lang`.
