# CONTEXTO DO PROJETO - Orchestra

## Informações Gerais

**Projeto**: Orchestra  
**Repositório**: https://github.com/andreborgezz/Orchestrador  
**Branch Ativo**: andreborgezz/Orchestrador  
**Tipo**: Desktop Application (Electron) + Backend Server  
**Data de Criação**: 2026-12-02  
**Status**: Fase Inicial (Scaffold)

---

## Arquitetura Planejada

### Stack Tecnológico

```
Frontend (Electron + React)
├── Electron 23+ (Desktop Runtime)
├── React 18+ (UI Framework)
├── TypeScript 5+ (Type Safety)
├── Vite (Bundler/Dev Server)
└── CSS Module

Backend (Node.js)
├── Express ou Fastify (API Framework)
├── TypeScript (Type Safety)
└── Shared Types (packages/shared)

Build & Deploy
├── Vite (Frontend bundling)
├── Electron Builder (App packaging)
└── npm Workspaces (Monorepo)
```

### Estrutura de Monorepo

```
Orchestrador/
├── apps/
│   ├── desktop/          # Electron App (React Frontend)
│   │   ├── src/
│   │   │   ├── main.ts         # Electron main process
│   │   │   ├── preload.ts      # Security bridge
│   │   │   └── renderer/       # React components
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── server/           # Backend Server (Node.js)
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
│
├── packages/
│   ├── shared/           # Shared Types & Utils
│   │   ├── types/
│   │   ├── utils/
│   │   └── package.json
│   │
│   └── ui/               # Reusable React Components
│       ├── components/
│       ├── package.json
│       └── tsconfig.json
│
├── .agents/              # Orchestration System
│   ├── agents/           # Agent definitions
│   ├── tasks/            # Task specifications
│   ├── templates/        # Project templates
│   ├── MEMORIA.md        # Project memory
│   ├── CONTEXTO.md       # This file
│   └── PLANO-TECNICO.md  # Technical plan
│
├── vite.config.ts        # Root Vite config
├── package.json          # Root npm workspace
├── .env.example          # Environment template
└── README.md             # Project documentation
```

---

## Decisões Arquitetônicas

### 1. Monorepo com npm Workspaces
- **Razão**: Compartilhar tipos entre frontend/backend
- **Benefício**: Single source of truth para interfaces
- **Risco**: Complexidade aumenta com múltiplos pacotes

### 2. TypeScript em Todo Projeto
- **Razão**: Type safety em aplicação crítica
- **Benefício**: Erros em tempo de compilação
- **Configuração**: strict mode ativado

### 3. Electron + React para Desktop
- **Razão**: UI moderna e cross-platform
- **Benefício**: Código compartilhável com web (futuro)
- **Padrão**: Context Isolation para segurança

### 4. IPC Communication
- **Razão**: Segurança Electron (preload scripts)
- **Padrão**: Tipado com interfaces em packages/shared
- **Implementação**: ipcMain handlers + ipcRenderer invokes

### 5. Vite como Bundler
- **Razão**: Performance, HMR rápido, suporte nativo TypeScript
- **Dev**: Servidor HTTP em localhost:5173
- **Prod**: Build otimizado com code splitting

---

## Fases de Desenvolvimento

### Fase 1: Scaffold (ATUAL - Task-01)
- ✅ Setup projeto Electron base
- ✅ React + TypeScript configurado
- ✅ Vite bundler funcional
- ⏳ HMR em desenvolvimento

### Fase 2: Backend Foundation (Task-02)
- Backend server Node.js
- API routes básicas
- Database connection
- Shared types entre app e server

### Fase 3: Communication (Task-03)
- IPC channels tipadas
- Request/response pattern
- Error handling
- Security validation

### Fase 4: State Management (Task-04)
- Redux ou Zustand
- Global state
- Persistence layer

### Fase 5: UI Components (Task-05)
- Component library
- Design system
- Theme support

### Fase 6: Integration (Task-06)
- Full end-to-end workflow
- Testing setup
- Build & packaging

---

## Padrões de Código

