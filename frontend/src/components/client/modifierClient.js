import FormulaireClient from "./formulaireClient";

const ModifierClient = ({ client, onModifier, onAnnuler }) => (
    <div className="boite">
        <h2>Modifier le client {client.prenom_client} {client.nom_client}</h2>
        <FormulaireClient initial={client} texteBouton="Enregistrer" onEnregistrer={onModifier} />
        <button onClick={onAnnuler}>Annuler</button>
    </div>
);

export default ModifierClient;
