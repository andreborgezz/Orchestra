# Task-01: Scaffold Electron App

## Objetivo
Criar a estrutura base do projeto Electron com setup de build, desenvolvimento e tipos TypeScript iniciais. Preparar o ambiente para a aplicação desktop do Orchestra.

## Arquivos Alvo
- `apps/desktop/package.json` - Configuração do app Electron
- `apps/desktop/tsconfig.json` - Configuração TypeScript
- `apps/desktop/src/main.ts` - Entry point do Electron main process
- `apps/desktop/src/preload.ts` - Bridge de segurança (preload script)
- `apps/desktop/src/renderer/index.tsx` - React entry point
- `apps/desktop/src/renderer/App.tsx` - Componente raiz
- `packages/shared/types/index.ts` - Tipos compartilhados
- `vite.config.ts` - Build configuration
- `.env.example` - Variáveis de ambiente

## Especificações Técnicas

### Dependências Base
```json
{
  "dependencies": {
    "electron": "^latest",
    "react": "^18.0",
    "react-dom": "^18.0"
  },
  "devDependencies": {
    "typescript": "^5.0",
    "vite": "^latest",
    "electron-builder": "^latest"
  }
}
```

### Tipagens Iniciais
```typescript
// IPC Channel Types
export interface IpcChannels {
  'app:ready': () => void;
  'window:minimize': () => void;
  'window:maximize': () => void;
  'window:close': () => void;
}

export interface AppConfig {
  isDev: boolean;
  isTest: boolean;
  appVersion: string;
}
```

### Validações
- ✅ TypeScript compila sem erros
- ✅ Vite bundler funciona
- ✅ Electron app inicia sem crashes
- ✅ React componentes renderizam
- ✅ IPC channels estão disponíveis
- ✅ Preload script carrega corretamente

## Critérios de Aceite
- [ ] Projeto compila sem warnings de TypeScript
- [ ] `npm run dev` inicia Electron app
- [ ] React App.tsx renderiza em janela
- [ ] Console sem erros críticos
- [ ] Estrutura de pastas segue padrão monorepo
- [ ] Tipagens compartilhadas exportam corretamente
- [ ] Vite HMR funciona em desenvolvimento

## Comandos para Executor (Antigravity)

```bash
# 1. Criar estrutura de diretórios
mkdir -p apps/desktop/src/renderer
mkdir -p packages/shared/types

# 2. Instalar dependências base (após criar package.json)
cd apps/desktop
npm install electron react react-dom
npm install -D typescript vite electron-builder @vitejs/plugin-react

# 3. Validações
npm run build  # Deve compilar sem erros
npm run dev    # Deve iniciar o app

# 4. Verificar estrutura
find . -name "*.ts" -o -name "*.tsx" | head -20
```

## Ficheiros a Criar

### 1. `apps/desktop/package.json`
```json
{
  "name": "orchestra-desktop",
  "version": "0.1.0",
  "description": "Orchestra Desktop Application",
  "main": "dist/main.js",
  "homepage": "./",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "electron": "electron .",
    "start": "npm run build && npm run electron"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "electron": "^latest",
    "electron-builder": "^latest",
    "typescript": "^5.0.0",
    "vite": "^latest"
  }
}
```

### 2. `apps/desktop/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "baseUrl": ".",
    "paths": {
      "@shared/*": ["../../packages/shared/*"]
    }
  },
  "include": ["src"],
  "exclude": ["dist", "node_modules"]
}
```

### 3. `apps/desktop/src/main.ts`
```typescript
import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import isDev from 'electron-is-dev';

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  const startUrl = isDev
    ? 'http://localhost:5173'
    : `file://${path.join(__dirname, '../renderer/index.html')}`;

  mainWindow.loadURL(startUrl);

  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Handlers
ipcMain.handle('window:minimize', () => mainWindow?.minimize());
ipcMain.handle('window:maximize', () => mainWindow?.maximize());
ipcMain.handle('window:close', () => mainWindow?.close());
```

### 4. `apps/desktop/src/preload.ts`
```typescript
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  minimize: () => ipcRenderer.invoke('window:minimize'),
  maximize: () => ipcRenderer.invoke('window:maximize'),
  close: () => ipcRenderer.invoke('window:close'),
});

declare global {
  interface Window {
    electron: {
      minimize: () => Promise<void>;
      maximize: () => Promise<void>;
      close: () => Promise<void>;
    };
  }
}
```

### 5. `apps/desktop/src/renderer/index.tsx`
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = document.getElementById('root');
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
```

### 6. `apps/desktop/src/renderer/App.tsx`
```typescript
import React from 'react';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Orchestra</h1>
        <p>Desktop Application</p>
      </header>
      <main>
        <p>Welcome to Orchestra Desktop App</p>
      </main>
    </div>
  );
}
```

### 7. `apps/desktop/src/renderer/App.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.app-header {
  background-color: #282c34;
  padding: 20px;
  color: white;
  text-align: center;
}

.app-header h1 {
  margin-bottom: 10px;
  font-size: 2.5rem;
}

main {
  flex: 1;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

main p {
  font-size: 1.2rem;
  color: #282c34;
}
```

### 8. `apps/desktop/src/renderer/index.html`
```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Orchestra</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/index.tsx"></script>
  </body>
</html>
```

### 9. `vite.config.ts`
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, './packages/shared'),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  build: {
    outDir: 'apps/desktop/dist',
    emptyOutDir: true,
  },
});
```

### 10. `packages/shared/types/index.ts`
```typescript
export interface AppConfig {
  isDev: boolean;
  isTest: boolean;
  appVersion: string;
}

export interface IpcChannels {
  'window:minimize': () => void;
  'window:maximize': () => void;
  'window:close': () => void;
}

export interface WindowControls {
  minimize: () => Promise<void>;
  maximize: () => Promise<void>;
  close: () => Promise<void>;
}
```

### 11. `.env.example`
```
NODE_ENV=development
VITE_APP_TITLE=Orchestra
VITE_APP_VERSION=0.1.0
```

## Notas de Implementação
- Usar Electron v23+ com suporte a TypeScript
- Context Isolation ativado por segurança
- Vite como bundler para melhor performance
- HMR habilitado em desenvolvimento
- Tipagens compartilhadas em `packages/shared`

## Próximas Tarefas Dependentes
- Task-02: Setup Backend Server (Node.js + Express)
- Task-03: IPC Communication Bridge
- Task-04: State Management (Redux/Zustand)
