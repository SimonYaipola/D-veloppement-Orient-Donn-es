import { useState } from "react";

const FormulaireReservation =  ({ initial, clients = [], chambres = [], texteBouton, onEnregistrer }) => {
    const [champs, setChamps] = useState ({
        numero_reservation: initial?.numero_reservation ?? "",
        id_client: initial?.client.id_client ?? "",
        idChambre: initial?.chambre.idChambre ?? "",
        date_debut_reservation: initial?.date_debut_reservation ?? "",
        date_fin_reservation: initial?.date_fin_reservation ?? "",
        prix_jour: initial?.prix_jour ?? "",
        info_reservation: initial?.info_reservation ?? "",
    });

    const [erreur, setErreur] = useState("");

    const changer = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

    const soumettre = (e) => {
        e.preventDefault();
        if (champs.date_fin_reservation < champs.date_debut_reservation)
            return setErreur("La date de fin doit être après la date de début.");

        setErreur("");
        onEnregistrer({
            ...champs,
            numero_reservation: Number(champs.numero_reservation),
            prix_jour: Number(champs.prix_jour),
        });

    };

    return (
        <form onSubmit={soumettre}>
            <label>
                Numéro : réservation :{" "}
                <input type="number" name="numero_reservation" value={champs.numero_reservation} onChange={changer} required min="1"  disabled={!!initial?.numero_reservation} />
            </label>
            <br />
            {initial ? (
                <p>
                    Usager : {initial.client.prenom_client} {initial.client.nom_client} ·  Chambre : {initial.chambre.numero_chambre}
                </p>
            ) : (
                <>
                    <label>
                        Usager : {""}
                        <select name="id_client" value={champs.id_client} onChange={changer} required>

                            <option value="">Sélectionnez un Usager</option>
                            {clients.map((c) => (
                                <option key={c.id_client} value={c.id_client}>
                                    {c.prenom_client} {c.nom_client}
                                </option>
                            ))}
                        </select>
                    </label>
                    <br />
                    <label>
                        Chambre : {""}
                        <select name="idChambre" value={champs.idChambre} onChange={changer} required>

                            <option value="">Sélectionnez une chambre</option>
                            {chambres.map((c) => (
                                <option key={c.idChambre} value={c.idChambre}>
                                    {c.numero_chambre}
                                </option>
                            ))}
                        </select>
                    </label>
                     <br />
                </>
            )}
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
            <label>
                Prix par jour :{" "}
                <input type="number" name="prix_jour" value={champs.prix_jour} onChange={changer} required min="0" step="0.01" />
            </label>
            <br />
            <label>
                Informations :{" "}
                <input name="info_reservation" value={champs.info_reservation} onChange={changer} />
            </label>
            <br />
            {erreur && <p role="alert">{erreur}     </p>}
            <button type="submit">{texteBouton}</button>

        </form>

    );
};

export default FormulaireReservation