import FormulaireTypeChambre from "./formulaireTypeChambre";

const ModifierTypeChambre = ({ typeChambre, onModifier, onAnnuler }) => (
    <div className="boite">
        <h2>Modifier le type {typeChambre.nom_type}</h2>
        <FormulaireTypeChambre initial={typeChambre} texteBouton="Enregistrer" onEnregistrer={onModifier} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default ModifierTypeChambre;