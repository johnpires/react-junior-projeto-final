import { useState } from "react";

function FormNovaTarefa({ onAdicionar }) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!titulo.trim()) {
      setErro("O título é obrigatório.");
      return;
    }
    onAdicionar(titulo.trim(), descricao.trim());
    setTitulo("");
    setDescricao("");
    setErro("");
  }

  return (
    <form className="form-nova-tarefa" onSubmit={handleSubmit}>
      <h2>Nova Tarefa</h2>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Título da tarefa *"
        className={erro ? "input-erro" : ""}
      />
      {erro && <span className="mensagem-erro">{erro}</span>}
      <textarea
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição (opcional)"
        rows={3}
      />
      <button type="submit">+ Adicionar</button>
    </form>
  );
}

export default FormNovaTarefa;
