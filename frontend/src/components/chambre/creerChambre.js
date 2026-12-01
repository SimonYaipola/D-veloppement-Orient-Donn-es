import { useState } from "react";
import FormulaireChambre from "./formulaireChambre";
import ListeChambre from "./listeChambreFonction";
import { mockChambres } from "./mockChambres";

const CreerChambre = () => {
    const [chambres, setChambres] = useState(mockChambres);

    const creer = (champs) =>
        setChambres([...chambres, { ...champs, idChambre: crypto.randomUUID() }]);

    return (
        <>
            <h1>Ajouter une chambre</h1>
            {/* La key change après chaque ajout, ce qui vide le formulaire. */}
            <FormulaireChambre key={chambres.length} texteBouton="Ajouter" onEnregistrer={creer} />
            <ListeChambre chambres={chambres} />
        </>
    );
};

export default CreerChambre;