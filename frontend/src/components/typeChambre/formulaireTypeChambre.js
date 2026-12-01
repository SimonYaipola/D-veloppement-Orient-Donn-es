import { useState } from "react";

const FormulaireTypeChambre = ({ initial, texteBouton, onEnregistrer }) => {
    const [champs, setChamps] = useState({
        nom_type: initial?.nom_type ?? "",
        prix_plancher: initial?.prix_plancher ?? "",
        prix_plafond: initial?.prix_plafond ?? "",
        description_chambre: initial?.description_chambre ?? "",
    });
    const [erreur, setErreur] = useState("");

    const changer = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

    const soumettre = (e) => {
        e.preventDefault();
        const nom = champs.nom_type.trim();
        const plancher = Number(champs.prix_plancher);
        const plafond = champs.prix_plafond === "" ? null : Number(champs.prix_plafond);

        if (!nom) return setErreur("Le nom est obligatoire.");
        if (plafond !== null && plafond < plancher)
            return setErreur("Le prix plafond doit être supérieur ou égal au prix plancher.");

        onEnregistrer({
            nom_type: nom,
            prix_plancher: plancher,
            prix_plafond: plafond,
            description_chambre: champs.description_chambre.trim() || null,
        });
    };

    return (
        <form onSubmit={soumettre}>
            <label>
                Nom :{" "}
                <input name="nom_type" value={champs.nom_type} onChange={changer} required maxLength={50} />
            </label>
            <br />
            <label>
                Prix plancher :{" "}
                <input type="number" name="prix_plancher" value={champs.prix_plancher} onChange={changer} required min="0" step="0.01" />
            </label>
            <br />
            <label>
                Prix plafond (facultatif) :{" "}
                <input type="number" name="prix_plafond" value={champs.prix_plafond} onChange={changer} min="0" step="0.01" />
            </label>
            <br />
            <label>
                Description :{" "}
                <input name="description_chambre" value={champs.description_chambre} onChange={changer} />
            </label>
            <br />
            {erreur && <p role="alert">{erreur}</p>}
            <button type="submit">{texteBouton}</button>
        </form>
    );
};

export default FormulaireTypeChambre;