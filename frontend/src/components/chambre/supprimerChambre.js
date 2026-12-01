import { useState } from "react";
import ListeChambre from "./listeChambreFonction";
import { mockChambres } from "./mockChambres";

const SupprimerChambre = () => {
    const [chambres, setChambres] = useState(mockChambres);
    const [id, setId] = useState("");
    const [message, setMessage] = useState("");

    const choisir = (e) => {
        setId(e.target.value);
        setMessage("");
    };

    const supprimer = () => {
        setChambres(chambres.filter((chambre) => chambre.idChambre !== id));
        setId("");
        setMessage("Chambre supprimée.");
    };

    return (
        <>
            <h1>Supprimer une chambre</h1>
            <label>
                Chambre :{" "}
                <select value={id} onChange={choisir}>
                    <option value="">Choisir…</option>
                    {chambres.map((chambre) => (
                        <option key={chambre.idChambre} value={chambre.idChambre}>{chambre.numero_chambre}</option>
                    ))}
                </select>
            </label>
            <button onClick={supprimer} disabled={!id}>Supprimer</button>
            {message && <p>{message}</p>}
            <ListeChambre chambres={chambres} />
        </>
    );
};

export default SupprimerChambre;