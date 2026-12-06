
import { useState, useEffect } from "react";

import Header from "./components/Header";
import Calculator from "./components/Calculator";
import History from "./components/History";
import Advertisement from "./components/Advertisement";
import Footer from "./components/Footer";

function App() {

    const [historico, setHistorico] = useState([]);

    // Carrega o histórico ao iniciar a aplicação
    useEffect(() => {
        const dadosSalvos = localStorage.getItem("historico");

        if (dadosSalvos) {
            try {
                const lista = JSON.parse(dadosSalvos);

                if (Array.isArray(lista)) {
                    setHistorico(lista);
                }
            } catch (erro) {
                console.error("Erro ao carregar histórico:", erro);
            }
        }
    }, []);

    // Salva um novo resultado
    function salvarHistorico(mensagem) {
        setHistorico((listaAtual) => {
            const novaLista = [mensagem, ...listaAtual].slice(0, 5);

            localStorage.setItem(
                "historico",
                JSON.stringify(novaLista)
            );

            return novaLista;
        });
    }

    // Limpa o histórico
    function limparHistorico() {
        localStorage.removeItem("historico");
        setHistorico([]);
    }

    return (
        <>
            <Header />

            <main>
                <Calculator onSalvarHistorico={salvarHistorico} />

                <History
                    historico={historico}
                    onLimpar={limparHistorico}
                />
            </main>

            <hr />

            <Advertisement />

            <hr />

            <section className="conteudo-complementar">
                <h2>Como calcular sua nota final?</h2>

                <p>
                    A nota final é calculada multiplicando cada nota
                    pelo seu peso e somando os resultados.
                </p>

                <p>
                    Os pesos das avaliações devem somar 100%.
                </p>

                <p>
                    Exemplo: uma prova com nota 8 e peso 40%
                    contribui com 3,2 pontos para a média final.
                </p>
            </section>

            <hr />

            <Footer />
        </>
    );
}

export default App;
