# MATRIZ DE ARQUIVOS - Task-01: Scaffold Electron App

**Referência Rápida**: Que arquivo criar em cada fase e onde validar.

---

## 📊 MATRIZ COMPLETA

| # | Arquivo | Localização | Fase | Tipo | Conteúdo | Validação |
|----|---------|-------------|------|------|----------|-----------|
| 1 | package.json | `apps/desktop/` | 2 | JSON | Dependências npm | `npm list react` |
| 2 | tsconfig.json | `apps/desktop/` | 2 | JSON | Config TypeScript | `grep "@shared"` |
| 3 | main.ts | `apps/desktop/src/` | 4 | TS | Electron main process | `contextIsolation: true` |
| 4 | preload.ts | `apps/desktop/src/` | 4 | TS | IPC security bridge | `contextBridge.exposeInMainWorld` |
| 5 | index.tsx | `apps/desktop/src/renderer/` | 4 | TSX | React mount | `ReactDOM.createRoot` |
| 6 | App.tsx | `apps/desktop/src/renderer/` | 4 | TSX | Componente raiz | `export default function App` |
| 7 | App.css | `apps/desktop/src/renderer/` | 4 | CSS | Estilos | `.app`, `.app-header` |
| 8 | index.html | `apps/desktop/src/renderer/` | 4 | HTML | DOM root | `id="root"` |
| 9 | vite.config.ts | (raiz) | 5 | TS | Build config | `alias: { '@shared': ... }` |
| 10 | index.ts | `packages/shared/types/` | 5 | TS | Tipos compartilhados | `export interface AppConfig` |
| 11 | .env.example | (raiz) | 5 | TXT | Env template | `NODE_ENV=development` |

---

## 🗂️ ESTRUTURA ESPERADA APÓS COMPLETAR

```
Orchestrador/
├── apps/
│   └── desktop/
│       ├── src/
│       │   ├── main.ts              [ARQUIVO 3]
│       │   ├── preload.ts           [ARQUIVO 4]
│       │   └── renderer/
│       │       ├── App.tsx          [ARQUIVO 6]
│       │       ├── App.css          [ARQUIVO 7]
│       │       ├── index.tsx        [ARQUIVO 5]
│       │       └── index.html       [ARQUIVO 8]
│       ├── dist/                    [GERADO POR npm run build]
│       │   ├── main.js
│       │   ├── preload.js
│       │   └── ...
│       ├── node_modules/            [GERADO POR npm install]
│       ├── package.json             [ARQUIVO 1]
│       ├── package-lock.json        [GERADO]
│       └── tsconfig.json            [ARQUIVO 2]
│
├── packages/
│   └── shared/
│       └── types/
│           └── index.ts             [ARQUIVO 10]
│
├── vite.config.ts                   [ARQUIVO 9]
├── .env.example                     [ARQUIVO 11]
└── node_modules/                    [GERADO - compartilhado root]
```

---

## ⏱️ TIMELINE POR ARQUIVO

### Fase 1: Preparação (2 min)
- Criar pastas com `mkdir -p`

### Fase 2: Configuração (3 min)
| Ordem | Arquivo | Dependência | Critério |
|-------|---------|-------------|----------|
| 2.1 | package.json | Nenhuma | JSON válido |
| 2.2 | tsconfig.json | package.json | Alias configurado |

### Fase 3: Dependências (8 min)
| Comando | Arquivo Necessário | Output Esperado |
|---------|-------------------|-----------------|
| `npm install react react-dom` | package.json | node_modules/react |
| `npm install -D typescript ...` | package.json | node_modules/typescript |

### Fase 4: Código Fonte (4 min)
| Ordem | Arquivo | Dependência | Validação |
|-------|---------|-------------|-----------|
| 4.1 | main.ts | tsconfig.json | contextIsolation: true |
| 4.2 | preload.ts | tsconfig.json | exposeInMainWorld |
| 4.3 | index.tsx | tsconfig.json | ReactDOM.createRoot |
| 4.4 | App.tsx | index.tsx (import) | export default function |
| 4.5 | App.css | App.tsx (import) | CSS válido |
| 4.6 | index.html | index.tsx (referência) | id="root" |

