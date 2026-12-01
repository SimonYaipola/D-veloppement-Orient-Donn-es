import TypeChambre from "../typeChambre/typeChambreFonction";

function Chambre({ chambre }) {
    return (
        <div>
            <h3> Chambre {chambre.numero_chambre} </h3>
            <p>{chambre.disponible_reservation ? "Disponible" : "Non disponible"}</p>
            {chambre.autre_informations && <p>{chambre.autre_informations}</p>}
            <TypeChambre typeChambre={chambre.type_chambre} />
        </div> );      }

        export default Chambre;