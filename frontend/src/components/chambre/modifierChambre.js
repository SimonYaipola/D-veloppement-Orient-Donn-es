import { useState } from "react";
import FormulaireChambre from "./formulaireChambre";
import ListeChambre from "./listeChambreFonction";
import { mockChambres } from "./mockChambres";

const ModifierChambre = () => {
    const [chambres, setChambres] = useState(mockChambres);
    const [id, setId] = useState("");
    const [message, setMessage] = useState("");
    const choisie = chambres.find((chambre) => chambre.idChambre === id);

    const choisir = (e) => {
        setId(e.target.value);
        setMessage("");
    };

    const modifier = (champs) => {
        setChambres(chambres.map((chambre) => (chambre.idChambre === id ? { ...chambre, ...champs } : chambre)));
        setId("");
        setMessage("Chambre modifiée.");
    };

    return (
        <>
            <h1>Modifier une chambre</h1>
            <label>
                Chambre :{" "}
                <select value={id} onChange={choisir}>
                    <option value="">Choisir…</option>
                    {chambres.map((chambre) => (
                        <option key={chambre.idChambre} value={chambre.idChambre}>{chambre.numero_chambre}</option>
                    ))}
                </select>
            </label>
            {choisie && (
                <FormulaireChambre key={id} initial={choisie} texteBouton="Modifier" onEnregistrer={modifier} />
            )}
            {message && <p>{message}</p>}
            <ListeChambre chambres={chambres} />
        </>
    );
};

export default ModifierChambre;