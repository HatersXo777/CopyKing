# Fome de Cliques — Gerador de Copy

Sistema de geração de copy com 4 personas e 5 formatos, construído com Next.js e Claude AI.

## Personas
- **Amanda Khayat** — leve, direto, confiante
- **Leandro Ladeira** — intenso, urgente, provocativo
- **Priscila Zillo Sobral** — empático, estratégico, feminino
- **Claude** — claro, persuasivo, preciso

## Formatos
- Post de rede social
- E-mail de vendas
- Roteiro de stories
- 5 headlines
- Anúncio (ads)

---

## Como subir na Vercel

### 1. Pré-requisitos
- Conta na [Vercel](https://vercel.com)
- Conta na [Anthropic](https://console.anthropic.com) com API Key
- [Node.js 18+](https://nodejs.org) instalado localmente

### 2. Instalar dependências localmente (opcional, para testar)
```bash
npm install
npm run dev
```
Acesse: http://localhost:3000

### 3. Subir na Vercel

**Opção A — Via GitHub (recomendado):**
1. Suba o projeto em um repositório GitHub
2. Acesse vercel.com → "Add New Project"
3. Importe o repositório
4. Em **Environment Variables**, adicione:
   - `ANTHROPIC_API_KEY` = sua chave da Anthropic
5. Clique em **Deploy**

**Opção B — Via CLI:**
```bash
npm i -g vercel
vercel
```
Siga as instruções e configure a variável de ambiente quando solicitado.

### 4. Variável de ambiente obrigatória

| Variável | Descrição |
|---|---|
| `ANTHROPIC_API_KEY` | Chave de API da Anthropic (console.anthropic.com) |

---

## Estrutura do projeto

```
fome-de-cliques-copy/
├── pages/
│   ├── _app.js          # App wrapper
│   ├── index.js         # Interface principal
│   └── api/
│       └── gerar.js     # API route → Anthropic
├── styles/
│   ├── globals.css
│   └── Home.module.css
├── .env.example
├── next.config.js
└── package.json
```
