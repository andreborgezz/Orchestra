# PLANO TÉCNICO DETALHADO - Task-01: Scaffold Electron App

**Data**: 2026-12-02  
**Responsável**: Antigravity (agy)  
**Status**: Pronto para Execução  
**Tempo Estimado**: 15-20 minutos

---

## 📋 RESUMO EXECUTIVO

Implementar estrutura base de projeto Electron com React + TypeScript em monorepo. Resultado final: aplicação desktop funcional que renderiza componente React simples, com tipagens compartilhadas e setup de desenvolvimento com HMR.

---

## 🏗️ ARQUITETURA DO PROJETO

### Estrutura de Diretórios Esperada
```
Orchestrador/ (raiz git)
├── apps/
│   └── desktop/
│       ├── src/
│       │   ├── main.ts              [ARQUIVO 3]
│       │   ├── preload.ts           [ARQUIVO 4]
│       │   └── renderer/
│       │       ├── index.tsx        [ARQUIVO 5]
│       │       ├── index.html       [ARQUIVO 8]
│       │       ├── App.tsx          [ARQUIVO 6]
│       │       └── App.css          [ARQUIVO 7]
│       ├── package.json             [ARQUIVO 1]
│       └── tsconfig.json            [ARQUIVO 2]
├── packages/
│   └── shared/
│       └── types/
│           └── index.ts             [ARQUIVO 10]
├── vite.config.ts                   [ARQUIVO 9]
└── .env.example                     [ARQUIVO 11]
```

---

## 💻 COMANDOS DE TERMINAL (ORDEM EXATA)

### Fase 1: Preparação de Diretórios

```bash
# Executar na raiz do repositório (C:\Users\andre\orca\workspaces\Orchestra\Orchestrador)

# 1.1 Criar estrutura de pastas para Electron app
mkdir -p apps\desktop\src\renderer

# 1.2 Criar estrutura de tipos compartilhados
mkdir -p packages\shared\types

# Verificação
dir /s apps
dir /s packages
```

**Esperado**: Estrutura criada sem erros, diretórios vazios visíveis em explorer.

---

### Fase 2: Criação de Arquivos de Configuração

**Nota**: Usar `Write` tool para cada arquivo. ORDEM IMPORTA.

```bash
# 2.1 Criar apps/desktop/package.json
# [Usar Write tool com conteúdo ARQUIVO 1]

# 2.2 Criar apps/desktop/tsconfig.json
# [Usar Write tool com conteúdo ARQUIVO 2]

# Verificação
cd apps\desktop
type package.json | head -5
type tsconfig.json | head -5
cd ..\..
```

**Esperado**: Arquivos JSON válidos, sem erros de formatação.

---

### Fase 3: Instalação de Dependências

```bash
# 3.1 Navegar ao diretório do desktop app
cd apps\desktop

# 3.2 Instalar dependências de produção
npm install react@18.2.0 react-dom@18.2.0

# 3.3 Instalar dependências de desenvolvimento (tipos, bundler, etc)
npm install --save-dev ^
  typescript@5.0.0 ^
  vite@latest ^
  electron@latest ^
  electron-builder@latest ^
  @vitejs/plugin-react@latest ^
  @types/react@18.0.0 ^
  @types/react-dom@18.0.0

# 3.4 Instalar suporte Electron em desenvolvimento
npm install --save-dev electron-is-dev

# Verificação
npm list react electron typescript
npm list --depth=0
cd ..\..
```

**Esperado**: 
- Todas dependências instaladas sem erros
- `node_modules/` criado em `apps/desktop`
- `package-lock.json` gerado
- Sem conflitos de versão

---

### Fase 4: Criação de Arquivos Fonte

**Ordem Crítica**: Seguir numeração ARQUIVO 3-11

