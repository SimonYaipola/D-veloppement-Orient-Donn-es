import { useEffect, useState } from "react";
import RechercherClient from "./rechercherClient";
import ListeClient from "./listeClientFonction";
import CreerClient from "./creerClient";
import ModifierClient from "./modifierClient";
import SupprimerClient from "./supprimerClient";
import instance from "../../axiosConfig";

// Les routes client de Main.py lisent les champs avec Form() : on les envoie donc
// en format formulaire, et non en paramètres d'URL comme pour les chambres.
const configFormulaire = {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
};

const PageClients = () => {
    const [clients, setClients] = useState([]);
    const [recherche, setRecherche] = useState("");
    const [enModification, setEnModification] = useState(null); // client qu'on modifie
    const [aSupprimer, setASupprimer] = useState(null);         // client qu'on veut supprimer
    const [enCreation, setEnCreation] = useState(false);        // boîte Ajouter ouverte

    useEffect(() => {
        const getClients = async () => {
            try {
                const response = await instance.get("/clients");
                setClients(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        getClients();
    }, []);

    const resultats = clients.filter((c) =>
        `${c.prenom_client} ${c.nom_client} ${c.adresse_client} ${c.mobile_client}`
            .toLowerCase()
            .includes(recherche.toLowerCase())
    );

    const modifier = async (champs) => {
        try {
            const response = await instance.put(
                `/modifierClient/${enModification.id_client}`,
                new URLSearchParams(champs),
                configFormulaire
            );
            setClients(
                clients.map((c) => (c.id_client === enModification.id_client ? response.data : c))
            );
            setEnModification(null);
        } catch (error) {
            console.log(error);
        }
    };

    const supprimer = async () => {
        try {
            await instance.delete(`/supprimerClient/${aSupprimer.id_client}`);
            setClients(clients.filter((c) => c.id_client !== aSupprimer.id_client));
            setASupprimer(null);
        } catch (error) {
            console.log(error);
        }
    };

    const creer = async (champs) => {
        try {
            const response = await instance.post(
                "/creerClient",
                new URLSearchParams(champs),
                configFormulaire
            );
            setClients([...clients, response.data]);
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

    const ouvrirModification = (client) => {
        setEnModification(client);
        setASupprimer(null);
        setEnCreation(false);
    };

    const ouvrirSuppression = (client) => {
        setASupprimer(client);
        setEnModification(null);
        setEnCreation(false);
    };

    return (
        <>
            <h1>Clients</h1>
            <RechercherClient recherche={recherche} onChange={setRecherche} />

            <ListeClient
                clients={resultats}
                onAjouter={ouvrirCreation}
                onModifier={ouvrirModification}
                onSupprimer={ouvrirSuppression}
            />

            {enCreation && (
                <CreerClient onCreer={creer} onAnnuler={() => setEnCreation(false)} />
            )}

            {enModification && (
                <ModifierClient
                    key={enModification.id_client}
                    client={enModification}
                    onModifier={modifier}
                    onAnnuler={() => setEnModification(null)}
                />
            )}

            {aSupprimer && (
                <SupprimerClient
                    client={aSupprimer}
                    onSupprimer={supprimer}
                    onAnnuler={() => setASupprimer(null)}
                />
            )}
        </>
    );
};

export default PageClients;
