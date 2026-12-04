import { useState } from "react";
import ListeTypeChambre from "./listeTypeChambreFonction";
import { mockTypesChambre } from "./mockTypesChambre";

const SupprimerTypeChambre = () => {
    const [types, setTypes] = useState(mockTypesChambre);
    const [id, setId] = useState("");
    const [message, setMessage] = useState("");

    const choisir = (e) => {
        setId(e.target.value);
        setMessage("");
    };

    const supprimer = () => {
        setTypes(types.filter((type) => type.id_type_chambre !== id));
        setId("");
        setMessage("Type de chambre supprimé.");
    };

    return (
        <>
            <h1>Supprimer un type de chambre</h1>
            <label>
                Type :{" "}
                <select value={id} onChange={choisir}>
                    <option value="">Choisir…</option>
                    {types.map((type) => (
                        <option key={type.id_type_chambre} value={type.id_type_chambre}>{type.nom_type}</option>
                    ))}
                </select>
            </label>
            <button onClick={supprimer} disabled={!id}>Supprimer</button>
            {message && <p>{message}</p>}
            <ListeTypeChambre typesChambre={types} />
        </>
    );
};

export default SupprimerTypeChambre;