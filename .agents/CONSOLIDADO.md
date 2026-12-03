# PLANO CONSOLIDADO - Task-01: Scaffold Electron App

**Preparado por**: Orquestrador (Claude 3.7 Sonnet)  
**Para execução por**: Antigravity (agy)  
**Data**: 2026-12-02  
**Status**: ✅ PRONTO PARA COMEÇAR

---

## 🎯 RESUMO EXECUTIVO (5 MIN DE LEITURA)

### O QUÊ
Criar estrutura base de projeto Electron com React + TypeScript em padrão monorepo.

### POR QUÊ
Orchestra precisa de uma base arquitetônica sólida antes de adicionar funcionalidades. Esta task estabelece padrões de segurança e tipagem que toda a aplicação seguirá.

### COMO
6 fases de execução exacta, com 11 arquivos a criar. Total: 15-20 minutos.

### RESULTADO
Aplicação desktop funcional que renderiza componente React simples, com tipagens compartilhadas e setup de desenvolvimento com HMR.

---

## 📊 FASES DE EXECUÇÃO

### FASE 1: Preparação de Diretórios (2 min)
```bash
# Executar na raiz: C:\Users\andre\orca\workspaces\Orchestra\Orchestrador

mkdir -p apps\desktop\src\renderer
mkdir -p packages\shared\types
```

**Esperado**: Estrutura de diretórios criada.

---

### FASE 2: Criação de Configurações (3 min)

#### 2.1 Criar `apps/desktop/package.json`
**Responsabilidades**:
- Dependências: react@18.2.0, react-dom@18.2.0
- DevDependencies: typescript@5.0.0, vite, electron, @vitejs/plugin-react
- Scripts: dev (vite), build (tsc && vite build), start, electron

**Validação**:
```bash
cat apps/desktop/package.json | jq '.name'
# Resultado: "orchestra-desktop"
```

#### 2.2 Criar `apps/desktop/tsconfig.json`
**Responsabilidades**:
- target: ES2020
- module: ESNext
- strict: true
- Alias: `@shared` → `../../packages/shared/*`
- include: ["src"]

**Validação**:
```bash
grep "@shared" apps/desktop/tsconfig.json
# Deve encontrar o alias
```

---

### FASE 3: Instalação de Dependências (8 min)

```bash
cd apps\desktop

# 3.1 Instalar produção
npm install react@18.2.0 react-dom@18.2.0

# 3.2 Instalar desenvolvimento
npm install --save-dev ^
  typescript@5.0.0 ^
  vite@latest ^
  electron@latest ^
  electron-builder@latest ^
  @vitejs/plugin-react@latest ^
  @types/react@18.0.0 ^
  @types/react-dom@18.0.0 ^
  electron-is-dev

# 3.3 Validar
npm list react electron typescript vite
npm list --depth=0

cd ..\..
```

**Esperado**: 
- ✅ Todas dependências instaladas
- ✅ node_modules/ criado
- ✅ package-lock.json gerado
- ✅ Sem conflitos

---

### FASE 4: Criação de Arquivos Fonte (4 min)

#### 4.1 Criar `apps/desktop/src/main.ts`
**Responsabilidades Críticas**:
- Inicializar Electron app
- Criar BrowserWindow com 1200x800
- **CRÍTICO**: contextIsolation: true
- **CRÍTICO**: nodeIntegration: false
- Preload: path.join(__dirname, 'preload.js')
- Dev: carregar http://localhost:5173
- Prod: carregar index.html local
- Registrar IPC handlers: window:minimize, maximize, close

**Validação**:
```bash
grep "contextIsolation: true" apps/desktop/src/main.ts
# DEVE encontrar
grep "nodeIntegration: false" apps/desktop/src/main.ts
# DEVE encontrar
```

#### 4.2 Criar `apps/desktop/src/preload.ts`
**Responsabilidades Críticas**:
- Usar contextBridge.exposeInMainWorld('electron', {...})
- Expor métodos: minimize(), maximize(), close()
- Cada método usa ipcRenderer.invoke()
- Declarar tipos globais no Window

**Validação**:
```bash
grep "contextBridge.exposeInMainWorld" apps/desktop/src/preload.ts
# DEVE encontrar
grep -c "ipcRenderer.invoke" apps/desktop/src/preload.ts
# DEVE retornar 3
```

#### 4.3 Criar `apps/desktop/src/renderer/index.tsx`
**Responsabilidades**:
- Importar React, ReactDOM, App component
- Encontrar elemento #root no DOM
- Renderizar App dentro de React.StrictMode
- Usar ReactDOM.createRoot() (React 18 syntax)

**Validação**:
```bash
grep "ReactDOM.createRoot" apps/desktop/src/renderer/index.tsx
# DEVE encontrar
```

