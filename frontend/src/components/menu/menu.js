import { NavLink, Outlet, useLocation } from "react-router-dom";

const Menu = () => {
    useLocation(); // Force le rechargement du composant lorsque l'URL change
    const connecte = localStorage.AUTH_TOKEN ? true : false;
    const role = localStorage.AUTH_ROLE;
    const logout = () => {
        localStorage.removeItem("AUTH_TOKEN");
        localStorage.removeItem("AUTH_ROLE");
        localStorage.removeItem("AUTH_NOM");
    };

    return (
        <>
        <header className="entete">
            <span className="logo">HÔTEL</span>
            <nav>
                <NavLink to="/chambres">Chambres à louer</NavLink>
                {role === "client" && <NavLink to="/profil">Profil</NavLink>}
                {role === "admin" && <NavLink to="/admin">Gestion</NavLink>}
                {connecte ? (
                    <NavLink to="/login" onClick={logout}>Déconnexion</NavLink>
                ) : (
                    <>
                        <NavLink to="/inscription">Créer un compte</NavLink>
                        <NavLink to="/login">Connexion</NavLink>
                    </>
                )}

            </nav>
        </header>

        <main>
            <Outlet />
        </main>

        <footer className="pied">Contactez-nous • À propos • Conditions</footer>
    </>
);
};

export default Menu;
