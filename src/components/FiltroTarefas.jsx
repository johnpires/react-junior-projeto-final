const FILTROS = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "pendentes", rotulo: "Pendentes" },
  { valor: "concluidas", rotulo: "Concluídas" },
];

function FiltroTarefas({ filtroAtual, onMudarFiltro, onLimparConcluidas, temConcluidas }) {
  return (
    <div className="barra-filtros">
      <div className="botoes-filtro">
        {FILTROS.map((f) => (
          <button
            key={f.valor}
            className={filtroAtual === f.valor ? "ativo" : ""}
            onClick={() => onMudarFiltro(f.valor)}
          >
            {f.rotulo}
          </button>
        ))}
      </div>
      {temConcluidas && (
        <button className="btn-limpar" onClick={onLimparConcluidas}>
          🗑 Limpar concluídas
        </button>
      )}
    </div>
  );
}

export default FiltroTarefas;
