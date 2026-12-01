import TypeChambre from "./typeChambreFonction";

const ListeTypeChambre = ({ typesChambre = [] }) => {
    if (typesChambre.length === 0) return <p>Aucun type de chambre.</p>;

    return (
        <>
            {typesChambre.map((typeChambre) => (
                <TypeChambre key={typeChambre.id_type_chambre} typeChambre={typeChambre} />
            ))}
        </>
    );
};

export default ListeTypeChambre;