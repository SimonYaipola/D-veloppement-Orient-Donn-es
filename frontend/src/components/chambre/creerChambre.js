import FormulaireChambre from "./formulaireChambre";

const CreerChambre = ({ typesChambre, onCreer, onAnnuler }) => (
    <div className="boite">
        <h2>Ajouter une chambre</h2>
        <FormulaireChambre typesChambre={typesChambre} texteBouton="Ajouter" onEnregistrer={onCreer} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default CreerChambre;