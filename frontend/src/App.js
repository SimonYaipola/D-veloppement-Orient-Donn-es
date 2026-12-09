import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/login/login";
import "./App.css";
import Menu from "./components/menu/menu";
import AdminPanel from "./components/admin/adminPanel";

import PageTypesChambre from "./components/typeChambre/pageTypesChambre";

import PageChambres from "./components/chambre/pageChambres";

import RechercherClient from "./components/client/rechercherClient";
import CreerClient from "./components/client/creerClient";
import ModifierClient from "./components/client/modifierClient";
import SupprimerClient from "./components/client/supprimerClient";

import PageReservation from "./components/reservation/pageReservation";
import PageChambresDisponibles from "./components/chambreClient/pageChambresDisponibles";

const PageClients = () => (
  <>
    <RechercherClient />
    <CreerClient />
    <ModifierClient />
    <SupprimerClient />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Menu />}>
          <Route index element={<Navigate to="/admin" replace />} />

          <Route path="admin" element={<AdminPanel />}>
            <Route index element={<Navigate to="reservations" replace />} />
            <Route path="reservations" element={<PageReservation />} />
            <Route path="chambres" element={<PageChambres />} />
            <Route path="usagers" element={<PageClients />} />
            <Route path="types-chambre" element={<PageTypesChambre />} />
          </Route>
          <Route path="/chambres" element={<PageChambresDisponibles />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<p>Page à venir.</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;