### Fase 5: Root Config (2 min)
| Ordem | Arquivo | Dependência | Validação |
|-------|---------|-------------|-----------|
| 5.1 | vite.config.ts | package.json | defineConfig(), alias |
| 5.2 | index.ts (types) | Nenhuma | export interfaces |
| 5.3 | .env.example | Nenhuma | Formato KEY=VALUE |

### Fase 6: Compilação (2 min)
| Comando | Arquivos Necessários | Esperado |
|---------|----------------------|----------|
| `npm run build` | Todos acima | dist/ gerado |
| `npx tsc --noEmit` | tsconfig.json + .ts files | Sem erros |

---

## 🔍 VALIDAÇÕES RÁPIDAS

### Por Arquivo

#### ARQUIVO 1: package.json
```bash
# Validar JSON
cat apps/desktop/package.json | jq '.name'
# Resultado: "orchestra-desktop"

# Validar scripts
cat apps/desktop/package.json | jq '.scripts.dev'
# Resultado: "vite"

# Validar dependências
cat apps/desktop/package.json | jq '.dependencies.react'
# Resultado: "^18.2.0"
```

#### ARQUIVO 2: tsconfig.json
```bash
# Validar strict
cat apps/desktop/tsconfig.json | jq '.compilerOptions.strict'
# Resultado: true

# Validar paths
cat apps/desktop/tsconfig.json | jq '.compilerOptions.paths'
# Resultado: { "@shared/*": ["../../packages/shared/*"] }

# Validar baseUrl
cat apps/desktop/tsconfig.json | jq '.compilerOptions.baseUrl'
# Resultado: "."
```

#### ARQUIVO 3: main.ts
```bash
# Validar contextIsolation
grep "contextIsolation: true" apps/desktop/src/main.ts
# Resultado: contextIsolation: true,

# Validar preload
grep "preload" apps/desktop/src/main.ts
# Resultado: preload: path.join(__dirname, 'preload.js'),

# Validar IPC
grep "ipcMain.handle" apps/desktop/src/main.ts
# Resultado: Deve ter 3 handlers
```

#### ARQUIVO 4: preload.ts
```bash
# Validar contextBridge
grep "contextBridge.exposeInMainWorld" apps/desktop/src/preload.ts
# Resultado: contextBridge.exposeInMainWorld('electron', {

# Validar métodos
grep -c "ipcRenderer.invoke" apps/desktop/src/preload.ts
# Resultado: 3 (minimize, maximize, close)
```

#### ARQUIVO 5: index.tsx
```bash
# Validar React import
grep "import React" apps/desktop/src/renderer/index.tsx
# Resultado: import React from 'react';

# Validar ReactDOM
grep "ReactDOM.createRoot" apps/desktop/src/renderer/index.tsx
# Resultado: ReactDOM.createRoot(root).render(
```

#### ARQUIVO 6: App.tsx
```bash
# Validar export
grep "export default function App" apps/desktop/src/renderer/App.tsx
# Resultado: export default function App() {

# Validar CSS import
grep "import.*App.css" apps/desktop/src/renderer/App.tsx
# Resultado: import './App.css';
```

#### ARQUIVO 7: App.css
```bash
# Validar classe app
grep "^\.app {" apps/desktop/src/renderer/App.css
# Resultado: .app {

# Validar classe app-header
grep "^\.app-header {" apps/desktop/src/renderer/App.css
# Resultado: .app-header {
```

#### ARQUIVO 8: index.html
```bash
# Validar root
grep 'id="root"' apps/desktop/src/renderer/index.html
# Resultado: <div id="root"></div>

# Validar script
grep 'type="module"' apps/desktop/src/renderer/index.html
# Resultado: <script type="module" src="/index.tsx"></script>
```

#### ARQUIVO 9: vite.config.ts
```bash
# Validar defineConfig
grep "defineConfig" vite.config.ts
# Resultado: export default defineConfig({

# Validar alias
grep "@shared" vite.config.ts
# Resultado: '@shared': path.resolve(__dirname, './packages/shared'),

# Validar porta
grep "port: 5173" vite.config.ts
# Resultado: port: 5173,
```

#### ARQUIVO 10: index.ts (types)
```bash
# Validar AppConfig
grep "export interface AppConfig" packages/shared/types/index.ts
# Resultado: export interface AppConfig {

# Validar IpcChannels
grep "export interface IpcChannels" packages/shared/types/index.ts
# Resultado: export interface IpcChannels {

# Validar WindowControls
grep "export interface WindowControls" packages/shared/types/index.ts
# Resultado: export interface WindowControls {
```

