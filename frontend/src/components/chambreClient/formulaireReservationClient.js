import { useState } from "react";

const FormulaireReservationClient = ({ chambre, onReserver }) => {
    const [champs, setChamps] = useState({
        date_debut_reservation: "",
        date_fin_reservation: "",
    });
    const [erreur, setErreur] = useState("");
    const aujourdhui = new Date().toLocaleDateString("en-CA"); // format AAAA-MM-JJ

    const changer = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

    const soumettre = (e) => {
        e.preventDefault();
        if (champs.date_fin_reservation < champs.date_debut_reservation)
            return setErreur("La date de fin doit être après la date de début.");
        setErreur("");
        onReserver(champs);
    };

    return (
        <form onSubmit={soumettre}>
            <label>
                Numéro de chambre :{" "}
                <input type="number" name="numero_chambre" value={chambre.numero_chambre} disabled />
            </label>
            <br />
            <label>
                Arrivée :{" "}
                <input type="date" name="date_debut_reservation" value={champs.date_debut_reservation} onChange={changer} min={aujourdhui} required />
            </label>
            <br />
            <label>
                Départ :{" "}
                <input type="date" name="date_fin_reservation" value={champs.date_fin_reservation} onChange={changer} min={champs.date_debut_reservation || aujourdhui} required />
            </label>
            <br />
            {erreur && <p role="alert">{erreur}</p>}
            <button type="submit">Réserver</button>
        </form>
    );
};

export default FormulaireReservationClient;
