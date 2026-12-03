# INSTRUÇÕES PARA EXECUTOR - Antigravity (agy)

**Task**: Task-01 - Scaffold Electron App  
**Prioridade**: 🔴 ALTA  
**Tempo Estimado**: 15-20 minutos  
**Data**: 2026-12-02

---

## 🎯 MISSÃO

Implementar estrutura base de projeto Electron com React + TypeScript. Resultado: aplicação desktop funcional renderizando componente React, com tipagens compartilhadas e setup de desenvolvimento com HMR.

---

## 📋 CHECKLIST DE EXECUÇÃO

### FASE 1: Preparação de Diretórios ⏱️ 2 min

- [ ] **Executar na raiz** `C:\Users\andre\orca\workspaces\Orchestra\Orchestrador`

```powershell
# Criar estrutura de pastas
mkdir -p apps\desktop\src\renderer
mkdir -p packages\shared\types

# Verificar
dir apps
dir packages
```

**Esperado**: Pastas criadas, estrutura visível no Explorer.

---

### FASE 2: Criar Configurações ⏱️ 3 min

Usar `Write` tool com arquivos **exatamente nesta ordem**:

#### 2.1 `apps/desktop/package.json`
- [ ] Criar arquivo com dependências base
- [ ] Incluir scripts: dev, build, start
- [ ] React 18.2+, TypeScript 5.0+

```
Validação: cat apps/desktop/package.json | grep "react"
```

#### 2.2 `apps/desktop/tsconfig.json`
- [ ] Criar arquivo TypeScript config
- [ ] Ativar **strict: true**
- [ ] Alias: `@shared` → `../../packages/shared/*`

```
Validação: cat apps/desktop/tsconfig.json | grep "@shared"
```

---

### FASE 3: Instalar Dependências ⏱️ 8 min

- [ ] Navegar: `cd apps\desktop`

```powershell
# 3.1 Produção
npm install react@18.2.0 react-dom@18.2.0

# 3.2 Desenvolvimento
npm install --save-dev ^
  typescript@5.0.0 ^
  vite@latest ^
  electron@latest ^
  electron-builder@latest ^
  @vitejs/plugin-react@latest ^
  @types/react@18.0.0 ^
  @types/react-dom@18.0.0 ^
  electron-is-dev

# 3.3 Verificar
npm list react electron typescript vite
npm list --depth=0

# 3.4 Voltar à raiz
cd ..\..
```

**Esperado**: 
- Todas dependências instaladas ✅
- `node_modules/` criado
- Nenhum erro de conflito

---

### FASE 4: Criar Arquivos Fonte ⏱️ 4 min

Usar `Write` tool **em ordem** para:

#### 4.1 Main Process
- [ ] `apps/desktop/src/main.ts` (ARQUIVO 3)

**Validações**:
- contextIsolation: true ✅
- nodeIntegration: false ✅
- preload: path.join(__dirname, 'preload.js') ✅

#### 4.2 Preload Script
- [ ] `apps/desktop/src/preload.ts` (ARQUIVO 4)

**Validações**:
- contextBridge.exposeInMainWorld() ✅
- Métodos: minimize, maximize, close ✅
- Interface Window declarada ✅

#### 4.3 React Entry
- [ ] `apps/desktop/src/renderer/index.tsx` (ARQUIVO 5)

**Validações**:
- ReactDOM.createRoot() ✅
- React.StrictMode ✅

#### 4.4 Componente Raiz
- [ ] `apps/desktop/src/renderer/App.tsx` (ARQUIVO 6)

**Validações**:
- Export default function ✅
- Renderiza header + main ✅

#### 4.5 Estilos
- [ ] `apps/desktop/src/renderer/App.css` (ARQUIVO 7)

**Validações**:
- CSS válido ✅
- Classes: .app, .app-header ✅

#### 4.6 HTML Root
- [ ] `apps/desktop/src/renderer/index.html` (ARQUIVO 8)

**Validações**:
- id="root" presente ✅
- Script type="module" correto ✅

---

### FASE 5: Configuração Root ⏱️ 2 min

#### 5.1 Vite Config
- [ ] `vite.config.ts` (ARQUIVO 9)

**Validações**:
- Plugin React ativado ✅
- Alias @shared correto ✅
- Porta 5173 ✅

#### 5.2 Tipos Compartilhados
- [ ] `packages/shared/types/index.ts` (ARQUIVO 10)

**Validações**:
- AppConfig interface ✅
- IpcChannels interface ✅
- WindowControls interface ✅

#### 5.3 Variáveis Ambiente
- [ ] `.env.example` (ARQUIVO 11)

**Conteúdo mínimo**:
```
NODE_ENV=development
VITE_APP_TITLE=Orchestra
VITE_APP_VERSION=0.1.0
```

---

### FASE 6: Compilação & Validação ⏱️ 2 min

