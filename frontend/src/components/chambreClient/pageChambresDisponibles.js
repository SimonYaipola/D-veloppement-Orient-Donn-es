import { useState } from "react";
import FormulaireReservationClient from "./formulaireReservationClient";
import instance from "../../axiosConfig";
const CHAMBRE = { numero_chambre: 1 };
const compte = { username: "johndoe", password: "secret" };
const RESTER_CONNECTE = false;

const formulaire = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };

const PageChambresDisponibles = () => {
    const [erreur, setErreur] = useState("");
    const [confirmation, setConfirmation] = useState(null);

    const seConnecter = async (champs) => {
        setErreur("");
        setConfirmation(null);
        try {
            const reponseToken = await instance.post("/token", compte, formulaire);
            localStorage.setItem(
                "AUTH_TOKEN",
                '${reponseToken.data.token_type} ${reponseToken.data.access_token}'
            );

            //Vérification si la chambre peut être réservé
            const reponseChambre = await instanec.get('/chambre/${champs.numero_chambre}');
            const chambre = reponseChambre.data;
            if (!chambre.disponible_reservation) {
                throw new Error("La chambre n'est pas disponible à la réservation");
            }

            //Création du client
            const reponseClient = await instance.post(
                "/creerClient",
                new URLSearchParams({
                    prenom_client: champs.prenom_client,
                    nom_client: champs.nom_client,
                    adresse_client: champs.adresse_client,
                    mobile_client: champs.mobile_client,
                    mot_de_passe_client: champs.mot_de_passe_client,
                }),
                formulaire
            );

            //Création du numéro de la réservation
            const reponseReservations = await instance.get("/reservations");
            const numero_reservation = reponseReservations.data.reduce((max, r) => Math.max(max, r.numero_reservation), 0) + 1;

            //Création de la réservation
            const reponseReservation = await instance.post("/creerReservation", null, {
                params: {
                    numero_reservation,
                    id_client: reponseClient.data.id_client,
                    id_chambre: chambre.idChambre,
                    date_debut: champs.date_debut_reservation,
                    date_fin: champs.date_fin_reservation,
                    prix_jour: chambre.type_chambre.prix_plancher ?? 0,
                    info_reservation: "Réservation faite par le client",
                },
            });
            if (!reponseReservation.data.id_reservation) {
                throw new Error(reponseReservation.data.detail ?? "Impossible de créer la réservation.");
            }

            setConfirmation(reponseReservation.data);
        } catch (error) {
            console.log(error);
            const detail = error.response?.data?.detail;
            if (typeof detail === "string") setErreur(detail);
            else setErreur(error.response ? "Impossible d'enregistrer la réservation." : error.message);
        } finally {
            if (!RESTER_CONNECTE) localStorage.removeItem("AUTH_TOKEN");
        }
    };

    return (
        <>
            <h1>Réserver une chambre</h1>

            {confirmation && (
                <p>
                    Réservation n° {confirmation.numero_reservation} enregistrée pour la chambre{" "}
                    {confirmation.chambre.numero_chambre}, du {confirmation.date_debut_reservation} au{" "}
                    {confirmation.date_fin_reservation}.
                </p>
            )}

            {erreur && <p role="alert">{erreur}</p>}

            <FormulaireReservationClient chambre={CHAMBRE} onSeConnecter={seConnecter} />
        </>
    );
};

export default PageChambresDisponibles;