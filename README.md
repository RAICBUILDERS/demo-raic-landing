# 🏗️ RAIC Builders — Investimento Inteligente

Landing page de alta conversão para captação de investidores e sócios cotistas no modelo de incorporação imobiliária com inteligência artificial e robótica da **RAIC Builders**.

---

## 🚀 Tecnologias Utilizadas

### Core & Frameworks
- **[React 19](https://react.dev/)**: Biblioteca JavaScript para interfaces modernas e dinâmicas.
- **[TypeScript 5.8](https://www.typescriptlang.org/)**: Tipagem estática para maior segurança e previsibilidade do código.
- **[Vite 6](https://vite.dev/)**: Bundler ultrarrápido com Hot Module Replacement (HMR).

### Estilização & UI
- **[Tailwind CSS v4](https://tailwindcss.com/)**: Framework utilitário de CSS de alta performance via `@tailwindcss/vite`.
- **[Motion](https://motion.dev/) (Framer Motion)**: Biblioteca de animações fluidas para React.
- **[Lucide React](https://lucide.dev/)**: Pacote moderno de ícones vetoriais.

### Inteligência Artificial & Backend Utilitário
- **[@google/genai](https://www.npmjs.com/package/@google/genai)**: SDK oficial da API Gemini para recursos de IA generativa.
- **Express 4**: Servidor Node.js minimalista para rotas/utilitários opcionais.
- **Dotenv**: Gerenciamento de variáveis de ambiente.

### Integrações & Rastreamento
- **Google Sheets via Apps Script Webhook**: Gravação automática de leads e métricas em tempo real.
- **UTM Tracking**: Captura automática de parâmetros de tráfego (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `referrer` e página de origem).
- **EmailJS**: Envio opcional de notificações por e-mail diretamente pelo frontend.

---

## 📦 Lista Completa de Dependências

### Dependências de Produção (`dependencies`)
| Pacote | Versão | Função Principal |
| :--- | :--- | :--- |
| `react` | `^19.0.0` | Biblioteca de UI |
| `react-dom` | `^19.0.0` | Renderizador DOM do React |
| `vite` | `^6.2.0` | Servidor de desenvolvimento e build |
| `@tailwindcss/vite` | `^4.1.14` | Plugin do Tailwind v4 para Vite |
| `@vitejs/plugin-react` | `^5.0.4` | Suporte oficial ao React no Vite |
| `motion` | `^12.23.24` | Animações fluidas de scroll e transições |
| `lucide-react` | `^0.546.0` | Ícones modernos em SVG |
| `@google/genai` | `^1.48.0` | SDK oficial do Google Gemini API |
| `express` | `^4.21.2` | Servidor web |
| `dotenv` | `^17.2.3` | Carregamento de variáveis de ambiente |

### Dependências de Desenvolvimento (`devDependencies`)
| Pacote | Versão | Função |
| :--- | :--- | :--- |
| `typescript` | `~5.8.2` | Compilador TypeScript |
| `tailwindcss` | `^4.1.14` | Core do Tailwind CSS |
| `autoprefixer` | `^10.4.21` | Prefixos automáticos de compatibilidade CSS |
| `tsx` | `^4.21.0` | Executor TypeScript para Node.js |
| `@types/node` | `^22.14.0` | Definições de tipo para Node.js |
| `@types/express` | `^4.17.21` | Definições de tipo para Express |

---

## 💻 Como Rodar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd raic-builders---investimento-inteligente
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz com base no `.env.example`:
   ```env
   VITE_GOOGLE_SHEETS_URL="https://script.google.com/macros/s/.../exec"
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse no navegador: `http://localhost:3000`

5. **Build de produção:**
   ```bash
   npm run build
   ```

---

## 📄 Licença
Todos os direitos reservados à **RAIC Builders Construtech LTDA**.
