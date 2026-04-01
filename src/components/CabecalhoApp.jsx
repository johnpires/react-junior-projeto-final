function CabecalhoApp({ qtdPendentes }) {
  return (
    <header className="cabecalho">
      <h1>📝 Minhas Tarefas</h1>
      {qtdPendentes > 0 && (
        <span className="badge-pendentes">
          {qtdPendentes} pendente{qtdPendentes !== 1 ? "s" : ""}
        </span>
      )}
    </header>
  );
}

export default CabecalhoApp;
