import { useEffect, useState } from "react";
import RechercherTypeChambre from "./rechercherTypeChambre";
import ListeTypeChambre from "./listeTypeChambreFonction";
import CreerTypeChambre from "./creerTypeChambre";
import ModifierTypeChambre from "./modifierTypeChambre";
import SupprimerTypeChambre from "./supprimerTypeChambre";
import instance from "../../axiosConfig";

const PageTypesChambre = () => {
    const [types, setTypes] = useState([]);
    const [recherche, setRecherche] = useState("");
    const [enModification, setEnModification] = useState(null); // type qu'on modifie
    const [aSupprimer, setASupprimer] = useState(null);         // type qu'on veut supprimer
    const [enCreation, setEnCreation] = useState(false);       // boîte Ajouter ouverte ?

    useEffect(() => {
        const getTypes = async () => {
            try {
                const response = await instance.get("/typesChambre");
                setTypes(response.data);
            } catch (error) {
                console.log(error);
            }
        };
        getTypes();
    }, []);

    const resultats = types.filter((t) =>
        `${t.nom_type} ${t.description_chambre ?? ""}`
            .toLowerCase()
            .includes(recherche.toLowerCase())
    );

    const modifier = async (champs) => {
        try {
            const response = await instance.put("/modifierTypeChambre", null, {
                params: {
                    id_type_chambre: enModification.id_type_chambre,
                    nom_type: champs.nom_type,
                    prix_plancher: champs.prix_plancher,
                    prix_plafond: champs.prix_plafond,
                    description_chambre: champs.description_chambre,
                },
            });
            setTypes(
                types.map((t) => (t.id_type_chambre === enModification.id_type_chambre ? response.data : t))
            );
            setEnModification(null);
        } catch (error) {
            console.log(error);
        }
    };

    const supprimer = async () => {
        try {
            await instance.delete(`/supprimerTypeChambre/${aSupprimer.id_type_chambre}`);
            setTypes(types.filter((t) => t.id_type_chambre !== aSupprimer.id_type_chambre));
            setASupprimer(null);
        } catch (error) {
            console.log(error);
        }
    };

    const creer = async (champs) => {
        try {
            const response = await instance.post("/creerTypeChambre", null, {
                params: {
                    nom_type: champs.nom_type,
                    prix_plancher: champs.prix_plancher,
                    prix_plafond: champs.prix_plafond,
                    description_chambre: champs.description_chambre,
                },
            });
            setTypes([...types, response.data]);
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

    const ouvrirModification = (typeChambre) => {
        setEnModification(typeChambre);
        setASupprimer(null);
        setEnCreation(false);
    };

    const ouvrirSuppression = (typeChambre) => {
        setASupprimer(typeChambre);
        setEnModification(null);
        setEnCreation(false);
    };

    return (
        <>
            <h1>Types de chambre</h1>
            <RechercherTypeChambre recherche={recherche} onChange={setRecherche} />

            <ListeTypeChambre
                typesChambre={resultats}
                onAjouter={ouvrirCreation}
                onModifier={ouvrirModification}
                onSupprimer={ouvrirSuppression}
            />

            {enCreation && (
                <CreerTypeChambre onCreer={creer} onAnnuler={() => setEnCreation(false)} />
            )}

            {enModification && (
                <ModifierTypeChambre
                    key={enModification.id_type_chambre}
                    typeChambre={enModification}
                    onModifier={modifier}
                    onAnnuler={() => setEnModification(null)}
                />
            )}

            {aSupprimer && (
                <SupprimerTypeChambre
                    typeChambre={aSupprimer}
                    onSupprimer={supprimer}
                    onAnnuler={() => setASupprimer(null)}
                />
            )}
        </>
    );
};

export default PageTypesChambre;