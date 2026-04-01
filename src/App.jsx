import { useState, useEffect } from "react";
import CabecalhoApp from "./components/CabecalhoApp";
import FormNovaTarefa from "./components/FormNovaTarefa";
import FiltroTarefas from "./components/FiltroTarefas";
import ListaTarefas from "./components/ListaTarefas";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState(() => {
    const salvas = localStorage.getItem("tarefas");
    return salvas ? JSON.parse(salvas) : [
      { id: 1, titulo: "Aprender React", descricao: "Completar o curso básico de React", concluida: true },
      { id: 2, titulo: "Criar primeiro projeto", descricao: "Construir uma aplicação do zero", concluida: false },
      { id: 3, titulo: "Aprender hooks", descricao: "Estudar useState, useEffect e useContext", concluida: false },
    ];
  });

  const [filtro, setFiltro] = useState("todas");

  // Salva no localStorage sempre que tarefas muda
  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  function adicionarTarefa(titulo, descricao) {
    const nova = {
      id: Date.now(),
      titulo,
      descricao,
      concluida: false,
    };
    setTarefas([...tarefas, nova]);
  }

  function toggleConcluida(id) {
    setTarefas(
      tarefas.map((t) =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((t) => t.id !== id));
  }

  function limparConcluidas() {
    setTarefas(tarefas.filter((t) => !t.concluida));
  }

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "pendentes") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true;
  });

  const qtdPendentes = tarefas.filter((t) => !t.concluida).length;

  return (
    <div className="app">
      <CabecalhoApp qtdPendentes={qtdPendentes} />
      <FormNovaTarefa onAdicionar={adicionarTarefa} />
      <FiltroTarefas
        filtroAtual={filtro}
        onMudarFiltro={setFiltro}
        onLimparConcluidas={limparConcluidas}
        temConcluidas={tarefas.some((t) => t.concluida)}
      />
      <ListaTarefas
        tarefas={tarefasFiltradas}
        onToggle={toggleConcluida}
        onRemover={removerTarefa}
      />
    </div>
  );
}

export default App;
