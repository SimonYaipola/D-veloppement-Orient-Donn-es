import { useState } from "react";

function TypeChambre({ typeChambre }) {
    const [isInfoVisible, setIsInfoVisible] = useState(false);

    return (
        <>
            <h4>{typeChambre.nom_type}</h4>
            <p>
                {typeChambre.prix_plafond === null
                    ? `À partir de ${typeChambre.prix_plancher} $`
                    : `De ${typeChambre.prix_plancher} $ à ${typeChambre.prix_plafond} $`}
            </p>
            <button
                className="button-info"
                aria-expanded={isInfoVisible}
                onClick={() => setIsInfoVisible(!isInfoVisible)}
            >
                Description
            </button>
            <p hidden={!isInfoVisible}>{typeChambre.description_chambre}</p>
        </>
    );
}

export default TypeChambre;