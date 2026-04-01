import ItemTarefa from "./ItemTarefa";

function ListaTarefas({ tarefas, onToggle, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="lista-vazia">Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="lista-tarefas">
      {tarefas.map((tarefa) => (
        <ItemTarefa
          key={tarefa.id}
          tarefa={tarefa}
          onToggle={onToggle}
          onRemover={onRemover}
        />
      ))}
    </ul>
  );
}

export default ListaTarefas;
