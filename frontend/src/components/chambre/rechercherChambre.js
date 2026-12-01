import { useState } from "react";
import ListeChambre from "./listeChambreFonction";
import { mockChambres } from "./mockChambres";

const RechercherChambre = () => {
    const [numero, setNumero] = useState("");
    const [resultats, setResultats] = useState(undefined);

    const rechercher = () =>
        setResultats(
            mockChambres.filter(
                (chambre) => numero === "" || chambre.numero_chambre === Number(numero)
            )
        );

    const effacer = () => {
        setNumero("");
        setResultats(undefined);
    };

    return (
        <>
            <h1>Rechercher des chambres</h1>
            <label>
                Numéro de la chambre :{" "}
                <input type="number" value={numero} onChange={(e) => setNumero(e.target.value)} />
            </label>
            <button onClick={rechercher}>Rechercher</button>
            <button onClick={effacer}>Effacer</button>
            {resultats !== undefined && <ListeChambre chambres={resultats} />}
        </>
    );
};

export default RechercherChambre;