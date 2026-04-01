function ItemTarefa({ tarefa, onToggle, onRemover }) {
  return (
    <li className={`item-tarefa ${tarefa.concluida ? "concluida" : ""}`}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => onToggle(tarefa.id)}
      />
      <div className="conteudo-tarefa">
        <strong>{tarefa.titulo}</strong>
        {tarefa.descricao && <p>{tarefa.descricao}</p>}
      </div>
      <button
        className="btn-remover"
        onClick={() => onRemover(tarefa.id)}
        title="Remover tarefa"
      >
        ✕
      </button>
    </li>
  );
}

export default ItemTarefa;
