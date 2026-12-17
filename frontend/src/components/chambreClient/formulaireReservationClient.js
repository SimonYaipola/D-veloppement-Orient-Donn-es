import { useState } from "react";

const FormulaireReservationClient = ({ chambre, onSeConnecter }) => {
    const [champs, setChamps] = useState({
        prenom_client: "",
        nom_client: "",
        adresse_client: "",
        mobile_client: "",
        mot_de_passe_client: "",
        date_debut_reservation: "",
        date_fin_reservation: "",
    });
    const [erreur, setErreur] = useState("");

    const changer = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

    const soumettre = (e) => {
        e.preventDefault();
        if (champs.date_fin_reservation < champs.date_debut_reservation)
            return setErreur("La date de fin doit être après la date de début.");
        setErreur("");
        onSeConnecter({ ...champs, numero_chambre: chambre.numero_chambre });
    };

    return (
        <form onSubmit={soumettre}>
            <label>
                Numéro de chambre :{" "}
                <input type="number" name="numero_chambre" value={chambre.numero_chambre} disabled />
            </label>
            <br />
            <label>
                Prénom :{" "}
                <input type="text" name="prenom_client" value={champs.prenom_client} onChange={changer} required />
            </label>
            <br />
            <label>
                Nom :{" "}
                <input type="text" name="nom_client" value={champs.nom_client} onChange={changer} required />
            </label>
            <br />
            <label>
                Adresse de facturation :{" "}
                <input type="text" name="adresse_client" value={champs.adresse_client} onChange={changer} required />
            </label>
            <br />
            <label>
                Mobile :{" "}
                <input type="tel" name="mobile_client" value={champs.mobile_client} onChange={changer} required />
            </label>
            <br />
            <label>
                Mot de passe :{" "}
                <input type="password" name="mot_de_passe_client" value={champs.mot_de_passe_client} onChange={changer} required />
            </label>
            <br />
            <label>
                Arrivée :{" "}
                <input type="date" name="date_debut_reservation" value={champs.date_debut_reservation} onChange={changer} required />
            </label>
            <br />
            <label>
                Départ :{" "}
                <input type="date" name="date_fin_reservation" value={champs.date_fin_reservation} onChange={changer} required />
            </label>
            <br />
            {erreur && <p role="alert">{erreur}</p>}
            <button type="submit">Réserver</button>
        </form>
    );
};

export default FormulaireReservationClient;