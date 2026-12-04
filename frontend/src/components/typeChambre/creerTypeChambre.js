import { useState } from "react";
import FormulaireTypeChambre from "./formulaireTypeChambre";
import ListeTypeChambre from "./listeTypeChambreFonction";
import { mockTypesChambre } from "./mockTypesChambre";

const CreerTypeChambre = () => {
    const [types, setTypes] = useState(mockTypesChambre);

    const creer = (champs) =>
        setTypes([...types, { ...champs, id_type_chambre: crypto.randomUUID() }]);

    return (
        <>
            <h1>Ajouter un type de chambre</h1>
            {/* La key change après chaque ajout, ce qui vide le formulaire. */}
            <FormulaireTypeChambre key={types.length} texteBouton="Ajouter" onEnregistrer={creer} />
            <ListeTypeChambre typesChambre={types} />
        </>
    );
};

export default CreerTypeChambre;