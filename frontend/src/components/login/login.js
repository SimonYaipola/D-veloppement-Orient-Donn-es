import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import instance from "../../axiosConfig";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [erreur, setErreur] = useState("");
    const navigate = useNavigate();

    const getToken = async (e) => {
        e.preventDefault();
        try {
            const response = await instance.post(
                "/token",
                {
                    username,
                    password
                },
                {
                    headers: { "Content-Type": "application/x-www-form-urlencoded" }
                }
            );

            localStorage.setItem(
                "AUTH_TOKEN",
                `${response.data.token_type} ${response.data.access_token}`
            );
            localStorage.setItem("AUTH_ROLE", response.data.role);
            localStorage.setItem("AUTH_NOM", response.data.nom);

            // L'administrateur va à la gestion, le client à l'interface des clients
            navigate(response.data.role === "admin" ? "/admin" : "/chambres");
        } catch (error) {
            console.log(error);
            const detail = error.response?.data?.detail;
            if (typeof detail === "string") setErreur(detail);
            else setErreur("Connexion impossible.");
        }
    };

    return (
        <div className="page-compte">
            <h1>Connexion</h1>
            <form onSubmit={getToken}>
                <label htmlFor="usager">Numéro de mobile (ou usager) : </label>
                <input
                    type="text"
                    id="usager"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <br />
                <label htmlFor="motdepasse">Mot de passe : </label>
                <input
                    type="password"
                    id="motdepasse"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <br />
                {erreur && <p role="alert">{erreur}</p>}
                <button type="submit">Se connecter</button>
            </form>
            <p>
                Pas encore de compte ? <Link to="/inscription">Créer un compte client</Link>
            </p>
        </div>
    );
};

export default Login;
