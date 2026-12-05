import { NavLink, Outlet, useLocation } from "react-router-dom";

const Menu = () => {
    useLocation(); // Force le rechargement du composant lorsque l'URL change
    const connecte = localStorage.AUTH_TOKEN ? true : false;
    const logout = () => {
        localStorage.removeItem("AUTH_TOKEN");
    };

    return (
        <>
        <header className="entete">
            <span className="logo">HÔTEL</span>
            <nav>
                <NavLink to="/chambres">Chambres à louer</NavLink>
                <NavLink to="/profil">Profil</NavLink>
                <NavLink to="/admin">Gestion</NavLink>
                {connecte ? (
                    <NavLink to="/login" onClick={logout}>Déconnexion</NavLink>
                ) : (
                    <NavLink to="/login">Connexion</NavLink>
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