```bash
# 4.1 Criar arquivo principal do Electron
# [Usar Write tool: ARQUIVO 3 -> apps/desktop/src/main.ts]

# 4.2 Criar preload script (segurança)
# [Usar Write tool: ARQUIVO 4 -> apps/desktop/src/preload.ts]

# 4.3 Criar entrada React
# [Usar Write tool: ARQUIVO 5 -> apps/desktop/src/renderer/index.tsx]

# 4.4 Criar componente raiz
# [Usar Write tool: ARQUIVO 6 -> apps/desktop/src/renderer/App.tsx]

# 4.5 Criar estilos CSS
# [Usar Write tool: ARQUIVO 7 -> apps/desktop/src/renderer/App.css]

# 4.6 Criar HTML entry point
# [Usar Write tool: ARQUIVO 8 -> apps/desktop/src/renderer/index.html]

# Verificação
dir /s apps\desktop\src
type apps\desktop\src\main.ts | head -10
```

**Esperado**: Todos 6 arquivos criados em estrutura correta, sem erros de sintaxe.

---

### Fase 5: Configuração Root

```bash
# 5.1 Criar vite config na raiz
# [Usar Write tool: ARQUIVO 9 -> vite.config.ts]

# 5.2 Criar tipos compartilhados
# [Usar Write tool: ARQUIVO 10 -> packages/shared/types/index.ts]

# 5.3 Criar arquivo de variáveis de ambiente
# [Usar Write tool: ARQUIVO 11 -> .env.example]

# Verificação
type vite.config.ts | head -5
type packages\shared\types\index.ts | head -5
type .env.example
```

**Esperado**: Arquivos criados na raiz com conteúdo correto.

---

### Fase 6: Compilação e Validação

```bash
# 6.1 Navegar ao diretório do desktop app
cd apps\desktop

# 6.2 Compilar TypeScript (verificar sintaxe)
npm run build

# 6.3 Validar que não há erros críticos
# Output esperado: "dist/" gerado sem erros TS

# 6.4 Voltar à raiz
cd ..\..

# Verificação
dir apps\desktop\dist
```

**Esperado**: 
- TypeScript compila sem erros
- Pasta `dist/` criada
- Arquivos `.js` gerados a partir de `.ts`

---

## 📄 ESPECIFICAÇÃO DE ARQUIVOS

### ARQUIVO 1: `apps/desktop/package.json`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\package.json`

**Tipologia**: JSON válido

**Conteúdo**: 
- **name**: "orchestra-desktop" (sem espaços)
- **version**: "0.1.0"
- **main**: "dist/main.js" (pontos de entrada para Electron)
- **scripts.dev**: "vite" (dev server na porta 5173)
- **scripts.build**: "tsc && vite build" (compilar TS + bundler)
- **dependencies**: react, react-dom (18.2.0+)
- **devDependencies**: typescript, vite, electron, @vitejs/plugin-react, electron-builder

**Validações**:
- ✅ JSON válido (sem trailing commas)
- ✅ Versão do React >= 18.0
- ✅ Versão do TypeScript >= 5.0
- ✅ Electron sem versão fixa (latest)

---

### ARQUIVO 2: `apps/desktop/tsconfig.json`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\tsconfig.json`

**Tipologia**: JSON válido

**Conteúdo Crítico**:
- **target**: "ES2020"
- **module**: "ESNext"
- **jsx**: "react-jsx" (implícito com Vite)
- **strict**: true (tipo-segurança total)
- **baseUrl**: "."
- **paths**: "@shared/*" → "../../packages/shared/*" (alias de importação)
- **include**: ["src"] (apenas diretório src)
- **exclude**: ["dist", "node_modules"]

**Validações**:
- ✅ Paths aliases apontam para diretório correto
- ✅ Strict mode ativado
- ✅ JSX configurado

---

### ARQUIVO 3: `apps/desktop/src/main.ts`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\src\main.ts`

**Tipologia**: TypeScript (.ts)