#### ARQUIVO 11: .env.example
```bash
# Validar conteúdo
cat .env.example
# Resultado:
# NODE_ENV=development
# VITE_APP_TITLE=Orchestra
# VITE_APP_VERSION=0.1.0
```

---

## 🚨 VALIDAÇÕES CRÍTICAS

### Security Check
```bash
# Verificar contextIsolation
grep -r "contextIsolation: true" apps/desktop/src/main.ts
# DEVE encontrar

# Verificar nodeIntegration desativado
grep -r "nodeIntegration: false" apps/desktop/src/main.ts
# DEVE encontrar
```

### Type Safety Check
```bash
# Compilar TypeScript
cd apps/desktop
npm run build
# DEVE sair com exit code 0

# Verificar tipos
npx tsc --noEmit
# DEVE sair com exit code 0
```

### Dependency Check
```bash
# Listar dependências instaladas
npm list --depth=0
# DEVE incluir:
# react@18.2.0
# react-dom@18.2.0
# vite@latest
# typescript@5.0.0
# electron@latest
```

---

## 📋 CHECKLIST DE CRIAÇÃO

```
Fase 2 - JSONs:
[ ] package.json criado
[ ] tsconfig.json criado
[ ] JSON parsing válido

Fase 3 - npm install:
[ ] npm install sucesso
[ ] node_modules criado
[ ] Sem conflitos de versão

Fase 4 - Código Fonte:
[ ] main.ts criado
[ ] preload.ts criado
[ ] index.tsx criado
[ ] App.tsx criado
[ ] App.css criado
[ ] index.html criado
[ ] Nenhum syntax error visível

Fase 5 - Root Config:
[ ] vite.config.ts criado
[ ] packages/shared/types/index.ts criado
[ ] .env.example criado

Fase 6 - Compilação:
[ ] npm run build executou
[ ] dist/ gerado com sucesso
[ ] Sem erros TypeScript
[ ] Sem warnings críticos
```

---

## 🎯 CRITÉRIOS DE ACEITE FINAL

| Critério | Validação | Status |
|----------|-----------|--------|
| Compilação sem erros | `npm run build` exit 0 | ⏳ |
| Estrutura completa | Todos 11 arquivos existem | ⏳ |
| Dependências corretas | `npm list` mostra versões | ⏳ |
| TypeScript strict | `npx tsc --noEmit` exit 0 | ⏳ |
| Security | contextIsolation: true | ⏳ |
| Alias correto | `@shared` resolve em imports | ⏳ |
| Tipos exportados | 3 interfaces em types/index.ts | ⏳ |
| Sem warnings | Build output limpo | ⏳ |
| Nenhuma dependência extra | Apenas necessárias | ⏳ |
| JSON válido | package.json + tsconfig.json | ⏳ |

---

## 🔄 ORDEM EXATA DE EXECUÇÃO

```
1️⃣ mkdir -p apps/desktop/src/renderer
2️⃣ mkdir -p packages/shared/types
3️⃣ Write apps/desktop/package.json [ARQUIVO 1]
4️⃣ Write apps/desktop/tsconfig.json [ARQUIVO 2]
5️⃣ npm install (em apps/desktop)
6️⃣ Write apps/desktop/src/main.ts [ARQUIVO 3]
7️⃣ Write apps/desktop/src/preload.ts [ARQUIVO 4]
8️⃣ Write apps/desktop/src/renderer/index.tsx [ARQUIVO 5]
9️⃣ Write apps/desktop/src/renderer/App.tsx [ARQUIVO 6]
🔟 Write apps/desktop/src/renderer/App.css [ARQUIVO 7]
1️⃣1️⃣ Write apps/desktop/src/renderer/index.html [ARQUIVO 8]
1️⃣2️⃣ Write vite.config.ts [ARQUIVO 9]
1️⃣3️⃣ Write packages/shared/types/index.ts [ARQUIVO 10]
1️⃣4️⃣ Write .env.example [ARQUIVO 11]
1️⃣5️⃣ npm run build (em apps/desktop)
1️⃣6️⃣ Validação (em apps/desktop)
```

---

**Matriz criada por**: Orquestrador  
**Para uso por**: Antigravity (referência rápida)  
**Data**: 2026-12-02  
**Status**: ✅ Pronto
