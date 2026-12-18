import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FormulaireReservationClient from "./formulaireReservationClient";
import CarteChambre from "./carteChambre";
import instance from "../../axiosConfig";

const PageChambresDisponibles = () => {
    const [chambres, setChambres] = useState([]);
    const [chambreChoisie, setChambreChoisie] = useState(null);
    const [erreur, setErreur] = useState("");
    const [confirmation, setConfirmation] = useState(null);
    const [tri, setTri] = useState("prix-croissant");
    const [typeChoisi, setTypeChoisi] = useState("");
    const [disponiblesSeulement, setDisponiblesSeulement] = useState(false);
    const role = localStorage.AUTH_ROLE;

    useEffect(() => {
        const getChambres = async () => {
            try {
                // Route publique, pas besoin d'être connecté pour voir les chambres
                const response = await instance.get("/chambresPubliques");
                setChambres(response.data);
            } catch (error) {
                console.log(error);
                setErreur("Impossible de charger les chambres.");
            }
        };
        getChambres();
    }, []);

    const choisirChambre = (chambre) => {
        setErreur("");
        setConfirmation(null);
        setChambreChoisie(chambre);
    };

    const reserver = async (champs) => {
        setErreur("");
        setConfirmation(null);
        try {
            //Création de la réservation pour le client connecté
            const response = await instance.post("/reserverChambre", null, {
                params: {
                    id_chambre: chambreChoisie.idChambre,
                    date_debut: champs.date_debut_reservation,
                    date_fin: champs.date_fin_reservation,
                },
            });
            setConfirmation(response.data);
            setChambreChoisie(null);
        } catch (error) {
            console.log(error);
            const detail = error.response?.data?.detail;
            if (typeof detail === "string") setErreur(detail);
            else setErreur("Impossible d'enregistrer la réservation.");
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
        <div className="page-chambres">
            <h1>Réserver une chambre</h1>
            {role === "client" && <p>Bonjour {localStorage.AUTH_NOM}, choisissez une chambre et vos dates pour réserver.</p>}

            {confirmation && (
                <p className="confirmation">
                    Réservation n° {confirmation.numero_reservation} enregistrée pour la chambre{" "}
                    {confirmation.chambre.numero_chambre}, du {confirmation.date_debut_reservation} au{" "}
                    {confirmation.date_fin_reservation}.
                </p>
            )}

            {erreur && !chambreChoisie && <p role="alert">{erreur}</p>}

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
                    <CarteChambre key={c.idChambre} chambre={c} onReserver={choisirChambre} />
                ))}
            </div>

            {chambresAffichees.length === 0 && <p>Aucune chambre ne correspond à ces critères.</p>}

            {chambreChoisie && (
                <div className="boite">
                    <h2>Réserver la chambre {chambreChoisie.numero_chambre}</h2>
                    {role === "client" ? (
                        <FormulaireReservationClient
                            key={chambreChoisie.idChambre}
                            chambre={chambreChoisie}
                            onReserver={reserver}
                        />
                    ) : role === "admin" ? (
                        <p>
                            Vous êtes connecté comme administrateur. Les réservations se gèrent dans{" "}
                            <Link to="/admin/reservations">Gestion</Link>.
                        </p>
                    ) : (
                        <p>
                            Pour réserver, <Link to="/login">connectez-vous</Link> à votre compte client
                            ou <Link to="/inscription">créez un compte</Link>.
                        </p>
                    )}
                    {erreur && <p role="alert">{erreur}</p>}
                    <button onClick={() => { setChambreChoisie(null); setErreur(""); }}>Annuler</button>
                </div>
            )}
        </div>
    );
};

export default PageChambresDisponibles;
