import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/login/login";
import Inscription from "./components/login/inscription";
import "./App.css";
import Menu from "./components/menu/menu";
import AdminPanel from "./components/admin/adminPanel";

import PageTypesChambre from "./components/typeChambre/pageTypesChambre";

import PageChambres from "./components/chambre/pageChambres";

import PageClients from "./components/client/pageClient";

import PageReservation from "./components/reservation/pageReservation";
import PageChambresDisponibles from "./components/chambreClient/pageChambresDisponibles";
import ProfilClient from "./components/profil/profilClient";

// L'administrateur arrive sur la gestion, les autres sur les chambres
const Accueil = () => (
  <Navigate to={localStorage.AUTH_ROLE === "admin" ? "/admin" : "/chambres"} replace />
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />}>
          <Route index element={<Accueil />} />

          <Route path="admin" element={<AdminPanel />}>
            <Route index element={<Navigate to="reservations" replace />} />
            <Route path="reservations" element={<PageReservation />} />
            <Route path="chambres" element={<PageChambres />} />
            <Route path="usagers" element={<PageClients />} />
            <Route path="types-chambre" element={<PageTypesChambre />} />
          </Route>
          <Route path="/chambres" element={<PageChambresDisponibles />} />
          <Route path="/login" element={<Login />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/profil" element={<ProfilClient />} />
          <Route path="*" element={<p>Page à venir.</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;