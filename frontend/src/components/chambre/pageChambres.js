import { useEffect, useState } from "react";
import RechercherChambre from "./rechercherChambre";
import ListeChambre from "./listeChambreFonction";
import CreerChambre from "./creerChambre";
import ModifierChambre from "./modifierChambre";
import SupprimerChambre from "./supprimerChambre";
import instance from "../../axiosConfig";

const PageChambres = () => {
    const [chambres, setChambres] = useState([]);
    const [recherche, setRecherche] = useState("");
    const [enModification, setEnModification] = useState(null); // chambre qu'on modifie
    const [aSupprimer, setASupprimer] = useState(null);         // chambre qu'on veut supprimer
    const [enCreation, setEnCreation] = useState(false);       // boîte Ajouter ouverte 
    const [typesChambre, setTypesChambre] = useState([]);   // types de la BD, pour le formulaire

    useEffect(() => {
        const getChambres = async () => {
            try {
                const response = await instance.get("/chambres");
                setChambres(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        const getTypesChambre = async () => {
            try {
                const response = await instance.get("/typesChambre");
                setTypesChambre(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        getChambres();
        getTypesChambre();
    }, []);

    const resultats = chambres.filter((c) =>
        `${c.numero_chambre} ${c.type_chambre.nom_type} ${c.disponible_reservation ? "disponible" : "non disponible"}`
            .toLowerCase()
            .includes(recherche.toLowerCase())
    );

        const modifier = async (champs) => {
        try {
            const response = await instance.put("/modifierChambre", null, {
                params: {
                    id_chambre: enModification.idChambre,
                    numero_chambre: champs.numero_chambre,
                    disponible_reservation: champs.disponible_reservation,
                    id_type_chambre: champs.type_chambre.id_type_chambre,
                    autre_informations: champs.autre_informations,
                },
            });
            setChambres(
                chambres.map((c) => (c.idChambre === enModification.idChambre ? response.data : c))
            );
            setEnModification(null);
        } catch (error) {
            console.log(error);
        }
    };

    const supprimer = async () => {
        try {
            await instance.delete(`/supprimerChambre/${aSupprimer.idChambre}`);
            setChambres(chambres.filter((c) => c.idChambre !== aSupprimer.idChambre));
            setASupprimer(null);
        } catch (error) {
            console.log(error);
        }
    };

    const creer = async (champs) => {
        try {
            const response = await instance.post("/creerChambre", null, {
                params: {
                    numero_chambre: champs.numero_chambre,
                    disponible_reservation: champs.disponible_reservation,
                    id_type_chambre: champs.type_chambre.id_type_chambre,
                    autre_informations: champs.autre_informations,
                },
            });
            setChambres([...chambres, response.data]);
            setEnCreation(false);
        } catch (error) {
            console.log(error);
        }
    };

    const ouvrirCreation = () => {
        setEnCreation(true);
        setEnModification(null);
        setASupprimer(null);
    };

    const ouvrirModification = (chambre) => {
        setEnModification(chambre);
        setASupprimer(null);
        setEnCreation(false);
    };

    const ouvrirSuppression = (chambre) => {
        setASupprimer(chambre);
        setEnModification(null);
        setEnCreation(false);
    };

    return (
        <>
            <h1>Chambres</h1>
            <RechercherChambre recherche={recherche} onChange={setRecherche} />

            <ListeChambre
                chambres={resultats}
                onAjouter={ouvrirCreation}
                onModifier={ouvrirModification}
                onSupprimer={ouvrirSuppression}
            />

            {enCreation && (
                <CreerChambre typesChambre={typesChambre} onCreer={creer} onAnnuler={() => setEnCreation(false)} />
            )}

            {enModification && (
                <ModifierChambre
                    key={enModification.idChambre}
                    chambre={enModification}
                    typesChambre={typesChambre}
                    onModifier={modifier}
                    onAnnuler={() => setEnModification(null)}
                />

                
            )}
            {aSupprimer && (
                <SupprimerChambre
                    chambre={aSupprimer}
                    onSupprimer={supprimer}
                    onAnnuler={() => setASupprimer(null)}
                />
            )}
        </>
    );
};

export default PageChambres;