import imageChambre from "../logo/logoChambre.jpg";

const CarteChambre = ({ chambre, onReserver }) => (
    <article className="fiche-chambre">
        <img src={imageChambre} alt={`Chambre ${chambre.numero_chambre}`} className="image-chambre" />

        <p className="categorie-chambre">{chambre.type_chambre.nom_type}</p>

        <h3>Chambre {chambre.numero_chambre}</h3>

        <p className="description-chambre">
            {chambre.type_chambre.description_chambre ?? chambre.autre_informations}
        </p>

        <p className="prix-chambre">{chambre.type_chambre.prix_plancher} $ / nuit</p>

        <p className={chambre.disponible_reservation ? "dispo" : "non-dispo"}>
            {chambre.disponible_reservation ? "Disponible" : "Non disponible"}
        </p>

        <button
            className="bouton-principal"
            disabled={!chambre.disponible_reservation}
            onClick={() => onReserver(chambre)}
        >
            {chambre.disponible_reservation ? "Réserver" : "Indisponible"}
        </button>
    </article>
);

export default CarteChambre;