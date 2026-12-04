import Reservation from './components/reservation/reservationClasse'; 
import CreerTypeChambre from "./components/typeChambre/creerTypeChambre";
import ModifierTypeChambre from "./components/typeChambre/modifierTypeChambre";
import SupprimerTypeChambre from "./components/typeChambre/supprimerTypeChambre";
import RechercherTypeChambre from "./components/typeChambre/rechercherTypeChambre";
import logoChambre from "./components/logo/logoChambre.jpg";

function App() {
  return (
    <>
      <RechercherTypeChambre />
      <CreerTypeChambre />
      <ModifierTypeChambre />
      <SupprimerTypeChambre />

      <Reservation reservation={reservation1} /> 
      <Reservation reservation={reservation2} />
    </>
  );
}

function ApplicationLogo(){
    return <img src={logo} alt="logo de l'hotel" className="centre" />
}

export default App;