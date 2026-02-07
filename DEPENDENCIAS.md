# Dependências do projeto Kinpai Sushi

## Requisitos
- **Node.js** >= 18.18.0 (recomendado: versão LTS 20.x)
- **pnpm** 9.15.0 (ou npm)

## Dependências de produção
| Pacote        | Versão   | Uso                    |
|---------------|----------|------------------------|
| framer-motion | ^12.33.0 | Animações              |
| next          | 16.1.6   | Framework React        |
| react         | 19.2.3   | UI                     |
| react-dom     | 19.2.3   | React no navegador     |
| react-icons   | ^5.5.0   | Ícones                 |

## Dependências de desenvolvimento
| Pacote               | Versão   | Uso              |
|----------------------|----------|------------------|
| @tailwindcss/postcss | ^4       | Tailwind CSS     |
| @types/node          | ^20      | Tipos Node       |
| @types/react         | ^19      | Tipos React      |
| @types/react-dom     | ^19      | Tipos React DOM  |
| eslint               | ^9       | Linter           |
| eslint-config-next   | 16.1.6   | Regras ESLint    |
| tailwindcss          | ^4       | CSS utility      |
| typescript           | ^5       | TypeScript       |

## Como instalar

1. Instale o Node.js em https://nodejs.org (versão LTS).
2. Abra o PowerShell na pasta do projeto e execute:
   ```powershell
   .\instalar-dependencias.ps1
   ```
   Ou manualmente:
   ```powershell
   pnpm install
   ```
   (se não tiver pnpm: `npm install`)

3. Inicie o servidor:
   ```powershell
   pnpm dev
   ```
   ou `npm run dev`
