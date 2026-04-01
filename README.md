# Lista de Tarefas Interativa

Um projeto educacional de React para iniciantes que demonstra os conceitos fundamentais de componentes, estado e formulários.

## Sobre o Projeto

Esta é uma aplicação de gerenciamento de tarefas desenvolvida como projeto final do **Curso React Jr.** da DestinoDev. O projeto aplica todos os conceitos aprendidos durante o curso.

## Funcionalidades

- ✅ **Adicionar tarefa** — com título e descrição
- ✅ **Listar tarefas** — exibir todas as tarefas com status
- ✅ **Marcar como concluída** — toggle de status com checkbox
- ✅ **Remover tarefa** — deletar uma tarefa da lista
- ✅ **Filtrar tarefas** — "Todas", "Pendentes", "Concluídas"
- ✅ **Contador** — mostrar quantidade de tarefas pendentes
- ✅ **Limpar concluídas** — remover todas as tarefas concluídas
- ✅ **Persistência** — dados salvos em localStorage

## Estrutura do Projeto

```
src/
├── components/
│   ├── CabecalhoApp.jsx          # Título e contador de pendentes
│   ├── FormNovaTarefa.jsx        # Formulário para adicionar tarefa
│   ├── FiltroTarefas.jsx         # Botões de filtro e limpeza
│   ├── ListaTarefas.jsx          # Container de tarefas
│   └── ItemTarefa.jsx            # Componente individual de tarefa
├── App.jsx                        # Componente raiz com estado global
├── App.css                        # Estilos da aplicação
├── main.jsx                       # Ponto de entrada
└── index.html                     # Template HTML
```

## Conceitos React Aplicados

1. **Componentes Funcionais** — Todos os componentes são funções
2. **Props** — Passagem de dados entre componentes
3. **Estado com useState** — Gerenciamento de estado local
4. **Formulários Controlados** — Input com estado React
5. **Renderização de Listas** — map() com key
6. **Renderização Condicional** — && e operadores ternários
7. **Lifting State Up** — Estado no App e props para filhos
8. **useEffect** — Persistência com localStorage
9. **Estilos CSS** — Estilização modular

## Instalação e Uso

### Pré-requisitos
- Node.js 16+ instalado
- npm ou yarn

### Passos

```bash
# Clone ou navegue até o diretório do projeto
cd react-junior-projeto-final

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev

# A aplicação abrirá em http://localhost:5173
```

### Build para Produção

```bash
npm run build

# A pasta dist/ contém os arquivos prontos para deploy
```

## Como Usar

1. **Adicionar Tarefa**: Preencha o título (obrigatório), descrição (opcional) e clique em "+ Adicionar"
2. **Marcar Concluída**: Clique no checkbox ao lado da tarefa
3. **Remover Tarefa**: Clique no botão "✕" na tarefa
4. **Filtrar**: Use os botões "Todas", "Pendentes" ou "Concluídas"
5. **Limpar Concluídas**: Se houver tarefas concluídas, clique em "🗑 Limpar concluídas"

Os dados são automaticamente salvos no localStorage do navegador.

## Estrutura de Dados

Uma tarefa é um objeto JavaScript:

```javascript
{
  id: 1234567890,              // Timestamp único
  titulo: "Aprender React",    // Obrigatório
  descricao: "Completar o curso", // Opcional
  concluida: false             // Status
}
```

## Estilização

A aplicação usa CSS puro sem dependências externas. Os estilos foram projetados para ser:
- **Responsivos** — Funciona em mobile, tablet e desktop
- **Acessíveis** — Contraste adequado e navegação por teclado
- **Profissionais** — Design limpo e moderno com shadows e transições

### Paleta de Cores

- Primária: `#007bff` (Azul)
- Secundária: `#dc3545` (Vermelho)
- Neutro: `#888` (Cinza)
- Fundo: `#f5f5f5` (Cinza claro)

## Próximos Passos no Aprendizado

Após completar este projeto, continue explorando:

- **React Intermediário**: Context API, useReducer, custom hooks
- **React Avançado**: TypeScript, testes com Vitest, performance
- **Ecossistema**: React Router para SPAs, TanStack Query, bibliotecas de estilo

## Estrutura de Componentes

```
App (estado global: tarefas, filtro)
├── CabecalhoApp (props: qtdPendentes)
├── FormNovaTarefa (props: onAdicionar)
├── FiltroTarefas (props: filtroAtual, onMudarFiltro, onLimparConcluidas)
└── ListaTarefas (props: tarefas, onToggle, onRemover)
    └── ItemTarefa (props: tarefa, onToggle, onRemover)
```

**Fluxo de Dados**: Props descem, callbacks sobem (React pattern)

## Contribuindo

Este é um projeto educacional. Sinta-se livre para:
- Fazer fork e criar suas próprias versões
- Adicionar novas funcionalidades (prioridades, categorias, etc.)
- Melhorar o design e a experiência do usuário
- Compartilhar melhorias via pull requests

## Licença

Projeto educacional - Sinta-se livre para usar como referência e aprendizado.

---

**Desenvolvido com ❤️ como projeto final do Curso React Jr. — DestinoDev**
