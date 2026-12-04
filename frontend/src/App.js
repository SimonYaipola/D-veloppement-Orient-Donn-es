import Reservation from './components/reservation/reservationClasse'; 
import CreerTypeChambre from "./components/typeChambre/creerTypeChambre";
import ModifierTypeChambre from "./components/typeChambre/modifierTypeChambre";
import SupprimerTypeChambre from "./components/typeChambre/supprimerTypeChambre";
import RechercherTypeChambre from "./components/typeChambre/rechercherTypeChambre";
import RechercherChambre from "./components/chambre/rechercherChambre";
import CreerChambre from "./components/chambre/creerChambre";
import ModifierChambre from "./components/chambre/modifierChambre";
import SupprimerChambre from "./components/chambre/supprimerChambre";
import logoChambre from "./components/logo/logoChambre.jpg";

function App() {
  return (
    <>
      <RechercherTypeChambre />
      <CreerTypeChambre />
      <ModifierTypeChambre />
      <SupprimerTypeChambre />
      <RechercherChambre />
      <CreerChambre />
      <ModifierChambre />
      <SupprimerChambre />

      <Reservation reservation={reservation1} /> 
      <Reservation reservation={reservation2} />
    </>
  );
}

function ApplicationLogo(){
    return <img src={logo} alt="logo de l'hotel" className="centre" />
}

export default App;