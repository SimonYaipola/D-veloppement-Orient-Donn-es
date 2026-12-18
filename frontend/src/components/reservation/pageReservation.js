import { useEffect, useState } from "react";
import RechercherReservation from "./rechercherReservation";
import ListeReservation from "./listeReservationFonction";
import CreerReservation from "./creerReservation";
import ModifierReservation from "./modifierReservation";
import SupprimerReservation from "./supprimerReservation";
import instance from "../../axiosConfig";

const PageReservation = () => {
    const [reservations, setReservations] = useState([]);
    const [recherche, setRecherche] = useState("");
    const [enModification, setEnModification] = useState(null); // réservation qu'on modifie
    const [aSupprimer, setASupprimer] = useState(null);         // réservation qu'on veut supprimer
    const [enCreation, setEnCreation] = useState(false);       // boîte Créer ouverte
    const [clients, setClients] = useState([]);                 // pour le menu Usager
    const [chambres, setChambres] = useState([]);               // pour le menu Chambre
    const [erreur, setErreur] = useState("");                   // message d'erreur de la création

    useEffect(() => {
        const getReservations = async () => {
            try {
                const response = await instance.get("/reservations");
                setReservations(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        const getClients = async () => {
            try {
                const response = await instance.get("/clients");
                setClients(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        const getChambres = async () => {
            try {
                const response = await instance.get("/chambres");
                setChambres(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        getReservations();
        getClients();
        getChambres();
    }, []);

    const resultats = reservations.filter((r) =>
        `${r.numero_reservation} ${r.client.prenom_client} ${r.client.nom_client}`
            .toLowerCase()
            .includes(recherche.toLowerCase())
    );

    const modifier = async (champs) => {
        try {
            const response = await instance.post("/modifierReservation", null, {
                params: {
                    numero_reservation: enModification.numero_reservation,
                    date_debut: champs.date_debut_reservation,
                    date_fin: champs.date_fin_reservation,
                    prix_jour: champs.prix_jour,
                    info_reservation: champs.info_reservation,
                },
            });
            setReservations(
                reservations.map((r) => (r.id_reservation === enModification.id_reservation ? response.data : r))
            );
            setEnModification(null);
        } catch (error) {
            console.log(error);
        }
    };

    const supprimer = async () => {
        try {
            await instance.delete("/supprimerReservation", {
                params: { no_reservation: aSupprimer.numero_reservation },
            });
            setReservations(reservations.filter((r) => r.id_reservation !== aSupprimer.id_reservation));
            setASupprimer(null);
        } catch (error) {
            console.log(error);
        }
    };

    const creer = async (champs) => {
        try {
            const response = await instance.post("/creerReservation", null, {
                params: {
                    numero_reservation: champs.numero_reservation,
                    id_client: champs.id_client,
                    id_chambre: champs.idChambre,
                    date_debut: champs.date_debut_reservation,
                    date_fin: champs.date_fin_reservation,
                    prix_jour: champs.prix_jour,
                    info_reservation: champs.info_reservation,
                },
            });
            setReservations([...reservations, response.data]);
            setEnCreation(false);
        } catch (error) {
            console.log(error);
            const detail = error.response?.data?.detail;
            if (typeof detail === "string") setErreur(detail);
            else setErreur("Impossible de créer la réservation.");
        }
    };

    const ouvrirCreation = () => {
        setErreur("");
        setEnCreation(true);
        setEnModification(null);
        setASupprimer(null);
    };

    const ouvrirModification = (reservation) => {
        setEnModification(reservation);
        setASupprimer(null);
        setEnCreation(false);
    };

    const ouvrirSuppression = (reservation) => {
        setASupprimer(reservation);
        setEnModification(null);
        setEnCreation(false);
    };

    return (
        <>
            <h1>Réservations</h1>
            <RechercherReservation recherche={recherche} onChange={setRecherche} />

            <ListeReservation
                reservations={resultats}
                onAjouter={ouvrirCreation}
                onModifier={ouvrirModification}
                onSupprimer={ouvrirSuppression}
            />

            {enCreation && (
                <CreerReservation
                    clients={clients}
                    chambres={chambres}
                    erreur={erreur}
                    onCreer={creer}
                    onAnnuler={() => setEnCreation(false)}
                />
            )}

            {enModification && (
                <ModifierReservation
                    key={enModification.id_reservation}
                    reservation={enModification}
                    onModifier={modifier}
                    onAnnuler={() => setEnModification(null)}
                />
            )}

            {aSupprimer && (
                <SupprimerReservation
                    reservation={aSupprimer}
                    onSupprimer={supprimer}
                    onAnnuler={() => setASupprimer(null)}
                />
            )}
        </>
    );
};

export default PageReservation;