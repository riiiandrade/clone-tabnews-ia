# AGENTS.md

## Sobre o Projeto
`clone-tabnews-ia` é uma implementação do [tabnews.com.br](https://tabnews.com.br) para o [curso.dev](https://curso.dev) utilizando agentes de IA.

## Stack e Versões
- **Runtime / Gerenciador**: Node.js `v26.15.1`, npm `11.21.3`
- **Framework**: Next.js `16.5.3` (App Router, JavaScript com `"type": "module"`, Turbopack)
- **UI**: React `19.3.1` e React DOM `19.3.1`
- **Estilização**: CSS puro (`app/globals.css`)

## Estrutura do Projeto
```text
clone-tabnews-ia/
├── app/
│   ├── globals.css      # Estilos globais
│   ├── layout.js        # Layout raiz e metadados
│   └── page.js          # Página inicial (/)
├── .gitignore           # Arquivos ignorados pelo Git
├── AGENTS.md            # Contexto e estrutura do projeto para agentes de IA
├── next.config.mjs      # Configuração do Next.js
├── package.json         # Dependências e scripts
├── package-lock.json    # Lockfile das dependências
└── README.md            # Descrição do projeto
```

## Scripts Disponíveis
- `npm run dev` — inicia o servidor de desenvolvimento (`next dev`)
- `npm run build` — gera o build de produção (`next build`)
- `npm run start` — inicia o servidor de produção (`next start`)
