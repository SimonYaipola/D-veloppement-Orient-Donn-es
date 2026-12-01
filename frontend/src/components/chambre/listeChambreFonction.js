import Chambre from "./chambreFonction";

const ListeChambre = ({ chambres = [] }) => {
    if (chambres.length === 0) return <p>Aucune chambre.</p>;

    return (
        <>
            {chambres.map((chambre) => (
                <Chambre key={chambre.idChambre} chambre={chambre} />
            ))}
        </>
    );
};

export default ListeChambre;