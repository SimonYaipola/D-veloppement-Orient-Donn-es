import { useEffect, useState } from "react";
import instance from "../../axiosConfig";
import withAuthentication from "../login/withAuthentication";

const ProfilClient = () => {
    const [client, setClient] = useState(null);
    const [erreur, setErreur] = useState("");

    useEffect(() => {
        const getClient = async () => {
            try {
                const response = await instance.get("/monCompte");
                setClient(response.data);
            } catch (error) {
                console.log(error);
                setErreur("Impossible de charger votre profil.");
            }
        };

        getClient();
    }, []);

    return (
        <div className="page-compte">
            <h1>Mon profil</h1>
            {erreur && <p role="alert">{erreur}</p>}
            {client && (
                <ul>
                    <li>Prénom : {client.prenom_client}</li>
                    <li>Nom : {client.nom_client}</li>
                    <li>Adresse : {client.adresse_client}</li>
                    <li>Mobile : {client.mobile_client}</li>
                </ul>
            )}
        </div>
    );
};

export default withAuthentication(ProfilClient, "client");