#### 4.4 Criar `apps/desktop/src/renderer/App.tsx`
**Responsabilidades**:
- Componente React funcional
- Renderizar header com "Orchestra" título
- Renderizar main com mensagem de boas-vindas
- Importar App.css

**Validação**:
```bash
grep "export default function App" apps/desktop/src/renderer/App.tsx
# DEVE encontrar
```

#### 4.5 Criar `apps/desktop/src/renderer/App.css`
**Responsabilidades**:
- Reset CSS global (margin:0, padding:0)
- Estilo .app (flex, 100vh)
- Estilo .app-header (background escuro)
- Estilo main (flex center)

**Validação**:
```bash
grep "^\.app {" apps/desktop/src/renderer/App.css
# DEVE encontrar
grep "^\.app-header {" apps/desktop/src/renderer/App.css
# DEVE encontrar
```

#### 4.6 Criar `apps/desktop/src/renderer/index.html`
**Responsabilidades**:
- HTML5 structure
- Meta charset UTF-8
- Meta viewport mobile
- Title: "Orchestra"
- Elemento <div id="root"></div>
- Script: type="module" src="/index.tsx"

**Validação**:
```bash
grep 'id="root"' apps/desktop/src/renderer/index.html
# DEVE encontrar
grep 'type="module"' apps/desktop/src/renderer/index.html
# DEVE encontrar
```

---

### FASE 5: Configuração Root (2 min)

#### 5.1 Criar `vite.config.ts`
**Responsabilidades**:
- defineConfig() chamado
- Plugin React habilitado
- Alias: `@shared` → `./packages/shared`
- Dev server porta 5173
- Build output: apps/desktop/dist
- emptyOutDir: true

**Validação**:
```bash
grep "defineConfig" vite.config.ts
grep "@shared" vite.config.ts
grep "port: 5173" vite.config.ts
# Todos DEVEM encontrar
```

#### 5.2 Criar `packages/shared/types/index.ts`
**Responsabilidades**:
- Interface AppConfig: isDev, isTest, appVersion
- Interface IpcChannels: window:minimize, maximize, close
- Interface WindowControls: métodos Promise

**Validação**:
```bash
grep "export interface AppConfig" packages/shared/types/index.ts
grep "export interface IpcChannels" packages/shared/types/index.ts
grep "export interface WindowControls" packages/shared/types/index.ts
# Todos DEVEM encontrar
```

#### 5.3 Criar `.env.example`
**Conteúdo Exato**:
```
NODE_ENV=development
VITE_APP_TITLE=Orchestra
VITE_APP_VERSION=0.1.0
```

**Validação**:
```bash
cat .env.example | grep NODE_ENV
# Resultado: NODE_ENV=development
```

---

### FASE 6: Compilação & Validação (2 min)

```bash
cd apps\desktop

# 6.1 Compilar TypeScript
npm run build

# 6.2 Verificar compilação
npx tsc --noEmit

# 6.3 Listar output
dir dist

# 6.4 Validar dependências
npm list --depth=0

# 6.5 Voltar à raiz
cd ..\..
```

**Esperado**:
- ✅ Sem erros TypeScript
- ✅ Pasta dist/ criada
- ✅ Arquivos .js gerados
- ✅ Exit code 0

---

## ✅ CRITÉRIOS DE ACEITE FINAIS

Marcar ✅ quando cada critério for atendido:

### Estrutura
- [ ] Todos 11 arquivos existem nos caminhos correctos
- [ ] Pastas aninhadas criadas correctamente
- [ ] Nenhuma pasta vazia (excepto se esperado)

### Compilação
- [ ] `npm run build` completa sem erros
- [ ] `npx tsc --noEmit` retorna exit code 0
- [ ] Pasta `dist/` contém arquivos .js

### Dependências
- [ ] React 18.2.0+ instalado
- [ ] TypeScript 5.0.0+ instalado
- [ ] Vite instalado
- [ ] Electron instalado
- [ ] Sem conflitos de versão

### Segurança
- [ ] main.ts tem `contextIsolation: true`
- [ ] main.ts tem `nodeIntegration: false`
- [ ] preload.ts usa contextBridge
- [ ] Nenhuma vulnerabilidade óbvia

### TypeScript
- [ ] Sem erros de tipo
- [ ] Sem warnings de tipo
- [ ] Alias @shared resolve correctamente
- [ ] Strict mode ativado

### Configuração
- [ ] tsconfig.json válido
- [ ] package.json válido
- [ ] vite.config.ts válido
- [ ] .env.example válido

### Tipos
- [ ] types/index.ts exporta 3 interfaces
- [ ] Importação de tipos funciona
- [ ] Sem erros de circularidade

### Sem Erros
- [ ] Nenhum erro crítico visível
- [ ] Nenhum warning de segurança
- [ ] Sem dependências faltantes

