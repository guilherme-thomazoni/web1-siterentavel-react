
function History({ historico, onLimpar }) {

    return (
        <section className="historico-container">

            <h2>Últimos cálculos</h2>

            {historico.length === 0 ? (
                <p>Nenhum cálculo realizado ainda.</p>
            ) : (
                <ul id="historico">
                    {historico.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            )}

            <button
                id="btnLimparHistorico"
                onClick={onLimpar}
            >
                Limpar histórico
            </button>

        </section>
    );
}

export default History;
