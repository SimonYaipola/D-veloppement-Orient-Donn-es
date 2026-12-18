import { useState } from "react";

const FormulaireClient = ({ initial, texteBouton, onEnregistrer, confirmation = false }) => {
    const [champs, setChamps] = useState({
        prenom_client: initial?.prenom_client ?? "",
        nom_client: initial?.nom_client ?? "",
        adresse_client: initial?.adresse_client ?? "",
        mobile_client: initial?.mobile_client ?? "",
        mot_de_passe_client: initial?.mot_de_passe_client ?? "",
    });
    const [confirmationMotDePasse, setConfirmationMotDePasse] = useState("");
    const [erreur, setErreur] = useState("");

    const changer = (e) => {
        const { name, value } = e.target;
        setChamps({ ...champs, [name]: value });
    };

    const soumettre = (e) => {
        e.preventDefault();
        if (confirmation && champs.mot_de_passe_client !== confirmationMotDePasse)
            return setErreur("Les mots de passe ne correspondent pas.");
        setErreur("");
        onEnregistrer({
            prenom_client: champs.prenom_client.trim(),
            nom_client: champs.nom_client.trim(),
            adresse_client: champs.adresse_client.trim(),
            mobile_client: champs.mobile_client.trim(),
            mot_de_passe_client: champs.mot_de_passe_client,
        });
    };

    // Les maxLength suivent les limites de ClientDTO.
    return (
        <form onSubmit={soumettre}>
            <label>
                Prénom :{" "}
                <input name="prenom_client" value={champs.prenom_client} onChange={changer} required maxLength="50" />
            </label>
            <br />
            <label>
                Nom :{" "}
                <input name="nom_client" value={champs.nom_client} onChange={changer} required maxLength="50" />
            </label>
            <br />
            <label>
                Adresse :{" "}
                <input name="adresse_client" value={champs.adresse_client} onChange={changer} required maxLength="100" />
            </label>
            <br />
            <label>
                Mobile :{" "}
                <input type="tel" name="mobile_client" value={champs.mobile_client} onChange={changer} required maxLength="15" placeholder="4181234567" />
            </label>
            <br />
            <label>
                Mot de passe :{" "}
                <input type="password" name="mot_de_passe_client" value={champs.mot_de_passe_client} onChange={changer} required maxLength="60" />
            </label>
            <br />
            {confirmation && (
                <>
                    <label>
                        Confirmer le mot de passe :{" "}
                        <input type="password" name="confirmation_mot_de_passe" value={confirmationMotDePasse} onChange={(e) => setConfirmationMotDePasse(e.target.value)} required maxLength="60" />
                    </label>
                    <br />
                </>
            )}
            {erreur && <p role="alert">{erreur}</p>}
            <button type="submit">{texteBouton}</button>
        </form>
    );
};

export default FormulaireClient;
