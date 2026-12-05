import FormulaireClient from "./formulaireClient";

const CreerClient = ({ onCreer, onAnnuler }) => (
    <div className="boite">
        <h2>Ajouter un client</h2>
        <FormulaireClient texteBouton="Ajouter" onEnregistrer={onCreer} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default CreerClient;
