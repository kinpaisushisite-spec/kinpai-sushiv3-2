# Kinpai Sushi — Site Oficial

Site institucional do **Kinpai Sushi**, restaurante de culinária japonesa premium em Petrópolis, RJ (20 anos de tradição).

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion**

## Desenvolvimento local

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado)

```bash
# Instalar dependências
pnpm install

# Rodar em desenvolvimento
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Scripts

| Comando       | Descrição              |
|---------------|------------------------|
| `pnpm dev`    | Servidor de desenvolvimento |
| `pnpm build`  | Build de produção      |
| `pnpm start`  | Servidor de produção   |
| `pnpm lint`   | Executar ESLint        |

## Deploy no Vercel

1. **Conecte o repositório**
   - No [Vercel](https://vercel.com), crie um novo projeto e importe este repositório Git (GitHub/GitLab/Bitbucket).

2. **Configuração**
   - O Vercel detecta automaticamente Next.js e usa o `vercel.json` do projeto.
   - **Package Manager:** o projeto usa **pnpm** (presença de `pnpm-lock.yaml` e `packageManager` no `package.json`).
   - Não é necessário configurar variáveis de ambiente para o site funcionar.

3. **Deploy**
   - Faça push para a branch principal; o Vercel fará o build e o deploy automaticamente.
   - Ou use o deploy manual no dashboard após conectar o repo.

### Build no Vercel

- **Install:** `pnpm install`
- **Build:** `pnpm run build`
- **Output:** Next.js (`.next`), gerenciado automaticamente pelo Vercel.

## Estrutura principal

```
src/
├── app/           # Rotas (App Router)
│   ├── page.tsx   # Home
│   ├── galeria/
│   ├── historia/
│   ├── menu/
│   └── pedinosite/
├── components/    # Componentes reutilizáveis
├── config/        # Configurações (ex.: SEO)
└── data/          # Dados estáticos (ex.: menu.json)
public/            # Assets estáticos (imagens, favicons, etc.)
```

## Licença

Projeto privado — Kinpai Sushi.
