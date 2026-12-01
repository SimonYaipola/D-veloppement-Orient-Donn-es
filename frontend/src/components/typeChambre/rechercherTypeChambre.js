import { useState } from "react";
import ListeTypeChambre from "./listeTypeChambreFonction";
import { mockTypesChambre } from "./mockTypesChambre";

const RechercherTypeChambre = () => {
    const [nom, setNom] = useState("");
    const [resultats, setResultats] = useState(undefined);

    const rechercher = () => {
        const recherche = nom.trim().toLowerCase();
        setResultats(
            mockTypesChambre.filter((type) => type.nom_type.toLowerCase().includes(recherche))
        );
    };

    const effacer = () => {
        setNom("");
        setResultats(undefined);
    };

    return (
        <>
            <h1>Rechercher des types de chambre</h1>
            <label>
                Nom du type :{" "}
                <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} />
            </label>
            <button onClick={rechercher}>Rechercher</button>
            <button onClick={effacer}>Effacer</button>
            {resultats !== undefined && <ListeTypeChambre typesChambre={resultats} />}
        </>
    );
};

export default RechercherTypeChambre;