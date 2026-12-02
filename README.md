
# 🎼 Orchestra

> **Local Hub & Injector for Multi-Agent Architectures, Prompts, and Token-Optimization Skills.**

Orchestra é uma aplicação desktop nativa (executável local) projetada para desenvolvedores que utilizam ferramentas de IA em linha de comando ou ambientes orquestrados (Claude Code, Gemini CLI, Orca, Copilot Workspace, etc.). 

Em vez de copiar manualmente diretórios de contexto, regras de headroom de tokens ou personas de orquestrador/executor a cada novo repositório, o **Orchestra** atua como uma central de controle: aponte para a pasta de qualquer projeto e injete módulos pré-configurados com um clique.

---

## 🎯 O Problema

Trabalhar com múltiplos agentes e diretrizes locais frequentemente esbarra em gargalos operacionais:
* **Dispersão de templates:** Prompts de sistema, regras de contenção de tokens e diretrizes de projeto ficam espalhados em conversas salvas, gists ou pastas soltas.
* **Setup repetitivo:** Toda vez que um novo repositório é iniciado, é necessário recriar pastas como `.agents/`, configurar arquivos raiz (`CLAUDE.md`, `GEMINI.md`, `AGENTS.md`) e ajustar regras de diffs cirúrgicos.
* **Falta de padronização multi-agente:** Ferramentas como o Orca dependem de papéis bem demarcados (quem planeja e decompõe tarefas vs. quem apenas executa código). Configurar essa dinâmica manualmente é propenso a erros de contexto.

---

## 💡 A Solução: Orchestra

O Orchestra roda localmente como um `.exe`, garantindo privacidade absoluta (nenhum dado do seu código sai do seu computador) e gerenciando sua biblioteca de agentes através de três ações fundamentais:

1. **Biblioteca Modular:** Armazena módulos atômicos (skills de economia de tokens, arquivos de memória, personas especializadas).
2. **Seleção Direta:** Seleciona qualquer repositório local através do explorador nativo do Windows.
3. **Injeção Inteligente:** Escreve ou concatena as regras no destino sem corromper arquivos preexistentes.

---

## 🧩 Estrutura dos Módulos Suportados

A biblioteca inicial do Orchestra é baseada em três pilares:

### 1. Contexto Base (`.agents/`)
- `CONTEXTO.md`: Visão técnica, stacks e restrições de alto nível do projeto.
- `HEADROOM.md`: Regras de orçamento de contexto e economia de tokens.
- `MEMORIA.md`: Log cumulativo de decisões arquiteturais e pendências.

### 2. Arquitetura Multi-Agente (ex: Orca)
- **Persona Orquestrador:** Planejamento, decomposição de tarefas, análise estática e revisão de limites.
- **Persona Executor:** Operação cirúrgica de código, execução de testes unitários e produção de diffs mínimos.

### 3. Entrypoints de CLIs
- `AGENTS.md`: Diretrizes universais de agentes para o repositório.
- `CLAUDE.md` / `GEMINI.md`: Arquivos lidos de forma automática na raiz pelas ferramentas de terminal.

---

## 🛠️ Modos de Injeção

Ao direcionar um pacote para a pasta do projeto, o Orchestra opera sob três políticas configuráveis:

* **Create (Ignorar se existir):** Gera novos arquivos preservando conteúdos já personalizados pelo desenvolvedor (ideal para `.agents/CONTEXTO.md`).
* **Append (Concatenação):** Adiciona novas instruções ou skills ao final de arquivos existentes (como um bloco extra dentro de `AGENTS.md`).
* **Overwrite (Sobrescrita):** Atualiza definições estáticas ou templates imutáveis de ferramentas.

---

## 🎨 Identidade Visual

* **Conceito:** A regência de múltiplos fluxos de trabalho através de uma mão digital articulada por linhas de dados e nós em pixel art/partículas.
* **Paleta Principal:**
  * **Dark Canvas:** `#06080F` (Profundidade)
  * **Surface:** `#111827` (Cards e Módulos)
  * **Néon Acento:** `#38BDF8` & `#1D4ED8` (Links de dados e conexões ativas)
  * **Confirmação:** `#10B981` (Injeção concluída)

---

## 🗺️ Roadmap de Desenvolvimento

- [ ] **Fase 1: Motor Local de Arquivos**
  - Leitura do manifesto local de templates.
  - Implementação das rotinas seguras de gravação e append no disco local.
- [ ] **Fase 2: Interface Desktop**
  - Ecrã principal com seletor de pasta (`dialog.showOpenDialog`).
  - Painel de seleção de módulos e visualização de diffs em tempo real.
- [ ] **Fase 3: Gestor de Presets**
  - Criação de atalhos rápidos (ex: *"Orca Full Setup"*, *"CLI Fast"*, *"Token Saver"*).
- [ ] **Fase 4: Empacotamento Desktop**
  - Build do executável único (`.exe`) via instalador portátil.

---

## 📄 Licença

Distribuído sob licença interna/MIT. Consulte `LICENSE` para mais detalhes.
