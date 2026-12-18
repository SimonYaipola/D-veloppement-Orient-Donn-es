import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormulaireClient from "../client/formulaireClient";
import instance from "../../axiosConfig";

const configFormulaire = {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
};

const Inscription = () => {
    const [erreur, setErreur] = useState("");
    const navigate = useNavigate();

    const creer = async (champs) => {
        try {
            // Création du compte client
            await instance.post("/creerCompteClient", new URLSearchParams(champs), configFormulaire);

            // Connexion avec le nouveau compte
            const response = await instance.post(
                "/token",
                {
                    username: champs.mobile_client,
                    password: champs.mot_de_passe_client
                },
                configFormulaire
            );

            localStorage.setItem(
                "AUTH_TOKEN",
                `${response.data.token_type} ${response.data.access_token}`
            );
            localStorage.setItem("AUTH_ROLE", response.data.role);
            localStorage.setItem("AUTH_NOM", response.data.nom);
            navigate("/chambres");
        } catch (error) {
            console.log(error);
            const detail = error.response?.data?.detail;
            if (typeof detail === "string") setErreur(detail);
            else setErreur("Impossible de créer le compte.");
        }
    };

    return (
        <div className="page-compte">
            <h1>Créer un compte client</h1>
            <FormulaireClient texteBouton="Créer mon compte" confirmation onEnregistrer={creer} />
            {erreur && <p role="alert">{erreur}</p>}
            <p>
                Déjà un compte ? <Link to="/login">Se connecter</Link>
            </p>
        </div>
    );
};

export default Inscription;
