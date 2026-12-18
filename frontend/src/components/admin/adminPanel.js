import { NavLink, Outlet } from "react-router-dom";
import withAuthentication from "../login/withAuthentication";

const AdminPanel = () => (
    <div className="admin">
        <aside className="admin-menu">
            <h2>Gestion</h2>
            <NavLink to="reservations">Réservations</NavLink>
            <NavLink to="chambres">Chambres</NavLink>
            <NavLink to="usagers">Usagers</NavLink>
            <NavLink to="types-chambre">Types de chambre</NavLink>
        </aside>

        <section className="admin-contenu">
            <Outlet />
        </section>
    </div>
);

export default withAuthentication(AdminPanel, "admin");