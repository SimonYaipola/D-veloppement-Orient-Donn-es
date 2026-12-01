import { useState } from "react";
import FormulaireTypeChambre from "./formulaireTypeChambre";
import ListeTypeChambre from "./listeTypeChambreFonction";
import { mockTypesChambre } from "./mockTypesChambre";

const ModifierTypeChambre = () => {
    const [types, setTypes] = useState(mockTypesChambre);
    const [id, setId] = useState("");
    const [message, setMessage] = useState("");
    const choisi = types.find((type) => type.id_type_chambre === id);

    const choisir = (e) => {
        setId(e.target.value);
        setMessage("");
    };

    const modifier = (champs) => {
        setTypes(types.map((type) => (type.id_type_chambre === id ? { ...type, ...champs } : type)));
        setId("");
        setMessage("Type de chambre modifié.");
    };

    return (
        <>
            <h1>Modifier un type de chambre</h1>
            <label>
                Type :{" "}
                <select value={id} onChange={choisir}>
                    <option value="">Choisir…</option>
                    {types.map((type) => (
                        <option key={type.id_type_chambre} value={type.id_type_chambre}>{type.nom_type}</option>
                    ))}
                </select>
            </label>
            {choisi && (
                <FormulaireTypeChambre key={id} initial={choisi} texteBouton="Modifier" onEnregistrer={modifier} />
            )}
            {message && <p>{message}</p>}
            <ListeTypeChambre typesChambre={types} />
        </>
    );
};

export default ModifierTypeChambre;