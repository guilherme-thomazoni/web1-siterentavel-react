
function Advertisement() {
    return (
        <aside className="publicidade">
            <h2>Publicidade</h2>

            <div>
                <img
                    src={`${import.meta.env.BASE_URL}memepedro.png`}
                    alt="Anúncio publicitário"
                />
            </div>
        </aside>
    );
}

export default Advertisement;