**Responsabilidades**:
- Inicializar processo main do Electron
- Criar janela BrowserWindow com dimensões 1200x800
- Configurar webPreferences com **contextIsolation: true** (segurança)
- Apontar preload script: `path.join(__dirname, 'preload.js')`
- Dev mode: carregar `http://localhost:5173`
- Prod mode: carregar arquivo local `index.html`
- Registrar IPC handlers para window:minimize, window:maximize, window:close
- Abrir DevTools em desenvolvimento

**Validações**:
- ✅ contextIsolation = true
- ✅ nodeIntegration = false
- ✅ preload path resolva corretamente
- ✅ IPC handlers implementados

---

### ARQUIVO 4: `apps/desktop/src/preload.ts`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps/desktop/src/preload.ts`

**Tipologia**: TypeScript (.ts)

**Responsabilidades**:
- Usar `contextBridge` para expor APIs seguras ao renderer
- Expor objeto `electron` com métodos: minimize(), maximize(), close()
- Cada método usa `ipcRenderer.invoke()` para comunicar com main
- Declarar types globais no Window para TypeScript

**Validações**:
- ✅ contextBridge.exposeInMainWorld chamado
- ✅ Sem nodeIntegration
- ✅ Types declarados em interface Window

---

### ARQUIVO 5: `apps/desktop/src/renderer/index.tsx`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\src\renderer\index.tsx`

**Tipologia**: TypeScript React (.tsx)

**Responsabilidades**:
- Entry point do React
- Importar React, ReactDOM, App component
- Encontrar elemento #root no DOM
- Renderizar `<App />` dentro de `<React.StrictMode>`

**Validações**:
- ✅ ReactDOM.createRoot() chamado (React 18 syntax)
- ✅ StrictMode ativado
- ✅ Sem erros ao importar App

---

### ARQUIVO 6: `apps/desktop/src/renderer/App.tsx`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\src\renderer\App.tsx`

**Tipologia**: TypeScript React (.tsx)

**Responsabilidades**:
- Componente raiz da aplicação
- Renderizar estrutura básica: header + main
- Header contém: título "Orchestra" + subtítulo
- Main contém: mensagem de boas-vindas
- Importar `App.css` para estilos

**Validações**:
- ✅ Export default function App()
- ✅ CSS importado
- ✅ JSX válido

---

### ARQUIVO 7: `apps/desktop/src/renderer/App.css`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\src\renderer\App.css`

**Tipologia**: CSS

**Responsabilidades**:
- Reset CSS global (margin:0, padding:0)
- Estilo do container .app (flex, 100vh)
- Estilo do header .app-header (background escuro, texto branco)
- Estilo do main (flex center, responsive)

**Validações**:
- ✅ CSS válido (sem syntax errors)
- ✅ Classes correspondem aos nomes em App.tsx

---

### ARQUIVO 8: `apps/desktop/src/renderer/index.html`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\apps\desktop\src\renderer\index.html`

**Tipologia**: HTML5

**Responsabilidades**:
- Root HTML da aplicação
- Meta tags: charset UTF-8, viewport mobile
- Title: "Orchestra"
- Elemento <div id="root"></div> para React mount
- Script módulo: src="/index.tsx" (Vite resolverá)

**Validações**:
- ✅ HTML válido
- ✅ id="root" presente
- ✅ Script type="module" correto

---

### ARQUIVO 9: `vite.config.ts` (na raiz)

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\vite.config.ts`

**Tipologia**: TypeScript (.ts)

**Responsabilidades**:
- Configurar Vite como bundler
- Plugin React habilitado: `@vitejs/plugin-react`
- Alias: `@shared` → `./packages/shared`
- Dev server: porta 5173, strictPort false
- Build output: `apps/desktop/dist`
- Empty outDir: true

**Validações**:
- ✅ defineConfig() usado
- ✅ Alias @shared correto
- ✅ Porta configurada

---

### ARQUIVO 10: `packages/shared/types/index.ts`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\packages\shared\types\index.ts`

**Tipologia**: TypeScript (.ts)

**Responsabilidades**:
- Exportar `AppConfig` interface: isDev, isTest, appVersion
- Exportar `IpcChannels` interface: window:minimize, maximize, close
- Exportar `WindowControls` interface: métodos Promise para IPC

