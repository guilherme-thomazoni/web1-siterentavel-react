
function Result({ resultado }) {

    async function copiarResultado() {
        try {
            await navigator.clipboard.writeText(resultado);
            alert("Resultado copiado!");
        } catch (erro) {
            alert("Não foi possível copiar o resultado.");
        }
    }

    if (!resultado) {
        return null;
    }

    return (
        <div className="resultado-container">
            <h3>{resultado}</h3>

            <button
                type="button"
                id="btnCopiar"
                onClick={copiarResultado}
            >
                Copiar resultado
            </button>
        </div>
    );
}

export default Result;