```powershell
# 6.1 Navegar
cd apps\desktop

# 6.2 Compilar TypeScript
npm run build

# 6.3 Verificar output
dir dist

# 6.4 Validar tipos
npx tsc --noEmit

# 6.5 Voltar
cd ..\..
```

**Esperado**:
- ✅ Sem erros TypeScript
- ✅ Pasta `dist/` criada
- ✅ Arquivos `.js` em `dist/`

---

## 🔍 VALIDAÇÕES CRÍTICAS

Após completar todas as fases, executar:

### 1. Estrutura de Pastas
```powershell
# Verificar existência de todos os arquivos
Test-Path apps\desktop\src\main.ts
Test-Path apps\desktop\src\preload.ts
Test-Path apps\desktop\src\renderer\App.tsx
Test-Path packages\shared\types\index.ts
Test-Path vite.config.ts
```

**Resultado esperado**: Todos retornam `True`

---

### 2. Dependências Instaladas
```powershell
cd apps\desktop
npm list react react-dom typescript vite electron --depth=0
```

**Resultado esperado**: Versões corretas sem erros

---

### 3. Compilação TypeScript
```powershell
cd apps\desktop
npm run build
```

**Resultado esperado**: 
```
> orchestra-desktop@0.1.0 build
> tsc && vite build

✓ built in Xs
```

---

### 4. Verificar Alias
```powershell
# Grep em arquivos para imports @shared
Get-Content apps\desktop\src\main.ts | Select-String "@shared"
```

**Resultado esperado**: Nenhuma linha (alias não é usado em main.ts, isso é ok)

---

### 5. Validar JSON
```powershell
# Verificar se package.json é JSON válido
(Get-Content apps\desktop\package.json | ConvertFrom-Json).name
```

**Resultado esperado**: `orchestra-desktop`

---

## ⚠️ PONTOS CRÍTICOS

### Segurança Electron
- **NUNCA** colocar `contextIsolation: false`
- **NUNCA** colocar `nodeIntegration: true`
- **SEMPRE** usar preload script para IPC

### TypeScript
- Alias `@shared` DEVE apontar para `../../packages/shared`
- Strict mode DEVE estar ativo (strict: true)
- Sem `any` type permitido

### Build
- Vite output: `apps/desktop/dist`
- Dev server: `localhost:5173`
- Port não pode entrar em conflito

### Dependências
- React >= 18.0
- TypeScript >= 5.0
- Vite >= 4.4
- Electron >= 23

---

## 📊 MATRIZ DE ARQUIVOS

| Nº | Arquivo | Localização | Tipo | Status |
|----|---------|-------------|------|--------|
| 1 | package.json | apps/desktop/ | JSON | ⏳ |
| 2 | tsconfig.json | apps/desktop/ | JSON | ⏳ |
| 3 | main.ts | apps/desktop/src/ | TS | ⏳ |
| 4 | preload.ts | apps/desktop/src/ | TS | ⏳ |
| 5 | index.tsx | apps/desktop/src/renderer/ | TSX | ⏳ |
| 6 | App.tsx | apps/desktop/src/renderer/ | TSX | ⏳ |
| 7 | App.css | apps/desktop/src/renderer/ | CSS | ⏳ |
| 8 | index.html | apps/desktop/src/renderer/ | HTML | ⏳ |
| 9 | vite.config.ts | (raiz) | TS | ⏳ |
| 10 | index.ts | packages/shared/types/ | TS | ⏳ |
| 11 | .env.example | (raiz) | TXT | ⏳ |

---

## 🚀 PRÓXIMAS AÇÕES (Após Aceite)

1. **Validar com Orquestrador**
   - Revisar todos os arquivos criados
   - Verificar se compilação sucedeu
   - Atualizar status em `.agents/MEMORIA.md`

2. **Marcar Task Como Concluída**
   - Preencher criterios de aceite
   - Documentar tempo total
   - Desbloquear Task-02

3. **Preparar Task-02: Backend Server**
   - Setup Express server
   - Configurar tipos compartilhados
   - Database connection

---

## 📞 SUPORTE

**Documentação Detalhada**: `.agents/PLANO-TECNICO.md`  
**Contexto do Projeto**: `.agents/CONTEXTO.md`  
**Task Original**: `.agents/tasks/task-01-scaffold-electron.md`

---

## ✅ CHECKLIST FINAL

Marcar quando completar cada fase:

```
FASE 1 - Preparação: [ ] ✅
FASE 2 - Configuração: [ ] ✅
FASE 3 - Dependências: [ ] ✅
FASE 4 - Arquivos Fonte: [ ] ✅
FASE 5 - Root Config: [ ] ✅
FASE 6 - Compilação: [ ] ✅

VALIDAÇÕES:
- [ ] Estrutura de pastas ✅
- [ ] Dependências instaladas ✅
- [ ] TypeScript compila ✅
- [ ] Sem erros críticos ✅

PRONTO PARA ACEITE: [ ] ✅
```

---

**Tempo Total Estimado**: 15-20 minutos

Começar agora! 🚀