**Validações**:
- ✅ Interfaces exportadas com export
- ✅ Tipos corretos (string, boolean, void)
- ✅ Sem dependências externas

---

### ARQUIVO 11: `.env.example`

**Localização**: `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador\.env.example`

**Tipologia**: Texto simples

**Conteúdo**:
```
NODE_ENV=development
VITE_APP_TITLE=Orchestra
VITE_APP_VERSION=0.1.0
```

**Validações**:
- ✅ Formato KEY=VALUE
- ✅ Sem quebras de linha extras

---

## ✅ CRITÉRIOS DE ACEITE

Após completar todas as fases, validar:

### 1. Estrutura de Diretórios
```bash
# Executar na raiz
dir /s apps\desktop\src
dir /s packages\shared\types
dir vite.config.ts
```
**Esperado**: Todos os arquivos existem nos caminhos corretos.

---

### 2. Compilação TypeScript
```bash
cd apps\desktop
npm run build
```
**Esperado**: 
- ✅ Sem erros de compilação TypeScript
- ✅ Pasta `dist/` criada
- ✅ Arquivos `.js` em `dist/`

---

### 3. TypeScript Tipos
```bash
cd apps\desktop
npx tsc --noEmit  # Verificar tipos sem gerar arquivos
```
**Esperado**: Sem erros de tipo.

---

### 4. Verificação de Imports
```bash
cd apps\desktop
grep -r "@shared" src/
grep -r "import.*from.*shared" src/
```
**Esperado**: Alias `@shared` resolve corretamente em tsconfig.

---

### 5. Validação de Dependências
```bash
cd apps\desktop
npm list react electron typescript vite
```
**Esperado**: Versões corretas (React 18+, TypeScript 5+).

---

## 🔍 PONTOS CRÍTICOS DE ATENÇÃO

### ⚠️ Segurança Electron
- **contextIsolation DEVE SER TRUE** em main.ts
- Preload script DEVE ser compilado para .js antes de Electron rodar
- Node integration DEVE SER FALSE

### ⚠️ Tipagem
- Alias `@shared` em tsconfig.json DEVE apontar para `../../packages/shared`
- Interface Window DEVE ser declarada no preload.ts
- Sem `any` type (strict mode ativo)

### ⚠️ Build
- Scripts npm: dev deve rodar Vite, build deve compilar TS + bundler
- Output dir deve ser `apps/desktop/dist`
- Vite porta 5173 (padrão)

### ⚠️ Dependências
- electron-is-dev PODE SER necessário para diferenciar dev/prod
- Sem dependências conflitantes (React 18 com plugins corretos)

---

## 🎯 PRÓXIMAS FASES DESBLOQUEADAS

Após aceite desta task:

1. **Task-02**: Setup Backend Server (Node.js + Express)
   - Depende de: `packages/shared/types` estar funcional
   
2. **Task-03**: IPC Communication Bridge
   - Depende de: `apps/desktop/src/main.ts` e `preload.ts` compilarem

3. **Task-04**: State Management (Redux/Zustand)
   - Depende de: React app renderizar

---

## 📊 RESUMO TÉCNICO

| Componente | Responsabilidade | Validação |
|-----------|-----------------|-----------|
| main.ts | Inicializar Electron | Janela abre |
| preload.ts | Segurança IPC | contextBridge funciona |
| index.tsx | React mount | React renderiza |
| App.tsx | UI básica | Componente renderiza |
| App.css | Estilos | CSS aplica |
| index.html | DOM root | #root existe |
| vite.config.ts | Build setup | HMR funciona |
| types/index.ts | Tipagens compartilhadas | Imports resolvem |
| package.json | Dependências | npm install sucesso |
| tsconfig.json | Compilação TS | tsc sem erros |

---

**FIM DO PLANO TÉCNICO**

Próximo passo: Antigravity executar comandos Fase 1-6 e informar quando completar.