---

## 🔄 ORDEM EXATA DE EXECUÇÃO

```
1. mkdir -p apps\desktop\src\renderer
2. mkdir -p packages\shared\types
   
3. Write apps/desktop/package.json
4. Write apps/desktop/tsconfig.json
5. npm install (apps/desktop)
   
6. Write apps/desktop/src/main.ts
7. Write apps/desktop/src/preload.ts
8. Write apps/desktop/src/renderer/index.tsx
9. Write apps/desktop/src/renderer/App.tsx
10. Write apps/desktop/src/renderer/App.css
11. Write apps/desktop/src/renderer/index.html
    
12. Write vite.config.ts (raiz)
13. Write packages/shared/types/index.ts
14. Write .env.example (raiz)
    
15. npm run build (apps/desktop)
16. Validações
```

---

## 📚 DOCUMENTAÇÃO RELACIONADA

| Documento | Uso | Tempo |
|-----------|-----|-------|
| START.md | Começar aqui | 2 min |
| INSTRUCOES-ANTIGRAVITY.md | Checklist passo-a-passo | 10 min |
| PLANO-TECNICO.md | Detalhes técnicos completos | 20 min |
| MATRIZ-ARQUIVOS.md | Referência rápida | 5 min |
| RESUMO-EXECUTIVO.md | Visão geral | 5 min |
| CONTEXTO.md | Arquitetura projeto | 10 min |
| MEMORIA.md | Estado projeto | 5 min |
| INDEX.md | Navegação central | 5 min |

---

## ⚠️ PONTOS CRÍTICOS

### NUNCA
- ❌ contextIsolation: false
- ❌ nodeIntegration: true
- ❌ Sem preload script
- ❌ `any` type em TypeScript
- ❌ Sem validação IPC

### SEMPRE
- ✅ contextIsolation: true
- ✅ nodeIntegration: false
- ✅ Preload script tipado
- ✅ strict: true em tsconfig
- ✅ Validar payload IPC

---

## 🛠️ TROUBLESHOOTING RÁPIDO

| Problema | Solução |
|----------|---------|
| npm install falha | Limpar cache: `npm cache clean --force` |
| TypeScript error | Recompilar: `rm -r dist && npm run build` |
| Alias não resolve | Verificar tsconfig.json paths |
| Electron não inicia | Verificar dist/main.js existe |
| Porta 5173 em uso | Mudar port em vite.config.ts |

---

## 📊 RESUMO DE RECURSOS

### Arquivos a Criar: 11
- 2 JSON (package.json, tsconfig.json)
- 4 TypeScript (main.ts, preload.ts, vite.config.ts, index.ts)
- 2 React/TypeScript (index.tsx, App.tsx)
- 1 CSS (App.css)
- 1 HTML (index.html)
- 1 Texto (.env.example)

### Pastas a Criar: 2
- apps/desktop/src/renderer
- packages/shared/types

### Tempo Total: 15-20 minutos
- Fase 1: 2 min
- Fase 2: 3 min
- Fase 3: 8 min
- Fase 4: 4 min
- Fase 5: 2 min
- Fase 6: 2 min

### Dependências: 15
- 2 produção (react, react-dom)
- 13 desenvolvimento

---

## 🎯 RESULTADO FINAL

Após completo:

```
✅ Electron app funciona
✅ React renderiza em janela
✅ DevTools acessível
✅ HMR funciona
✅ TypeScript compila
✅ Tipos compartilhados funcionam
✅ Nenhum erro crítico
✅ Monorepo estruturado
✅ Padrões de segurança estabelecidos
✅ Pronto para Task-02
```

---

## 🚀 PRÓXIMOS PASSOS

### Imediatamente Após Aceite
1. Desbloquear Task-02: Backend Server
2. Configurar Express server
3. Implementar tipos compartilhados no backend

### Semana Seguinte
1. Task-03: IPC Communication
2. Task-04: State Management
3. Task-05: UI Components

---

## ✨ CARACTERÍSTICAS IMPLEMENTADAS

✅ **Segurança Electron**: Context isolation ativado  
✅ **TypeScript Puro**: Strict mode em todo projeto  
✅ **Monorepo**: Estrutura compartilhada de tipos  
✅ **HMR**: Hot reload em desenvolvimento  
✅ **Build Moderno**: Vite como bundler  
✅ **React 18**: Hooks e funcional components  
✅ **IPC Tipado**: Comunicação segura main/renderer  

---

## 📍 COMEÇAR AGORA

**Próximo passo**: Abrir `INSTRUCOES-ANTIGRAVITY.md`

**Tempo até conclusão**: 15-20 minutos

**Status**: ✅ PRONTO PARA COMEÇAR

---

*Plano consolidado por Orquestrador - 2026-12-02*
