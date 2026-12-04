import { NavLink, Outlet } from "react-router-dom";

const Menu = () => {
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
                <NavLink to="/login" onClick={logout}>Connexion / Sortie</NavLink>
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