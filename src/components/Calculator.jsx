
import { useState } from "react";
import Result from "./Result";

function Calculator({ onSalvarHistorico }) {

    const [nota1, setNota1] = useState("7");
    const [nota2, setNota2] = useState("6");

    const [peso1, setPeso1] = useState("40");
    const [peso2, setPeso2] = useState("30");
    const [pesoFinal, setPesoFinal] = useState("30");

    const [mediaDesejada, setMediaDesejada] = useState("7");

    const [resultado, setResultado] = useState("");

    function calcularNota(event) {
        event.preventDefault();

        const n1 = Number(nota1);
        const n2 = Number(nota2);

        const p1 = Number(peso1);
        const p2 = Number(peso2);
        const pf = Number(pesoFinal);

        const media = Number(mediaDesejada);

        const somaPesos = p1 + p2 + pf;

        if (somaPesos !== 100) {
            setResultado("Os pesos das avaliações devem somar 100%.");
            return;
        }

        if (pf === 0) {
            setResultado("O peso da prova final deve ser maior que zero.");
            return;
        }

        const notaNecessaria =
            (media - n1 * p1 / 100 - n2 * p2 / 100) / (pf / 100);

        let mensagem;

        if (notaNecessaria <= 0) {
            mensagem = "Você já alcançou a média desejada!";
        } else if (notaNecessaria > 10) {
            mensagem = "Não é possível alcançar essa média.";
        } else {
            mensagem =
                `Você precisa tirar ${notaNecessaria.toFixed(2)} na prova final.`;
        }

        setResultado(mensagem);

        onSalvarHistorico(mensagem);
    }

    return (
        <section className="calculadora">

            <h2>Quanto preciso tirar na prova?</h2>

            <p>
                Informe suas notas e descubra quanto precisa
                tirar na próxima avaliação.
            </p>

            <form id="formCalculadora" onSubmit={calcularNota}>

                <label htmlFor="nota1">Nota da primeira prova:</label>
                <input
                    id="nota1"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={nota1}
                    onChange={(e) => setNota1(e.target.value)}
                    required
                />

                <label htmlFor="peso1">Peso da primeira prova (%):</label>
                <input
                    id="peso1"
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={peso1}
                    onChange={(e) => setPeso1(e.target.value)}
                    required
                />

                <label htmlFor="nota2">Nota da segunda prova:</label>
                <input
                    id="nota2"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={nota2}
                    onChange={(e) => setNota2(e.target.value)}
                    required
                />

                <label htmlFor="peso2">Peso da segunda prova (%):</label>
                <input
                    id="peso2"
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={peso2}
                    onChange={(e) => setPeso2(e.target.value)}
                    required
                />

                <label htmlFor="pesoFinal">Peso da prova final (%):</label>
                <input
                    id="pesoFinal"
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    value={pesoFinal}
                    onChange={(e) => setPesoFinal(e.target.value)}
                    required
                />

                <label htmlFor="mediaDesejada">Média desejada:</label>
                <input
                    id="mediaDesejada"
                    type="number"
                    min="0"
                    max="10"
                    step="0.01"
                    value={mediaDesejada}
                    onChange={(e) => setMediaDesejada(e.target.value)}
                    required
                />

                <button type="submit">
                    Calcular nota
                </button>

            </form>

            <Result resultado={resultado} />

        </section>
    );
}

export default Calculator;
