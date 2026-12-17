import { useEffect, useState } from "react";
import FormulaireReservationClient from "./formulaireReservationClient";
import CarteChambre from "./carteChambre";
import instance from "../../axiosConfig";

const compte = { username: "johndoe", password: "secret" };
const RESTER_CONNECTE = false;

const formulaire = { headers: { "Content-Type": "application/x-www-form-urlencoded" } };

// Les routes de l'API demandent un token, même pour la page publique
const connecter = async () => {
    const reponseToken = await instance.post("/token", compte, formulaire);
    localStorage.setItem(
        "AUTH_TOKEN",
        `${reponseToken.data.token_type} ${reponseToken.data.access_token}`
    );
};

const PageChambresDisponibles = () => {
    const [chambres, setChambres] = useState([]);
    const [chambreChoisie, setChambreChoisie] = useState(null);
    const [erreur, setErreur] = useState("");
    const [confirmation, setConfirmation] = useState(null);
    const [tri, setTri] = useState("prix-croissant");
    const [typeChoisi, setTypeChoisi] = useState("");
    const [disponiblesSeulement, setDisponiblesSeulement] = useState(false);

    useEffect(() => {
        const getChambres = async () => {
            try {
                await connecter();
                const response = await instance.get("/chambres");
                setChambres(response.data);
            } catch (error) {
                console.log(error);
            } finally {
                if (!RESTER_CONNECTE) localStorage.removeItem("AUTH_TOKEN");
            }
        };
        getChambres();
    }, []);

    const seConnecter = async (champs) => {
        setErreur("");
        setConfirmation(null);
        try {
            await connecter();

            //Vérification si la chambre peut être réservée
            const reponseChambre = await instance.get(`/chambre/${champs.numero_chambre}`);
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
            setChambreChoisie(null);
        } catch (error) {
            console.log(error);
            const detail = error.response?.data?.detail;
            if (typeof detail === "string") setErreur(detail);
            else setErreur(error.response ? "Impossible d'enregistrer la réservation." : error.message);
        } finally {
            if (!RESTER_CONNECTE) localStorage.removeItem("AUTH_TOKEN");
        }
    };
        // Liste des types présents, sans doublons, pour le menu déroulant
    const types = [...new Set(chambres.map((c) => c.type_chambre.nom_type))];

    const prix = (c) => c.type_chambre.prix_plancher;

    const comparer = {
        "prix-croissant": (a, b) => prix(a) - prix(b),
        "prix-decroissant": (a, b) => prix(b) - prix(a),
        "type": (a, b) => a.type_chambre.nom_type.localeCompare(b.type_chambre.nom_type),
        "disponibilite": (a, b) => b.disponible_reservation - a.disponible_reservation,
    };

    const chambresAffichees = chambres
        .filter((c) => !disponiblesSeulement || c.disponible_reservation)
        .filter((c) => !typeChoisi || c.type_chambre.nom_type === typeChoisi)
        .sort(comparer[tri]);


    return (
        
        <>
        <div className="menu-tri">
    <label>
        Trier par :{" "}
        <select value={tri} onChange={(e) => setTri(e.target.value)}>
            <option value="prix-croissant">Prix croissant</option>
            <option value="prix-decroissant">Prix décroissant</option>
            <option value="type">Type</option>
            <option value="disponibilite">Disponibilité</option>
        </select>
    </label>

    <label>
        Type :{" "}
        <select value={typeChoisi} onChange={(e) => setTypeChoisi(e.target.value)}>
            <option value="">Tous les types</option>
            {types.map((t) => (
                <option key={t} value={t}>{t}</option>
            ))}
        </select>
    </label>

    <label>
        <input
            type="checkbox"
            checked={disponiblesSeulement}
            onChange={(e) => setDisponiblesSeulement(e.target.checked)}
        />{" "}
        Disponibles seulement
    </label>
</div>

<div className="grille-chambres">
    {chambresAffichees.map((c) => (
        <CarteChambre key={c.idChambre} chambre={c} onReserver={setChambreChoisie} />
    ))}
</div>

{chambresAffichees.length === 0 && <p>Aucune chambre ne correspond à ces critères.</p>}
            <h1>Réserver une chambre</h1>

            {confirmation && (
                <p>
                    Réservation n° {confirmation.numero_reservation} enregistrée pour la chambre{" "}
                    {confirmation.chambre.numero_chambre}, du {confirmation.date_debut_reservation} au{" "}
                    {confirmation.date_fin_reservation}.
                </p>
            )}

            {erreur && <p role="alert">{erreur}</p>}

            <div className="grille-chambres">
                {chambres.map((c) => (
                    <CarteChambre key={c.idChambre} chambre={c} onReserver={setChambreChoisie} />
                ))}
            </div>

            {chambreChoisie && (
                <div className="boite">
                    <h2>Réserver la chambre {chambreChoisie.numero_chambre}</h2>
                    <FormulaireReservationClient
                        key={chambreChoisie.idChambre}
                        chambre={chambreChoisie}
                        onSeConnecter={seConnecter}
                    />
                    <button onClick={() => setChambreChoisie(null)}>Annuler</button>
                </div>
            )}
        </>
    );
};

export default PageChambresDisponibles;