import FormulaireChambre from "./formulaireChambre";

const ModifierChambre = ({ chambre, typesChambre, onModifier, onAnnuler }) => (
    <div className="boite">
        <h2>Modifier la chambre {chambre.numero_chambre}</h2>
        <FormulaireChambre initial={chambre} typesChambre={typesChambre} texteBouton="Enregistrer" onEnregistrer={onModifier} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default ModifierChambre;