### Nomenclatura

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Pastas | kebab-case | `src/components/main-header` |
| Arquivos TS/JS | camelCase ou kebab-case | `useAppStore.ts`, `app-config.ts` |
| Classes | PascalCase | `BrowserWindow`, `AppContext` |
| Funções | camelCase | `createWindow()`, `fetchData()` |
| Constantes | UPPER_SNAKE_CASE | `MAX_WINDOW_WIDTH`, `API_TIMEOUT` |
| Interfaces | PascalCase (I prefix opcional) | `AppConfig`, `WindowControls` |
| Types | PascalCase | `AppState`, `UserRole` |

### Import/Export

```typescript
// ❌ Evitar
import * as types from '@shared/types';

// ✅ Preferir
import { AppConfig, IpcChannels } from '@shared/types';

// ✅ Aliasing (@shared)
import { AppConfig } from '@shared/types';
```

### Type Safety

```typescript
// ❌ Evitar
const data: any = {};

// ✅ Preferir
interface RequestData {
  id: string;
  timestamp: number;
}
const data: RequestData = { id: '', timestamp: 0 };
```

---

## Variáveis de Ambiente

### Desenvolvimento (.env)
```
NODE_ENV=development
VITE_APP_TITLE=Orchestra
VITE_APP_VERSION=0.1.0
ELECTRON_ENABLE_LOGGING=true
```

### Produção (.env.production)
```
NODE_ENV=production
VITE_APP_TITLE=Orchestra
VITE_APP_VERSION=0.1.0
```

---

## Dependências Críticas

### Desktop (apps/desktop)
- **electron**: 23+
- **react**: 18.2+
- **react-dom**: 18.2+
- **typescript**: 5.0+
- **vite**: 4.4+
- **@vitejs/plugin-react**: 4.0+

### Backend (apps/server)
- **express**: 4.18+
- **typescript**: 5.0+

### Compartilhado (packages/shared)
- Apenas tipos, sem dependências de runtime

---

## Segurança

### Electron Security Principles

1. **Context Isolation = true**
   - Separar contextos main/renderer
   - Proteger contra XSS

2. **Node Integration = false**
   - Negar acesso a node APIs no renderer
   - Usar preload scripts para bridge

3. **Preload Scripts**
   - Único ponto de acesso IPC
   - Validar todas as mensagens
   - Tipadas com TypeScript

### IPC Safety Pattern

```typescript
// main.ts
ipcMain.handle('action:do-something', async (event, payload) => {
  // Validar payload
  // Executar ação
  // Retornar resultado
});

// renderer (via preload)
const result = await window.electron.doSomething(payload);
```

---

## Workflow de Desenvolvimento

### Iniciar desenvolvimento
```bash
npm run dev
# Vite inicia em localhost:5173
# Electron carrega a URL dev
# DevTools abre automaticamente
```

### Build para produção
```bash
npm run build
# TypeScript compila
# Vite bundla
# Electron Builder empacota
```

### Adicionar feature
```bash
1. Criar branch: git checkout -b feature/nome
2. Implementar em Task no .agents/
3. Executor executa comandos
4. Orquestrador valida
5. Commit e PR
```

---

## Checklist de Configuração Inicial

- [ ] Repositório clonado
- [ ] Node.js 16+ instalado
- [ ] npm workspace configurado
- [ ] Dependências instaladas (npm install)
- [ ] Electron app inicia (npm run dev)
- [ ] React renderiza em janela
- [ ] DevTools acessa corretamente
- [ ] HMR funciona (editar App.tsx)
- [ ] TypeScript compila sem erros
- [ ] Alias @shared resolve

---

## Contatos & Referências

**Desenvolvedor Lead**: andreborgezz  
**Email**: andregustavoborgesgrubl@gmail.com  
**Repositório**: https://github.com/andreborgezz/Orchestrador

---

## Notas Futuras

- [ ] Implementar autoupdate do Electron
- [ ] Setup CI/CD pipeline
- [ ] Configurar linting (ESLint + Prettier)
- [ ] Implementar testes (Jest/Vitest)
- [ ] Código de assinatura do app
- [ ] Documentação de contribuição
