import FormulaireTypeChambre from "./formulaireTypeChambre";

const CreerTypeChambre = ({ onCreer, onAnnuler }) => (
    <div className="boite">
        <h2>Ajouter un type de chambre</h2>
        <FormulaireTypeChambre texteBouton="Ajouter" onEnregistrer={onCreer} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default CreerTypeChambre;